/**
 * Shared UI Shell, Navigation, Modals, Lightbox & Enquiry Tray
 * for Mr. Sandwich – Malviya Nagar, Jaipur
 */

(function () {
  const Store = window.MrSandwichStore;
  const esc = Store.escapeHtml;

  const ICONS = {
    menu: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>`,
    close: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
    whatsapp: `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.26-1.38c1.45.79 3.08 1.21 4.78 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.79 14.08c-.24.68-1.41 1.3-1.95 1.38-.52.08-1.18.11-1.91-.12-.44-.14-1.01-.33-1.74-.64-3.06-1.32-5.06-4.4-5.21-4.6-.15-.21-1.24-1.65-1.24-3.15s.79-2.24 1.07-2.55c.28-.3.61-.38.82-.38.2 0 .41 0 .59.01.19.01.44-.07.69.53.26.62.88 2.14.96 2.3.08.15.13.34.03.54-.1.2-.15.33-.31.5-.15.17-.32.39-.46.52-.15.15-.31.31-.13.62.18.3.79 1.3 1.7 2.1 1.17 1.04 2.15 1.37 2.46 1.52.31.15.49.13.67-.08.18-.2.77-.9.97-1.21.21-.3.41-.25.69-.15.28.1 1.79.84 2.1 1 .31.15.51.23.59.35.07.13.07.75-.17 1.43z"/></svg>`,
    bag: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>`,
    instagram: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>`,
    facebook: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>`,
    arrowRight: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`,
    prev: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>`,
    next: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>`,
  };

  function currentPageName() {
    const path = window.location.pathname.split("/").pop() || "index.html";
    return path === "" ? "index.html" : path;
  }

  function formatPrice(item) {
    if (item.secondaryPrice) {
      return `₹${item.price} / ₹${item.secondaryPrice}`;
    }
    return `₹${item.price}`;
  }

  function renderHeader() {
    const host = document.getElementById("site-header-mount");
    if (!host) return;
    const settings = Store.getSettings();
    const cur = currentPageName();

    const navItems = [
      { label: "Home", href: "index.html" },
      { label: "About Us", href: "about.html" },
      { label: "Menu", href: "menu.html" },
      { label: "Gallery", href: "gallery.html" },
      { label: "Contact", href: "contact.html" },
    ];

    const promoHtml =
      settings.promoBanner && settings.promoBanner.enabled && settings.promoBanner.text
        ? `<div class="promo-bar">
            <div class="container promo-bar-inner">
              <span>${esc(settings.promoBanner.text)}</span>
              ${
                settings.promoBanner.ctaText
                  ? `<a class="promo-link" href="${esc(
                      settings.promoBanner.ctaHref || "menu.html"
                    )}">${esc(settings.promoBanner.ctaText)}</a>`
                  : ""
              }
            </div>
          </div>`
        : "";

    host.innerHTML = `
      ${promoHtml}
      <header class="site-header" id="site-header">
        <div class="container header-inner">
          <a href="index.html" class="brand-link" aria-label="Mr. Sandwich Home">
            <img src="assets/images/logo.jpg" alt="Mr. Sandwich Malviya Nagar Jaipur Logo" class="brand-logo" />
            <span class="brand-wordmark">
              <span class="brand-name">Mr. Sandwich</span>
              <span class="brand-loc">Malviya Nagar, Jaipur</span>
              <span class="brand-franchise">${esc(settings.franchiseNote || "(A franchisee of Mr Sandwich- Pune)")}</span>
            </span>
          </a>

          <nav class="nav-links" aria-label="Main Navigation">
            ${navItems
              .map(
                (item) =>
                  `<a href="${item.href}" class="nav-link ${
                    cur === item.href ? "active" : ""
                  }">${item.label}</a>`
              )
              .join("")}
          </nav>

          <div class="header-actions">
            <button type="button" class="enquiry-pill" id="open-tray-btn" aria-label="Open Enquiry Tray">
              ${ICONS.bag}
              <span>Enquiry</span>
              <span class="enquiry-count" id="tray-badge-count">0</span>
            </button>
            <a href="book-table.html" class="btn btn-primary btn-sm btn-book-desktop">Book a Table</a>
            <button type="button" class="hamburger-btn" id="mobile-menu-toggle" aria-label="Toggle Menu" aria-expanded="false">
              ${ICONS.menu}
            </button>
          </div>
        </div>

        <div class="mobile-drawer" id="mobile-drawer" aria-hidden="true">
          <div class="mobile-nav-list">
            ${navItems
              .map((item) => `<a href="${item.href}">${item.label}</a>`)
              .join("")}
            <a href="book-table.html">Book a Table</a>
          </div>
          <div class="mobile-drawer-cta">
            <a href="book-table.html" class="btn btn-primary btn-sm">Book a Table</a>
            <a href="${esc(
              Store.buildWhatsAppUrl("Hi Mr. Sandwich! I would like to connect.")
            )}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-sm">WhatsApp Us</a>
          </div>
        </div>
      </header>
    `;

    const toggle = document.getElementById("mobile-menu-toggle");
    const drawer = document.getElementById("mobile-drawer");
    if (toggle && drawer) {
      toggle.addEventListener("click", () => {
        const isOpen = drawer.classList.toggle("open");
        toggle.setAttribute("aria-expanded", String(isOpen));
        drawer.setAttribute("aria-hidden", String(!isOpen));
        toggle.innerHTML = isOpen ? ICONS.close : ICONS.menu;
      });
    }

    const headerEl = document.getElementById("site-header");
    window.addEventListener("scroll", () => {
      if (!headerEl) return;
      headerEl.classList.toggle("scrolled", window.scrollY > 14);
    });

    const trayBtn = document.getElementById("open-tray-btn");
    if (trayBtn) {
      trayBtn.addEventListener("click", openTrayModal);
    }
    updateTrayBadge();
  }

  function renderFooter() {
    const host = document.getElementById("site-footer-mount");
    if (!host) return;
    const settings = Store.getSettings();
    const waUrl = Store.buildWhatsAppUrl(
      "Hi Mr. Sandwich Malviya Nagar! I would like to know more about your menu or book a table."
    );

    host.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div>
              <a href="index.html" class="brand-link" style="margin-bottom: 14px;">
                <img src="assets/images/logo.jpg" alt="Mr. Sandwich Logo" class="brand-logo" />
                <span class="brand-wordmark">
                  <span class="brand-name" style="color:#fff;">Mr. Sandwich</span>
                  <span class="brand-loc" style="color:#E0B68A;">Malviya Nagar, Jaipur</span>
                  <span class="brand-franchise" style="color:#D8C6B4;">${esc(settings.franchiseNote || "(A franchisee of Mr Sandwich- Pune)")}</span>
                </span>
              </a>
              <p style="font-size:0.9rem; color:#D8C6B4; max-width:320px; margin:12px 0 18px;">
                "India's Favourite Stop For Subs." Your warm neighbourhood café for fresh multigrain subs, grilled sandwiches, Mango Mastani, cold coffee, shakes, momos & casual dining.
              </p>
              <a href="${esc(waUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-sm">
                ${ICONS.whatsapp} Chat on WhatsApp
              </a>
            </div>

            <div>
              <h3 class="footer-title">Quick Links</h3>
              <ul class="footer-links">
                <li><a href="index.html">Home</a></li>
                <li><a href="about.html">About Us</a></li>
                <li><a href="menu.html">Full Digital Menu</a></li>
                <li><a href="gallery.html">Photo Gallery</a></li>
                <li><a href="book-table.html">Book a Table</a></li>
                <li><a href="contact.html">Contact Us</a></li>
                <li><a href="admin.html" style="color:#C99B6B;">Owner Admin CMS</a></li>
              </ul>
            </div>

            <div>
              <h3 class="footer-title">Visit the Café</h3>
              <ul class="footer-links">
                <li>${esc(settings.address)}</li>
                <li><strong>Hours:</strong> ${esc(settings.openingHoursDetail)}</li>
                <li><a href="${esc(settings.mapsDirectionsUrl)}" target="_blank" rel="noopener noreferrer" style="color:#E0B68A; text-decoration:underline;">Get Directions on Google Maps</a></li>
              </ul>
            </div>

            <div>
              <h3 class="footer-title">Contact & Social</h3>
              <ul class="footer-links">
                <li><strong>Phone:</strong> <a href="tel:+91${esc(settings.phone)}">${esc(settings.displayPhone)}</a></li>
                <li><strong>Email:</strong> <a href="mailto:${esc(settings.email)}">${esc(settings.email)}</a></li>
              </ul>
              <div class="social-row">
                <a href="${esc(settings.instagramUrl)}" target="_blank" rel="noopener noreferrer" class="social-btn" aria-label="Instagram">
                  ${ICONS.instagram}
                </a>
                <a href="${esc(settings.facebookUrl)}" target="_blank" rel="noopener noreferrer" class="social-btn" aria-label="Facebook">
                  ${ICONS.facebook}
                </a>
                <a href="${esc(waUrl)}" target="_blank" rel="noopener noreferrer" class="social-btn" aria-label="WhatsApp">
                  ${ICONS.whatsapp}
                </a>
              </div>
            </div>
          </div>

          <div class="footer-bottom">
            <span>© ${new Date().getFullYear()} Mr. Sandwich – Malviya Nagar, Jaipur ${esc(settings.franchiseNote || "(A franchisee of Mr Sandwich- Pune)")}. All rights reserved.</span>
            <span>100% Vegetarian Café • Freshly Prepared Daily</span>
          </div>
        </div>
      </footer>

      <a href="${esc(waUrl)}" target="_blank" rel="noopener noreferrer" class="floating-wa" aria-label="Chat on WhatsApp with Mr. Sandwich">
        ${ICONS.whatsapp}
        <span>WhatsApp Us</span>
      </a>
    `;
  }

  function ensureModalsMounted() {
    if (document.getElementById("mrs-global-modals")) return;
    const div = document.createElement("div");
    div.id = "mrs-global-modals";
    div.innerHTML = `
      <!-- Product Detail Modal -->
      <div class="modal-backdrop" id="product-modal" role="dialog" aria-modal="true" aria-labelledby="pm-title">
        <div class="modal-card">
          <button type="button" class="modal-close" id="pm-close" aria-label="Close details">${ICONS.close}</button>
          <div id="pm-body"></div>
        </div>
      </div>

      <!-- Enquiry Tray Modal -->
      <div class="modal-backdrop" id="tray-modal" role="dialog" aria-modal="true" aria-labelledby="tray-title">
        <div class="modal-card" style="padding:28px;">
          <button type="button" class="modal-close" id="tray-close" aria-label="Close enquiry tray">${ICONS.close}</button>
          <h2 id="tray-title" style="font-size:1.7rem; margin-bottom:6px;">Your Café Enquiry</h2>
          <p style="font-size:0.88rem; color:var(--text-muted); margin-top:0;">Add your favourite sandwiches, drinks or combos and send directly to our WhatsApp desk.</p>
          <div id="tray-items-wrap" style="margin:18px 0;"></div>
          <div id="tray-actions-wrap"></div>
        </div>
      </div>

      <!-- Lightbox Modal -->
      <div class="modal-backdrop" id="lightbox-modal" role="dialog" aria-modal="true" aria-label="Image Lightbox">
        <button type="button" class="modal-close" id="lb-close" aria-label="Close lightbox">${ICONS.close}</button>
        <div class="lightbox-content">
          <button type="button" class="lightbox-nav lightbox-prev" id="lb-prev" aria-label="Previous image">${ICONS.prev}</button>
          <img id="lb-img" src="" alt="" />
          <button type="button" class="lightbox-nav lightbox-next" id="lb-next" aria-label="Next image">${ICONS.next}</button>
          <div class="lightbox-caption">
            <h3 id="lb-title" style="color:#fff; font-size:1.25rem; margin-bottom:4px;"></h3>
            <p id="lb-desc" style="color:#E7D8C7; font-size:0.9rem; margin:0;"></p>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(div);

    document.getElementById("pm-close").addEventListener("click", () => {
      document.getElementById("product-modal").classList.remove("open");
    });
    document.getElementById("tray-close").addEventListener("click", () => {
      document.getElementById("tray-modal").classList.remove("open");
    });
    document.getElementById("lb-close").addEventListener("click", () => {
      document.getElementById("lightbox-modal").classList.remove("open");
    });

    ["product-modal", "tray-modal", "lightbox-modal"].forEach((id) => {
      const el = document.getElementById(id);
      el.addEventListener("click", (e) => {
        if (e.target === el) el.classList.remove("open");
      });
    });

    document.addEventListener("keydown", (e) => {
      const lb = document.getElementById("lightbox-modal");
      if (lb.classList.contains("open")) {
        if (e.key === "Escape") lb.classList.remove("open");
        if (e.key === "ArrowLeft") shiftLightbox(-1);
        if (e.key === "ArrowRight") shiftLightbox(1);
      } else if (e.key === "Escape") {
        document.getElementById("product-modal").classList.remove("open");
        document.getElementById("tray-modal").classList.remove("open");
      }
    });
  }

  function updateTrayBadge() {
    const badge = document.getElementById("tray-badge-count");
    if (!badge) return;
    const total = Store.getTray().reduce((acc, item) => acc + item.qty, 0);
    badge.textContent = String(total);
  }

  window.addEventListener("mrs-tray-updated", updateTrayBadge);

  function showToast(msg) {
    let toast = document.getElementById("mrs-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "mrs-toast";
      toast.style.cssText =
        "position:fixed;left:50%;bottom:26px;transform:translateX(-50%);background:#2C1B16;color:#F6EFE3;padding:11px 20px;border-radius:999px;font-size:0.88rem;font-weight:600;z-index:1100;box-shadow:0 10px 28px rgba(0,0,0,0.28);border:1px solid #B98252;transition:opacity 0.25s ease;";
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.style.opacity = "1";
    clearTimeout(window.__mrsToastTimer);
    window.__mrsToastTimer = setTimeout(() => {
      toast.style.opacity = "0";
    }, 2200);
  }

  function openProductModal(itemId) {
    ensureModalsMounted();
    const item = Store.getMenu().find((m) => m.id === itemId);
    if (!item) return;
    const body = document.getElementById("pm-body");
    const hasDual = Boolean(item.secondaryPrice);
    const labels = (item.priceLabel || "Option 1 / Option 2").split("/").map((s) => s.trim());

    body.innerHTML = `
      <div style="aspect-ratio:16/10; overflow:hidden; background:var(--cream);">
        <img src="${esc(item.image)}" alt="${esc(item.name)}" style="width:100%; height:100%; object-fit:cover;" />
      </div>
      <div style="padding:24px 28px 28px;">
        <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; margin-bottom:8px;">
          <span class="product-subsec">${esc(item.category)} • ${esc(item.subSection || "")}</span>
          <span class="veg-badge"><span class="veg-icon"></span> 100% Veg</span>
        </div>
        <h2 id="pm-title" style="font-size:1.65rem; margin-bottom:10px;">${esc(item.name)}</h2>
        <p style="color:var(--text-muted); margin:0 0 18px;">${esc(item.description)}</p>
        ${
          hasDual
            ? `<div style="margin-bottom:18px;">
                <div style="font-size:0.82rem; font-weight:600; margin-bottom:8px; color:var(--espresso);">Select Style / Patty:</div>
                <div style="display:flex; gap:10px; flex-wrap:wrap;">
                  <label style="flex:1; min-width:160px; display:flex; align-items:center; gap:8px; padding:10px 14px; border:1.5px solid var(--coffee); border-radius:10px; cursor:pointer; background:var(--cream);">
                    <input type="radio" name="pm-variant" value="0" checked />
                    <span><strong>${esc(labels[0] || "Option 1")}</strong> — ₹${item.price}</span>
                  </label>
                  <label style="flex:1; min-width:160px; display:flex; align-items:center; gap:8px; padding:10px 14px; border:1.5px solid var(--border-strong); border-radius:10px; cursor:pointer;">
                    <input type="radio" name="pm-variant" value="1" />
                    <span><strong>${esc(labels[1] || "Option 2")}</strong> — ₹${item.secondaryPrice}</span>
                  </label>
                </div>
              </div>`
            : `<div style="font-size:1.35rem; font-weight:700; color:var(--espresso); margin-bottom:18px;">Price: ₹${item.price}</div>`
        }
        ${
          item.available === false
            ? `<div class="alert alert-danger">Currently unavailable today.</div>`
            : `<div style="display:flex; flex-wrap:wrap; gap:10px;">
                <button type="button" class="btn btn-primary" id="pm-add-btn">Add to Enquiry</button>
                <a href="#" id="pm-wa-btn" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp">
                  ${ICONS.whatsapp} Enquire on WhatsApp
                </a>
              </div>`
        }
      </div>
    `;

    const getChosen = () => {
      if (!hasDual) return { label: "", price: item.price };
      const sel = body.querySelector('input[name="pm-variant"]:checked');
      const idx = sel ? Number(sel.value) : 0;
      return idx === 1
        ? { label: labels[1] || "Option 2", price: item.secondaryPrice }
        : { label: labels[0] || "Option 1", price: item.price };
    };

    const updateWaLink = () => {
      const waBtn = document.getElementById("pm-wa-btn");
      if (!waBtn) return;
      const chosen = getChosen();
      const variantText = chosen.label ? ` (${chosen.label})` : "";
      waBtn.href = Store.buildWhatsAppUrl(
        `Hi Mr. Sandwich! I'd like to enquire about *${item.name}${variantText}* (₹${chosen.price}).`
      );
    };
    updateWaLink();
    body.querySelectorAll('input[name="pm-variant"]').forEach((r) =>
      r.addEventListener("change", updateWaLink)
    );

    const addBtn = document.getElementById("pm-add-btn");
    if (addBtn) {
      addBtn.addEventListener("click", () => {
        const chosen = getChosen();
        Store.addToTray(item, chosen.label, chosen.price);
        showToast(`Added ${item.name} to enquiry`);
        document.getElementById("product-modal").classList.remove("open");
      });
    }

    document.getElementById("product-modal").classList.add("open");
  }

  function openTrayModal() {
    ensureModalsMounted();
    renderTrayContents();
    document.getElementById("tray-modal").classList.add("open");
  }

  function renderTrayContents() {
    const wrap = document.getElementById("tray-items-wrap");
    const act = document.getElementById("tray-actions-wrap");
    if (!wrap || !act) return;
    const tray = Store.getTray();

    if (!tray.length) {
      wrap.innerHTML = `<div class="alert alert-info">Your enquiry tray is empty. Browse our menu to add items!</div>`;
      act.innerHTML = `<a href="menu.html" class="btn btn-primary">Explore Menu</a>`;
      return;
    }

    let total = 0;
    wrap.innerHTML = tray
      .map((t) => {
        total += t.price * t.qty;
        return `
          <div style="display:flex; align-items:center; justify-content:space-between; gap:12px; padding:10px 0; border-bottom:1px solid var(--border);">
            <div>
              <strong style="color:var(--espresso);">${esc(t.name)}</strong>
              ${t.variant ? `<div style="font-size:0.78rem; color:var(--text-muted);">${esc(t.variant)}</div>` : ""}
              <div style="font-size:0.84rem; color:var(--caramel-dark); font-weight:600;">₹${t.price} × ${t.qty} = ₹${t.price * t.qty}</div>
            </div>
            <div style="display:flex; align-items:center; gap:6px;">
              <button type="button" class="btn btn-outline btn-sm" data-tray-dec="${esc(t.key)}" style="padding:4px 11px;">-</button>
              <span style="min-width:20px; text-align:center; font-weight:600;">${t.qty}</span>
              <button type="button" class="btn btn-outline btn-sm" data-tray-inc="${esc(t.key)}" style="padding:4px 11px;">+</button>
            </div>
          </div>
        `;
      })
      .join("");

    const lines = tray.map(
      (t) =>
        `• ${t.name}${t.variant ? " (" + t.variant + ")" : ""} x${t.qty} — ₹${
          t.price * t.qty
        }`
    );
    const waMsg = `Hi Mr. Sandwich (Malviya Nagar, Jaipur)!\nI'd like to place an enquiry for:\n${lines.join(
      "\n"
    )}\n\nEstimated Total: ₹${total}`;

    act.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; font-weight:700; font-size:1.1rem; margin-bottom:16px;">
        <span>Estimated Total</span>
        <span>₹${total}</span>
      </div>
      <div style="display:flex; flex-wrap:wrap; gap:10px;">
        <a href="${esc(
          Store.buildWhatsAppUrl(waMsg)
        )}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp" style="flex:1;">
          ${ICONS.whatsapp} Send Enquiry on WhatsApp
        </a>
        <button type="button" class="btn btn-outline" id="tray-clear-btn">Clear</button>
      </div>
    `;

    wrap.querySelectorAll("[data-tray-dec]").forEach((btn) =>
      btn.addEventListener("click", () => {
        Store.updateTrayQty(btn.getAttribute("data-tray-dec"), -1);
        renderTrayContents();
      })
    );
    wrap.querySelectorAll("[data-tray-inc]").forEach((btn) =>
      btn.addEventListener("click", () => {
        Store.updateTrayQty(btn.getAttribute("data-tray-inc"), 1);
        renderTrayContents();
      })
    );
    document.getElementById("tray-clear-btn").addEventListener("click", () => {
      Store.clearTray();
      renderTrayContents();
    });
  }

  let lbState = { items: [], index: 0 };
  function openLightbox(items, index) {
    ensureModalsMounted();
    lbState = { items, index };
    renderLightboxFrame();
    document.getElementById("lightbox-modal").classList.add("open");
  }

  function shiftLightbox(delta) {
    if (!lbState.items.length) return;
    lbState.index =
      (lbState.index + delta + lbState.items.length) % lbState.items.length;
    renderLightboxFrame();
  }

  function renderLightboxFrame() {
    const item = lbState.items[lbState.index];
    if (!item) return;
    document.getElementById("lb-img").src = item.image;
    document.getElementById("lb-img").alt = item.title;
    document.getElementById("lb-title").textContent = item.title;
    document.getElementById("lb-desc").textContent = item.caption || "";
  }

  document.addEventListener("DOMContentLoaded", () => {
    ensureModalsMounted();
    renderHeader();
    renderFooter();
    const prevBtn = document.getElementById("lb-prev");
    const nextBtn = document.getElementById("lb-next");
    if (prevBtn) prevBtn.addEventListener("click", () => shiftLightbox(-1));
    if (nextBtn) nextBtn.addEventListener("click", () => shiftLightbox(1));
  });

  function renderProductCard(item) {
    const isOut = item.available === false;
    return `
      <article class="product-card ${isOut ? "unavailable" : ""}">
        <div class="product-img-wrap">
          <img src="${esc(item.image)}" alt="${esc(item.name)}" loading="lazy" />
          <div class="product-badges">
            <div>
              ${
                item.bestseller
                  ? `<span class="pill-tag pill-bestseller">Bestseller</span>`
                  : item.featured
                  ? `<span class="pill-tag pill-featured">Featured</span>`
                  : ""
              }
            </div>
            <div>
              ${
                isOut
                  ? `<span class="pill-tag pill-unavailable">Unavailable</span>`
                  : ""
              }
            </div>
          </div>
        </div>
        <div class="product-body">
          <div class="product-meta-top">
            <span class="product-subsec">${esc(item.subSection || item.category)}</span>
            <span class="veg-badge" title="100% Vegetarian"><span class="veg-icon"></span> Veg</span>
          </div>
          <h3 class="product-title">${esc(item.name)}</h3>
          <p class="product-desc">${esc(item.description)}</p>
          <div class="product-footer">
            <div class="price-block">
              <span class="price-main">${formatPrice(item)}</span>
              ${
                item.priceLabel
                  ? `<span class="price-note">${esc(item.priceLabel)}</span>`
                  : ""
              }
            </div>
            <div class="product-actions">
              <button type="button" class="btn btn-outline btn-sm" data-view-item="${esc(
                item.id
              )}">Details</button>
              ${
                isOut
                  ? ""
                  : `<button type="button" class="btn btn-primary btn-sm" data-add-item="${esc(
                      item.id
                    )}">+ Enquiry</button>`
              }
            </div>
          </div>
        </div>
      </article>
    `;
  }

  function bindProductGridEvents(container) {
    if (!container) return;
    container.querySelectorAll("[data-view-item]").forEach((btn) => {
      btn.addEventListener("click", () =>
        openProductModal(btn.getAttribute("data-view-item"))
      );
    });
    container.querySelectorAll("[data-add-item]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = Store.getMenu().find(
          (m) => m.id === btn.getAttribute("data-add-item")
        );
        if (!item) return;
        if (item.secondaryPrice) {
          openProductModal(item.id);
        } else {
          Store.addToTray(item, "", item.price);
          showToast(`Added ${item.name} to enquiry`);
        }
      });
    });
  }

  window.MrSandwichUI = {
    ICONS,
    renderProductCard,
    bindProductGridEvents,
    openProductModal,
    openLightbox,
    openTrayModal,
    showToast,
  };
})();
