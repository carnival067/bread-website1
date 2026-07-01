(function () {
  const navItems = [
    ["index.html", "Home"],
    ["about.html", "About"],
    ["products.html", "Products"],
    ["wholesale.html", "Wholesale"],
    ["gallery.html", "Gallery"],
    ["faq.html", "FAQ"],
    ["contact.html", "Contact"]
  ];

  const faqItems = [
    {
      question: "Do you supply wholesale only?",
      answer: "BreadCo is focused on wholesale supply for food businesses, including cafes, restaurants, hotels, caterers, grocers, supermarkets, schools, clubs, and events."
    },
    {
      question: "What areas do you deliver to?",
      answer: "BreadCo supplies Melbourne and country Victoria from Springvale. Contact the team with your suburb and delivery needs for current delivery information."
    },
    {
      question: "How do I request pricing?",
      answer: "Send a wholesale inquiry with your business details, delivery suburb, and product interests. BreadCo will provide current product list, pricing, and ordering information."
    },
    {
      question: "What is the minimum delivery order?",
      answer: "The minimum delivery order is $55."
    },
    {
      question: "When do orders need to be placed?",
      answer: "Orders must be emailed no later than 2:30pm the previous day. Orders are taken Monday to Friday."
    },
    {
      question: "Do you supply cafes and restaurants?",
      answer: "Yes. BreadCo supplies cafes, restaurants, hotels, caterers, supermarkets, grocers, schools, clubs, events, and food-service operators."
    },
    {
      question: "Can I order sourdough and rolls together?",
      answer: "Yes. Wholesale customers can inquire across sourdough, traditional breads, catering tins, square breads, buns, rolls, sliders, sweets, and donuts."
    },
    {
      question: "Do you supply catering businesses?",
      answer: "Yes. BreadCo offers catering tins, rolls, buns, focaccia, baguettes, donuts, and other bakery products suitable for catering and food-service menus."
    },
    {
      question: "Can you provide custom products?",
      answer: "Custom requirements can be discussed with the team. Availability depends on product type, order volume, timing, and bakery capacity."
    },
    {
      question: "How do I become a wholesale customer?",
      answer: "Complete the wholesale inquiry form or contact BreadCo directly by email at breadco511@gmail.com or contact@breadco.com.au."
    }
  ];

  const galleryItems = [
    {
      title: "Fresh artisan loaves",
      category: "Artisan bread",
      src: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1200&q=82"
    },
    {
      title: "Sourdough cooling racks",
      category: "Sourdough",
      src: "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&w=1200&q=82"
    },
    {
      title: "Bakery bench preparation",
      category: "Bakery process",
      src: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1200&q=82"
    },
    {
      title: "Golden rolls and buns",
      category: "Buns and rolls",
      src: "https://images.unsplash.com/photo-1612198790700-0ff08cb726e5?auto=format&fit=crop&w=1200&q=82"
    },
    {
      title: "Focaccia and table bread",
      category: "Food service",
      src: "https://images.unsplash.com/photo-1608198093002-ad4e005484ec?auto=format&fit=crop&w=1200&q=82"
    },
    {
      title: "Donuts for cafe counters",
      category: "Sweets",
      src: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=1200&q=82"
    },
    {
      title: "Wholesale bread selection",
      category: "Wholesale supply",
      src: "https://images.unsplash.com/photo-1589367920969-ab8e050bbb04?auto=format&fit=crop&w=1200&q=82"
    },
    {
      title: "Bread ready for service",
      category: "Cafe supply",
      src: "https://images.unsplash.com/photo-1534620808146-d33bb39128b2?auto=format&fit=crop&w=1200&q=82"
    }
  ];

  const qs = (selector, scope = document) => scope.querySelector(selector);
  const qsa = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

  function pageName() {
    const file = window.location.pathname.split("/").pop();
    return file || "index.html";
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function renderNav() {
    const mount = qs("[data-site-nav]");
    if (!mount) return;

    const current = pageName();
    const links = navItems
      .map(([href, label]) => {
        const active = current === href || (current === "" && href === "index.html");
        return `<a class="nav-link${active ? " is-active" : ""}" href="${href}"${active ? ' aria-current="page"' : ""}>${label}</a>`;
      })
      .join("");

    mount.innerHTML = `
      <header class="site-header" data-header>
        <a class="brand" href="index.html" aria-label="BreadCo home">
          <span class="brand-mark" aria-hidden="true">BC</span>
          <span>
            <strong>BreadCo</strong>
            <small>Wholesale Bakery</small>
          </span>
        </a>
        <nav class="desktop-nav" aria-label="Primary navigation">
          ${links}
        </nav>
        <div class="header-actions">
          <button class="icon-button theme-toggle" type="button" aria-label="Toggle dark mode" data-theme-toggle>
            <span data-theme-icon>MO</span>
          </button>
          <a class="button button-small button-primary desktop-cta" href="wholesale.html#wholesale-form">Request Wholesale Pricing</a>
          <button class="menu-button" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-menu" data-menu-toggle>
            <span></span><span></span><span></span>
          </button>
        </div>
      </header>
      <div class="mobile-menu" id="mobile-menu" data-mobile-menu>
        <nav aria-label="Mobile navigation">
          ${links}
          <a class="button button-primary button-wide" href="wholesale.html#wholesale-form">Request Wholesale Pricing</a>
        </nav>
      </div>
    `;
  }

  function renderFooter() {
    const mount = qs("[data-site-footer]");
    if (!mount) return;

    mount.innerHTML = `
      <footer class="site-footer">
        <div class="footer-grid">
          <div>
            <a class="brand footer-brand" href="index.html" aria-label="BreadCo home">
              <span class="brand-mark" aria-hidden="true">BC</span>
              <span>
                <strong>BreadCo</strong>
                <small>Wholesale Bakery</small>
              </span>
            </a>
            <p>Family-owned wholesale bakery in Springvale supplying artisan breads, sourdoughs, rolls, buns, catering products, and sweets across Melbourne and country Victoria.</p>
            <div class="footer-actions">
              <a class="button button-primary" href="wholesale.html#wholesale-form">Become a Wholesale Customer</a>
              <button class="button button-secondary" type="button" data-download-catalogue>Download Product List</button>
            </div>
          </div>
          <div>
            <h2>Explore</h2>
            <a href="products.html">Products</a>
            <a href="wholesale.html">Wholesale</a>
            <a href="catering.html">Catering</a>
            <a href="gallery.html">Gallery</a>
          </div>
          <div>
            <h2>Contact</h2>
            <p>1/2 Peace Street<br>Springvale VIC 3171</p>
            <a href="tel:0481760075">0481 760 075</a>
            <a href="mailto:breadco511@gmail.com">breadco511@gmail.com</a>
            <a href="mailto:contact@breadco.com.au">contact@breadco.com.au</a>
          </div>
          <div>
            <h2>Ordering</h2>
            <p>Orders are taken Monday to Friday and must be emailed no later than 2:30pm the previous day.</p>
            <p>Minimum delivery order: $55.</p>
          </div>
        </div>
        <div class="footer-bottom">
          <p>Copyright <span data-year></span> BreadCo. Wholesale bakery Springvale, Victoria.</p>
          <a href="https://www.breadco.com.au">www.breadco.com.au</a>
        </div>
      </footer>
    `;
  }

  function setupTheme() {
    const saved = localStorage.getItem("breadco-theme");
    const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    const theme = saved || (prefersDark ? "dark" : "light");
    document.documentElement.dataset.theme = theme;
    updateThemeIcon(theme);

    qsa("[data-theme-toggle]").forEach((button) => {
      button.addEventListener("click", () => {
        const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
        document.documentElement.dataset.theme = next;
        localStorage.setItem("breadco-theme", next);
        updateThemeIcon(next);
      });
    });
  }

  function updateThemeIcon(theme) {
    qsa("[data-theme-icon]").forEach((icon) => {
      icon.textContent = theme === "dark" ? "SU" : "MO";
    });
  }

  function setupMobileMenu() {
    const button = qs("[data-menu-toggle]");
    const menu = qs("[data-mobile-menu]");
    if (!button || !menu) return;

    button.addEventListener("click", () => {
      const open = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!open));
      button.classList.toggle("is-open", !open);
      menu.classList.toggle("is-open", !open);
      document.body.classList.toggle("menu-open", !open);
    });

    qsa("a", menu).forEach((link) => {
      link.addEventListener("click", () => {
        button.setAttribute("aria-expanded", "false");
        button.classList.remove("is-open");
        menu.classList.remove("is-open");
        document.body.classList.remove("menu-open");
      });
    });
  }

  function renderCategoryCards() {
    const mount = qs("[data-category-cards]");
    if (!mount || !window.BREADCO_CATEGORIES) return;

    mount.innerHTML = window.BREADCO_CATEGORIES
      .map((category) => `
        <article class="category-card reveal">
          <a href="products.html?category=${category.slug}" aria-label="Explore ${escapeHtml(category.name)}">
            <img src="${category.image}" alt="${escapeHtml(category.name)}" loading="lazy">
            <span>${escapeHtml(category.shortName)}</span>
            <h3>${escapeHtml(category.name)}</h3>
            <p>${escapeHtml(category.description)}</p>
            <strong>Explore Products</strong>
          </a>
        </article>
      `)
      .join("");
  }

  function productCard(product) {
    return `
      <article class="product-card reveal" data-category="${product.category}">
        <img src="${product.image}" alt="${escapeHtml(product.name)}" loading="lazy">
        <div class="product-card-body">
          <div class="product-meta">
            <span>${escapeHtml(product.categoryName)}</span>
            <strong>${escapeHtml(product.weight)}</strong>
          </div>
          <h3>${escapeHtml(product.name)}</h3>
          <p>${escapeHtml(product.description)}</p>
          <div class="use-case">
            <span>Best for</span>
            <strong>${escapeHtml(product.useCase)}</strong>
          </div>
          <a class="button button-secondary button-wide" href="contact.html?product=${encodeURIComponent(product.name)}#contact-form">Request Pricing</a>
        </div>
      </article>
    `;
  }

  function renderFeaturedProducts() {
    const mount = qs("[data-featured-products]");
    if (!mount || !window.BREADCO_PRODUCTS) return;
    const featured = window.BREADCO_PRODUCTS.filter((item) => item.featured).slice(0, 8);
    mount.innerHTML = featured.map(productCard).join("");
  }

  function renderProductCatalogue() {
    const grid = qs("[data-product-grid]");
    const tabs = qs("[data-product-tabs]");
    const search = qs("[data-product-search]");
    const count = qs("[data-product-count]");
    if (!grid || !window.BREADCO_PRODUCTS || !window.BREADCO_CATEGORIES) return;

    const params = new URLSearchParams(window.location.search);
    let activeCategory = params.get("category") || "all";

    function renderTabs() {
      if (!tabs) return;
      const allButton = `<button class="filter-button${activeCategory === "all" ? " is-active" : ""}" type="button" data-filter="all">All Products</button>`;
      const categoryButtons = window.BREADCO_CATEGORIES.map((category) => `
        <button class="filter-button${activeCategory === category.slug ? " is-active" : ""}" type="button" data-filter="${category.slug}">
          ${escapeHtml(category.shortName)}
        </button>
      `).join("");
      tabs.innerHTML = allButton + categoryButtons;
    }

    function applyFilters() {
      const term = search ? search.value.trim().toLowerCase() : "";
      const filtered = window.BREADCO_PRODUCTS.filter((product) => {
        const categoryMatch = activeCategory === "all" || product.category === activeCategory;
        const text = `${product.name} ${product.categoryName} ${product.description} ${product.useCase}`.toLowerCase();
        return categoryMatch && (!term || text.includes(term));
      });

      grid.innerHTML = filtered.length
        ? filtered.map(productCard).join("")
        : `<div class="empty-state"><h2>No products found</h2><p>Try another search term or contact BreadCo for current wholesale availability.</p></div>`;

      if (count) {
        count.textContent = `${filtered.length} product${filtered.length === 1 ? "" : "s"} shown`;
      }
      observeReveals();
    }

    renderTabs();
    applyFilters();

    if (tabs) {
      tabs.addEventListener("click", (event) => {
        const button = event.target.closest("[data-filter]");
        if (!button) return;
        activeCategory = button.dataset.filter;
        renderTabs();
        applyFilters();
      });
    }

    if (search) {
      search.addEventListener("input", applyFilters);
    }
  }

  function renderFaqs() {
    qsa("[data-faq-list]").forEach((mount) => {
      const limit = Number(mount.dataset.faqLimit || faqItems.length);
      const items = faqItems.slice(0, limit);
      mount.innerHTML = items.map((item, index) => `
        <div class="faq-item reveal">
          <h3>
            <button type="button" aria-expanded="${index === 0 ? "true" : "false"}">
              <span>${escapeHtml(item.question)}</span>
              <span class="faq-icon" aria-hidden="true">+</span>
            </button>
          </h3>
          <div class="faq-panel"${index === 0 ? "" : " hidden"}>
            <p>${escapeHtml(item.answer)}</p>
          </div>
        </div>
      `).join("");
    });

    qsa(".faq-item button").forEach((button) => {
      button.addEventListener("click", () => {
        const expanded = button.getAttribute("aria-expanded") === "true";
        const panel = button.closest(".faq-item").querySelector(".faq-panel");
        button.setAttribute("aria-expanded", String(!expanded));
        panel.hidden = expanded;
      });
    });
  }

  function renderGallery() {
    const mount = qs("[data-gallery-grid]");
    if (!mount) return;
    mount.innerHTML = galleryItems.map((item, index) => `
      <button class="gallery-item reveal" type="button" data-gallery-index="${index}" aria-label="Open ${escapeHtml(item.title)} image">
        <img src="${item.src}" alt="${escapeHtml(item.title)}" loading="lazy">
        <span>
          <strong>${escapeHtml(item.title)}</strong>
          <small>${escapeHtml(item.category)}</small>
        </span>
      </button>
    `).join("");

    mount.addEventListener("click", (event) => {
      const button = event.target.closest("[data-gallery-index]");
      if (!button) return;
      openLightbox(Number(button.dataset.galleryIndex));
    });
  }

  function openLightbox(index) {
    const item = galleryItems[index];
    if (!item) return;
    let lightbox = qs("[data-lightbox]");
    if (!lightbox) {
      lightbox = document.createElement("div");
      lightbox.className = "lightbox";
      lightbox.dataset.lightbox = "";
      document.body.appendChild(lightbox);
    }
    lightbox.innerHTML = `
      <div class="lightbox-backdrop" data-lightbox-close></div>
      <figure>
        <button class="icon-button lightbox-close" type="button" aria-label="Close gallery image" data-lightbox-close>CL</button>
        <img src="${item.src}" alt="${escapeHtml(item.title)}">
        <figcaption>
          <strong>${escapeHtml(item.title)}</strong>
          <span>${escapeHtml(item.category)}</span>
        </figcaption>
      </figure>
    `;
    lightbox.classList.add("is-open");
    qs("[data-lightbox-close]", lightbox).focus();
  }

  function setupLightboxClose() {
    document.addEventListener("click", (event) => {
      if (!event.target.closest("[data-lightbox-close]")) return;
      const lightbox = qs("[data-lightbox]");
      if (lightbox) lightbox.classList.remove("is-open");
    });

    document.addEventListener("keydown", (event) => {
      if (event.key !== "Escape") return;
      const lightbox = qs("[data-lightbox]");
      if (lightbox) lightbox.classList.remove("is-open");
    });
  }

  function setupDownloadCatalogue() {
    document.addEventListener("click", (event) => {
      const button = event.target.closest("[data-download-catalogue]");
      if (!button || !window.BREADCO_PRODUCTS) return;
      const rows = [
        ["Category", "Product", "Weight", "Best Use", "Pricing"],
        ...window.BREADCO_PRODUCTS.map((item) => [
          item.categoryName,
          item.name,
          item.weight,
          item.useCase,
          "Contact BreadCo for current wholesale pricing"
        ])
      ];
      const csv = rows.map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(",")).join("\n");
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "breadco-wholesale-product-list.csv";
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
    });
  }

  function setupForms() {
    qsa("form[data-mail-form]").forEach((form) => {
      form.addEventListener("submit", (event) => {
        event.preventDefault();
        const data = new FormData(form);
        const subject = form.dataset.subject || "BreadCo website inquiry";
        const body = Array.from(data.entries())
          .filter(([, value]) => String(value).trim())
          .map(([key, value]) => `${labelFromName(key)}: ${value}`)
          .join("\n");
        const mailto = `mailto:breadco511@gmail.com?cc=contact@breadco.com.au&subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        const status = qs("[data-form-status]", form);
        if (status) {
          status.textContent = "Opening your email app with the inquiry details.";
        }
        window.location.href = mailto;
      });
    });

    const params = new URLSearchParams(window.location.search);
    const product = params.get("product");
    if (product) {
      qsa("textarea[name='message']").forEach((field) => {
        if (!field.value) {
          field.value = `I would like current wholesale pricing and availability for ${product}.`;
        }
      });
      qsa("input[name='productsInterested']").forEach((field) => {
        if (!field.value) field.value = product;
      });
    }
  }

  function labelFromName(name) {
    return name
      .replace(/([A-Z])/g, " $1")
      .replace(/^./, (letter) => letter.toUpperCase());
  }

  function setupBackToTop() {
    const button = qs("[data-back-to-top]");
    if (!button) return;
    const toggle = () => button.classList.toggle("is-visible", window.scrollY > 500);
    window.addEventListener("scroll", toggle, { passive: true });
    button.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    toggle();
  }

  function observeReveals() {
    const reveals = qsa(".reveal:not(.is-visible)");
    if (!reveals.length) return;
    if (!("IntersectionObserver" in window)) {
      reveals.forEach((item) => item.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12 });
    reveals.forEach((item) => observer.observe(item));
  }

  function setupYear() {
    qsa("[data-year]").forEach((item) => {
      item.textContent = new Date().getFullYear();
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderNav();
    renderFooter();
    setupTheme();
    setupMobileMenu();
    renderCategoryCards();
    renderFeaturedProducts();
    renderProductCatalogue();
    renderFaqs();
    renderGallery();
    setupLightboxClose();
    setupDownloadCatalogue();
    setupForms();
    setupBackToTop();
    setupYear();
    observeReveals();
  });
})();
