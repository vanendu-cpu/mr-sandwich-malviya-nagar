/**
 * State & Persistence Layer for Mr. Sandwich – Malviya Nagar, Jaipur
 * Works seamlessly offline/out-of-the-box via localStorage, with optional
 * Supabase REST synchronization configured from the Admin Portal.
 */

(function () {
  const STORAGE_KEY = "mr_sandwich_state_v1";
  const TRAY_KEY = "mr_sandwich_enquiry_tray_v1";
  const SUPABASE_KEY = "mr_sandwich_supabase_v1";
  const AUTH_KEY = "mr_sandwich_admin_session_v1";
  const PASS_KEY = "mr_sandwich_admin_pass_v1";

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.menuItems) && parsed.settings) {
          const seedSettings = window.MR_SANDWICH_SEED.settings;
          if ((parsed.settings.settingsVersion || 1) < (seedSettings.settingsVersion || 3)) {
            parsed.settings.franchiseNote = seedSettings.franchiseNote;
            parsed.settings.openingHoursText = seedSettings.openingHoursText;
            parsed.settings.openingHoursDetail = seedSettings.openingHoursDetail;
            if (parsed.settings.promoBanner) {
              parsed.settings.promoBanner.text = seedSettings.promoBanner.text;
            }
            parsed.settings.settingsVersion = seedSettings.settingsVersion;
            saveState(parsed);
          }
          return parsed;
        }
      }
    } catch (_) {
      // Fallback to seed
    }
    const seeded = {
      settings: clone(window.MR_SANDWICH_SEED.settings),
      categories: clone(window.MR_SANDWICH_SEED.categories),
      menuItems: clone(window.MR_SANDWICH_SEED.menuItems),
      galleryItems: clone(window.MR_SANDWICH_SEED.galleryItems),
      reservations: [],
      enquiries: [],
    };
    saveState(seeded);
    return seeded;
  }

  function saveState(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn("Unable to save state to localStorage:", e);
    }
  }

  function getSupabaseConfig() {
    try {
      const raw = localStorage.getItem(SUPABASE_KEY);
      return raw ? JSON.parse(raw) : { url: "", anonKey: "" };
    } catch (_) {
      return { url: "", anonKey: "" };
    }
  }

  function setSupabaseConfig(cfg) {
    localStorage.setItem(
      SUPABASE_KEY,
      JSON.stringify({
        url: String(cfg.url || "").trim().replace(/\/+$/, ""),
        anonKey: String(cfg.anonKey || "").trim(),
      })
    );
  }

  async function supabaseRequest(table, method, body, query) {
    const cfg = getSupabaseConfig();
    if (!cfg.url || !cfg.anonKey) return null;
    try {
      const endpoint = `${cfg.url}/rest/v1/${table}${query ? "?" + query : ""}`;
      const res = await fetch(endpoint, {
        method,
        headers: {
          "Content-Type": "application/json",
          apikey: cfg.anonKey,
          Authorization: `Bearer ${cfg.anonKey}`,
          Prefer: "return=representation",
        },
        body: body ? JSON.stringify(body) : undefined,
      });
      if (!res.ok) return null;
      return await res.json();
    } catch (_) {
      return null;
    }
  }

  function formatTime12(hour24, minute) {
    const period = hour24 >= 12 ? "PM" : "AM";
    const h = hour24 % 12 === 0 ? 12 : hour24 % 12;
    const m = String(minute).padStart(2, "0");
    return `${h}:${m} ${period}`;
  }

  function getTodayIso() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  const Store = {
    escapeHtml,
    getTodayIso,

    getSettings() {
      return loadState().settings;
    },

    updateSettings(partial) {
      const state = loadState();
      state.settings = { ...state.settings, ...partial };
      saveState(state);
      return state.settings;
    },

    getCategories() {
      return loadState().categories;
    },

    getMenu() {
      return loadState().menuItems;
    },

    saveMenuItem(item) {
      const state = loadState();
      const idx = state.menuItems.findIndex((m) => m.id === item.id);
      if (idx >= 0) {
        state.menuItems[idx] = { ...state.menuItems[idx], ...item };
      } else {
        state.menuItems.unshift({
          ...item,
          id: item.id || "item-" + Date.now(),
        });
      }
      saveState(state);
      return state.menuItems;
    },

    deleteMenuItem(id) {
      const state = loadState();
      state.menuItems = state.menuItems.filter((m) => m.id !== id);
      saveState(state);
      return state.menuItems;
    },

    getGallery() {
      return loadState().galleryItems;
    },

    addGalleryItem(item) {
      const state = loadState();
      state.galleryItems.unshift({
        id: "gal-" + Date.now(),
        ...item,
      });
      saveState(state);
      return state.galleryItems;
    },

    getReservations() {
      return loadState().reservations;
    },

    async createReservation(payload) {
      const state = loadState();
      const ref =
        "MRS-" +
        Math.floor(100000 + Math.random() * 900000).toString();
      const record = {
        id: "res-" + Date.now(),
        bookingRef: ref,
        customerName: String(payload.customerName || "").trim(),
        mobileNumber: String(payload.mobileNumber || "").trim(),
        email: String(payload.email || "").trim(),
        bookingDate: String(payload.bookingDate || ""),
        preferredTime: String(payload.preferredTime || ""),
        guests: Number(payload.guests || 2),
        specialRequests: String(payload.specialRequests || "").trim(),
        status: "pending",
        createdAt: new Date().toISOString(),
      };
      state.reservations.unshift(record);
      saveState(state);

      // Optional Supabase insert
      await supabaseRequest("reservations", "POST", {
        booking_ref: record.bookingRef,
        customer_name: record.customerName,
        mobile_number: record.mobileNumber,
        email: record.email || null,
        booking_date: record.bookingDate,
        preferred_time: record.preferredTime,
        guests: record.guests,
        special_requests: record.specialRequests || null,
        status: "pending",
      });

      return record;
    },

    updateReservationStatus(id, status) {
      const state = loadState();
      const idx = state.reservations.findIndex((r) => r.id === id);
      if (idx >= 0) {
        state.reservations[idx].status = status;
        saveState(state);
      }
      return state.reservations;
    },

    getEnquiries() {
      return loadState().enquiries;
    },

    async createEnquiry(payload) {
      const state = loadState();
      const record = {
        id: "enq-" + Date.now(),
        name: String(payload.name || "").trim(),
        phone: String(payload.phone || "").trim(),
        email: String(payload.email || "").trim(),
        subject: String(payload.subject || "General Enquiry").trim(),
        message: String(payload.message || "").trim(),
        createdAt: new Date().toISOString(),
      };
      state.enquiries.unshift(record);
      saveState(state);

      await supabaseRequest("enquiries", "POST", {
        name: record.name,
        phone: record.phone,
        email: record.email || null,
        subject: record.subject,
        message: record.message,
      });

      return record;
    },

    // Conditional Time Slots based on opening hours, current time, and admin availability
    getTimeSlotsForDate(dateStr) {
      const settings = this.getSettings();
      const unavailableDates = Array.isArray(settings.unavailableDates)
        ? settings.unavailableDates
        : [];
      const disabledSlots = Array.isArray(settings.disabledSlots)
        ? settings.disabledSlots
        : [];

      if (!dateStr || unavailableDates.includes(dateStr)) {
        return { dateUnavailable: true, slots: [] };
      }

      let openHour = Number(settings.openHour24 || 11);
      let closeHour = Number(settings.closeHour24 || 23);
      const monthNum = Number(String(dateStr).split("-")[1]);
      if (openHour === 11 && closeHour === 23 && (monthNum === 12 || monthNum === 1)) {
        openHour = 10;
        closeHour = 22;
      }
      const todayIso = getTodayIso();
      const isToday = dateStr === todayIso;
      const now = new Date();
      const nowMinutes = now.getHours() * 60 + now.getMinutes();

      const slots = [];
      for (let h = openHour; h < closeHour; h++) {
        for (const min of [0, 30]) {
          // Last reservation slot is 30 mins before closing
          if (h === closeHour - 1 && min === 30) {
            // allow 10:30 PM only if closeHour >= 23? Still allow 10:00 PM as last seating
          }
          const slotMinutes = h * 60 + min;
          if (slotMinutes > closeHour * 60 - 45) continue;
          const label = formatTime12(h, min);
          const isPast = isToday && slotMinutes <= nowMinutes + 30;
          const isDisabled = disabledSlots.includes(label);
          slots.push({
            label,
            available: !isPast && !isDisabled,
            reason: isPast ? "Past time" : isDisabled ? "Unavailable" : "",
          });
        }
      }
      return { dateUnavailable: false, slots };
    },

    // Enquiry Tray (Order / Menu Enquiry Builder)
    getTray() {
      try {
        const raw = localStorage.getItem(TRAY_KEY);
        return raw ? JSON.parse(raw) : [];
      } catch (_) {
        return [];
      }
    },

    saveTray(tray) {
      localStorage.setItem(TRAY_KEY, JSON.stringify(tray));
      window.dispatchEvent(new CustomEvent("mrs-tray-updated", { detail: tray }));
    },

    addToTray(item, variantLabel, unitPrice) {
      const tray = this.getTray();
      const key = `${item.id}::${variantLabel || "Standard"}`;
      const existing = tray.find((t) => t.key === key);
      if (existing) {
        existing.qty += 1;
      } else {
        tray.push({
          key,
          id: item.id,
          name: item.name,
          variant: variantLabel || "",
          price: Number(unitPrice ?? item.price),
          qty: 1,
        });
      }
      this.saveTray(tray);
      return tray;
    },

    updateTrayQty(key, delta) {
      let tray = this.getTray();
      tray = tray
        .map((t) => (t.key === key ? { ...t, qty: t.qty + delta } : t))
        .filter((t) => t.qty > 0);
      this.saveTray(tray);
      return tray;
    },

    clearTray() {
      this.saveTray([]);
    },

    buildWhatsAppUrl(message) {
      const settings = this.getSettings();
      const num = String(settings.whatsappNumber || "919468696854").replace(/\D/g, "");
      const text = encodeURIComponent(
        message ||
          "Hi Mr. Sandwich (Malviya Nagar, Jaipur)! I would like to enquire about your menu / visit."
      );
      return `https://wa.me/${num}?text=${text}`;
    },

    // Admin Auth Helpers
    getAdminPasscode() {
      return localStorage.getItem(PASS_KEY) || "mrsandwich302017";
    },

    setAdminPasscode(newPass) {
      if (newPass && newPass.trim().length >= 6) {
        localStorage.setItem(PASS_KEY, newPass.trim());
        return true;
      }
      return false;
    },

    isAdminLoggedIn() {
      return sessionStorage.getItem(AUTH_KEY) === "authenticated";
    },

    loginAdmin(passcode) {
      if (passcode === this.getAdminPasscode()) {
        sessionStorage.setItem(AUTH_KEY, "authenticated");
        return true;
      }
      return false;
    },

    logoutAdmin() {
      sessionStorage.removeItem(AUTH_KEY);
    },

    getSupabaseConfig,
    setSupabaseConfig,

    exportAllJson() {
      return JSON.stringify(loadState(), null, 2);
    },

    importAllJson(jsonStr) {
      const parsed = JSON.parse(jsonStr);
      if (!parsed || !Array.isArray(parsed.menuItems) || !parsed.settings) {
        throw new Error("Invalid backup JSON structure.");
      }
      saveState(parsed);
      return parsed;
    },

    resetToSeed() {
      localStorage.removeItem(STORAGE_KEY);
      return loadState();
    },
  };

  window.MrSandwichStore = Store;
})();
