import {
  firebaseConfig,
  DEFAULT_STORE_SETTINGS
} from "./firebase-config.js";

const isFirebaseConfigured =
  firebaseConfig.apiKey && !firebaseConfig.apiKey.startsWith("REMPLACER_");

let firebaseApp = null;
let auth = null;
let db = null;
let fbModules = {};

if (isFirebaseConfigured) {
  const [{ initializeApp }, authMod, firestoreMod] = await Promise.all([
    import("https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js"),
    import("https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js"),
    import("https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js")
  ]);
  firebaseApp = initializeApp(firebaseConfig);
  auth = authMod.getAuth(firebaseApp);
  db = firestoreMod.getFirestore(firebaseApp);
  fbModules = { ...authMod, ...firestoreMod };
}

const I18N = {
  fr: {
    nav_home: "Accueil",
    nav_shop: "Boutique",
    nav_collections: "Collections",
    nav_custom: "Personnalisation",
    nav_about: "À propos",
    nav_contact: "Contact",
    nav_faq_track: "FAQ & Suivi",
    hero_kicker: "BIJOUX & ACCESSOIRES EN PERLES",
    hero_desc: "Des créations uniques, raffinées et intemporelles pour sublimer votre beauté.",
    hero_cta_collections: "Découvrir nos collections →",
    hero_cta_shop: "Visiter la boutique",
    bestsellers_title: "Nos Meilleures Ventes",
    bestsellers_sub: "Pièces d'exception sélectionnées pour leur éclat et leur finition artisanale.",
    home_about_title: "À propos de PERLUXE",
    home_about_lead: "Plus qu'une marque, une signature.",
    home_about_body: "PERLUXE incarne l'élégance, le raffinement et la féminité à travers des créations artisanales en perles d'exception, confectionnées avec soin au Bénin et expédiées à l'international.",
    learn_more: "En savoir plus →",
    pillar_quality_title: "Qualité Premium",
    pillar_quality_desc: "Perles sélectionnées et montages soignés pour une tenue durable.",
    pillar_order_title: "Commande Directe & WhatsApp",
    pillar_order_desc: "Numéro de commande unique et accompagnement personnalisé sur WhatsApp.",
    pillar_intl_title: "Livraison Internationale",
    pillar_intl_desc: "Expéditions au Bénin, en Afrique et dans le monde entier.",
    shop_title: "Boutique PERLUXE",
    shop_sub: "Tous les prix sont convertis automatiquement depuis notre tarif de référence en FCFA.",
    all_collections: "Toutes les collections",
    collections_title: "Nos Collections",
    collections_sub: "Explorez l'univers de chaque collection et accédez directement aux pièces associées.",
    custom_title: "Création sur Mesure & Personnalisation",
    custom_sub: "Choisissez vos perles, longueurs, teintes et finitions pour une pièce unique.",
    custom_form_title: "Configurer votre demande",
    field_fullname: "Nom complet *",
    field_whatsapp: "Téléphone / WhatsApp *",
    field_category: "Catégorie souhaitée *",
    custom_palette: "Palette / Couleurs *",
    custom_size: "Taille / Tour de poignet ou de taille",
    custom_occasion: "Événement / Occasion",
    custom_notes: "Détails & inspirations",
    custom_submit: "Envoyer & discuter sur WhatsApp",
    custom_guide_title: "Comment se déroule le sur-mesure ?",
    custom_step_1: "1. Vous indiquez la catégorie, les dimensions, les nuances et votre occasion.",
    custom_step_2: "2. La demande est enregistrée et transmise à l'atelier PERLUXE sur WhatsApp.",
    custom_step_3: "3. Nous validons ensemble le devis en FCFA (ou devise choisie) et le délai de confection.",
    custom_step_4: "4. Votre création est confectionnée avec soin et expédiée au Bénin ou à l'international.",
    about_page_title: "À propos de PERLUXE",
    about_page_sub: "Savoir-faire artisanal, raffinement et rayonnement du Bénin vers le monde.",
    about_story_heading: "Notre histoire & identité",
    about_story_p1: "Née d'une passion pour l'esthétique intemporelle et le travail minutieux des perles, PERLUXE crée des bijoux et accessoires qui allient noblesse des matières, élégance discrète et présence royale.",
    about_story_p2: "Chaque pièce — des bracelets et perles de taille aux couronnes, accessoires pour cheveux, chaînes de téléphone et coffrets cadeaux — est pensée pour sublimer chaque silhouette au quotidien comme lors des grands moments.",
    about_intl_heading: "Présence au Bénin & à l'international",
    about_intl_p1: "Basée au Bénin avec un service client réactif et une logistique adaptable, PERLUXE accompagne les clientes locales ainsi que la diaspora et les acheteurs internationaux en Afrique, en Europe, en Amérique et en Asie.",
    about_intl_p2: "Consultez les prix dans la monnaie de votre choix (FCFA, Euro, Dollar américain, Yuan chinois) et finalisez votre commande directement avec notre équipe sur WhatsApp.",
    contact_title: "Contactez PERLUXE",
    contact_sub: "Une question sur une commande, une taille ou une livraison internationale ? Nous sommes à votre écoute.",
    contact_form_title: "Envoyer un message",
    contact_message: "Message *",
    contact_send: "Envoyer le message",
    contact_direct_title: "Coordonnées directes",
    faq_track_title: "FAQ & Suivi des Commandes",
    faq_track_sub: "Vérifiez l'état de votre commande avec votre numéro unique ou consultez les réponses fréquentes.",
    track_heading: "Suivre une commande",
    track_desc: "Saisissez votre numéro de commande reçu lors de la validation (ex. PRL-2026-1001).",
    track_btn: "Rechercher",
    faq_heading: "Questions fréquentes",
    cart_title: "Votre Panier PERLUXE",
    subtotal_label: "Sous-total",
    shipping_label: "Livraison",
    total_label: "Total estimé",
    checkout_details_title: "Coordonnées & Livraison",
    submit_order_whatsapp: "Valider la commande & ouvrir WhatsApp",
    footer_links: "Liens utiles",
    footer_info: "Informations",
    footer_shipping_info: "Livraison Bénin & International",
    footer_bespoke: "Commandes personnalisées",
    footer_intl_box: "International & Devises"
  },
  en: {
    nav_home: "Home",
    nav_shop: "Shop",
    nav_collections: "Collections",
    nav_custom: "Custom Order",
    nav_about: "About",
    nav_contact: "Contact",
    nav_faq_track: "FAQ & Tracking",
    hero_kicker: "HANDCRAFTED PEARL JEWELRY & ACCESSORIES",
    hero_desc: "Unique, refined, and timeless creations crafted to elevate your beauty.",
    hero_cta_collections: "Explore collections →",
    hero_cta_shop: "Visit the shop",
    bestsellers_title: "Best Sellers",
    bestsellers_sub: "Signature pieces selected for their radiance and artisanal craftsmanship.",
    home_about_title: "About PERLUXE",
    home_about_lead: "More than a brand, a signature.",
    home_about_body: "PERLUXE embodies elegance, refinement, and femininity through handcrafted pearl creations made with care in Benin and shipped worldwide.",
    learn_more: "Learn more →",
    pillar_quality_title: "Premium Quality",
    pillar_quality_desc: "Selected pearls and careful finishing for lasting wear.",
    pillar_order_title: "Direct Order & WhatsApp",
    pillar_order_desc: "Unique order number and personal assistance on WhatsApp.",
    pillar_intl_title: "Worldwide Shipping",
    pillar_intl_desc: "Deliveries across Benin, Africa, and international destinations.",
    shop_title: "PERLUXE Shop",
    shop_sub: "All prices convert automatically from our reference rate in FCFA.",
    all_collections: "All collections",
    collections_title: "Our Collections",
    collections_sub: "Explore each collection and jump straight to its creations.",
    custom_title: "Bespoke & Custom Creations",
    custom_sub: "Choose your pearls, lengths, tones, and finishes for a one-of-a-kind piece.",
    custom_form_title: "Configure your request",
    field_fullname: "Full name *",
    field_whatsapp: "Phone / WhatsApp *",
    field_category: "Desired category *",
    custom_palette: "Color palette *",
    custom_size: "Size / Wrist or waist measurement",
    custom_occasion: "Occasion / Event",
    custom_notes: "Details & inspiration",
    custom_submit: "Send & chat on WhatsApp",
    custom_guide_title: "How does bespoke ordering work?",
    custom_step_1: "1. Share the category, measurements, colors, and occasion.",
    custom_step_2: "2. Your request is saved and sent to the PERLUXE studio on WhatsApp.",
    custom_step_3: "3. We confirm the quote in FCFA (or your currency) and crafting time.",
    custom_step_4: "4. Your piece is handcrafted with care and shipped in Benin or abroad.",
    about_page_title: "About PERLUXE",
    about_page_sub: "Artisanal mastery, refinement, and heritage from Benin to the world.",
    about_story_heading: "Our story & identity",
    about_story_p1: "Born from a passion for timeless aesthetics and meticulous beadwork, PERLUXE creates jewelry and accessories blending noble textures, subtle grace, and royal poise.",
    about_story_p2: "Every piece — from bracelets and waist beads to crowns, hair accessories, phone charms, and gift sets — is crafted to complement everyday wear and special occasions.",
    about_intl_heading: "Benin & International Reach",
    about_intl_p1: "Based in Benin with responsive support and flexible shipping, PERLUXE serves local clients as well as the diaspora and international buyers across Africa, Europe, the Americas, and Asia.",
    about_intl_p2: "Browse prices in your preferred currency (FCFA, Euro, US Dollar, Chinese Yuan) and finalize your order directly with our team on WhatsApp.",
    contact_title: "Contact PERLUXE",
    contact_sub: "Questions about an order, sizing, or international shipping? We are here to help.",
    contact_form_title: "Send a message",
    contact_message: "Message *",
    contact_send: "Send message",
    contact_direct_title: "Direct contact",
    faq_track_title: "FAQ & Order Tracking",
    faq_track_sub: "Check your order status with your unique order number or browse common answers.",
    track_heading: "Track an order",
    track_desc: "Enter the unique order number you received at checkout (e.g. PRL-2026-1001).",
    track_btn: "Search",
    faq_heading: "Frequently Asked Questions",
    cart_title: "Your PERLUXE Bag",
    subtotal_label: "Subtotal",
    shipping_label: "Shipping",
    total_label: "Estimated total",
    checkout_details_title: "Contact & Delivery Details",
    submit_order_whatsapp: "Place order & open WhatsApp",
    footer_links: "Quick links",
    footer_info: "Information",
    footer_shipping_info: "Benin & Worldwide Shipping",
    footer_bespoke: "Custom orders",
    footer_intl_box: "International & Currencies"
  }
};

const ORDER_STATUS_LABELS = {
  en_attente_whatsapp: { fr: "En attente WhatsApp", en: "Pending WhatsApp" },
  confirmee: { fr: "Confirmée", en: "Confirmed" },
  en_preparation: { fr: "En préparation", en: "In preparation" },
  expediee: { fr: "Expédiée", en: "Shipped" },
  livree: { fr: "Livrée", en: "Delivered" },
  annulee: { fr: "Annulée", en: "Cancelled" }
};

const STORAGE_KEYS = {
  lang: "perluxe_lang",
  currency: "perluxe_currency",
  cart: "perluxe_cart",
  products: "perluxe_products_v2",
  collections: "perluxe_collections_v2",
  orders: "perluxe_orders",
  settings: "perluxe_settings",
  localAdmin: "perluxe_local_admin"
};

let state = {
  lang: localStorage.getItem(STORAGE_KEYS.lang) || "fr",
  currency: localStorage.getItem(STORAGE_KEYS.currency) || "XOF",
  cart: JSON.parse(localStorage.getItem(STORAGE_KEYS.cart) || "[]"),
  products: JSON.parse(localStorage.getItem(STORAGE_KEYS.products) || "[]"),
  collections: JSON.parse(localStorage.getItem(STORAGE_KEYS.collections) || "[]"),
  orders: JSON.parse(localStorage.getItem(STORAGE_KEYS.orders) || "[]"),
  settings: {
    ...DEFAULT_STORE_SETTINGS,
    ...JSON.parse(localStorage.getItem(STORAGE_KEYS.settings) || "{}"),
    currencyRatesFromXOF: {
      ...DEFAULT_STORE_SETTINGS.currencyRatesFromXOF,
      ...(JSON.parse(localStorage.getItem(STORAGE_KEYS.settings) || "{}").currencyRatesFromXOF || {})
    }
  },
  selectedCategory: "all",
  selectedCollection: "all",
  searchQuery: "",
  adminUser: null,
  localAdminActive: JSON.parse(localStorage.getItem(STORAGE_KEYS.localAdmin) || "false")
};

function saveLocalState() {
  localStorage.setItem(STORAGE_KEYS.lang, state.lang);
  localStorage.setItem(STORAGE_KEYS.currency, state.currency);
  localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(state.cart));
  localStorage.setItem(STORAGE_KEYS.products, JSON.stringify(state.products));
  localStorage.setItem(STORAGE_KEYS.collections, JSON.stringify(state.collections));
  localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(state.orders));
  localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(state.settings));
  localStorage.setItem(STORAGE_KEYS.localAdmin, JSON.stringify(state.localAdminActive));
}

function showToast(msg) {
  const el = document.getElementById("toastBanner");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.remove("show"), 2800);
}

function convertFromXOF(priceXOF, targetCurrency = state.currency) {
  const xof = Number(priceXOF) || 0;
  if (targetCurrency === "XOF") return Math.round(xof);
  const rate = Number(state.settings.currencyRatesFromXOF[targetCurrency]) || 1;
  return Number((xof / rate).toFixed(2));
}

function formatPriceFromXOF(priceXOF, targetCurrency = state.currency) {
  const converted = convertFromXOF(priceXOF, targetCurrency);
  const symbol = state.settings.currencySymbols[targetCurrency] || targetCurrency;
  if (targetCurrency === "XOF") {
    return `${converted.toLocaleString("fr-FR")} ${symbol}`;
  }
  return `${symbol}${converted.toLocaleString(state.lang === "fr" ? "fr-FR" : "en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })}`;
}

function getCategoryLabel(catId) {
  const found = state.settings.categories.find((c) => c.id === catId);
  if (!found) return catId;
  return state.lang === "fr" ? found.fr : found.en;
}

function getProductName(prod) {
  return state.lang === "fr" ? prod.nameFr || prod.nameEn : prod.nameEn || prod.nameFr;
}

function getProductDesc(prod) {
  return state.lang === "fr" ? prod.descFr || prod.descEn : prod.descEn || prod.descFr;
}

function getCollectionTitle(col) {
  return state.lang === "fr" ? col.titleFr || col.titleEn : col.titleEn || col.titleFr;
}

function getCollectionDesc(col) {
  return state.lang === "fr" ? col.descFr || col.descEn : col.descEn || col.descFr;
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

async function deleteProductById(id, reasonMessage = "Article supprimé") {
  state.products = state.products.filter((item) => item.id !== id);
  saveLocalState();
  renderAll();
  renderAdminProducts();
  showToast(reasonMessage);
  if (isFirebaseConfigured && db) {
    try {
      await fbModules.deleteDoc(fbModules.doc(db, "products", id));
    } catch (err) {
      console.warn(err.message);
    }
  }
}

async function syncFromFirestore() {
  if (!isFirebaseConfigured || !db) return;
  try {
    const { collection, getDocs, doc, getDoc } = fbModules;
    const settingsSnap = await getDoc(doc(db, "storeSettings", "main"));
    if (settingsSnap.exists()) {
      const data = settingsSnap.data();
      state.settings = {
        ...state.settings,
        ...data,
        currencyRatesFromXOF: {
          ...state.settings.currencyRatesFromXOF,
          ...(data.currencyRatesFromXOF || {})
        }
      };
    }

    const prodsSnap = await getDocs(collection(db, "products"));
    state.products = prodsSnap.docs.map((d) => ({ id: d.id, ...d.data() }));

    const colsSnap = await getDocs(collection(db, "collections"));
    state.collections = colsSnap.docs.map((d) => ({ id: d.id, ...d.data() }));

    if (state.adminUser) {
      const ordersSnap = await getDocs(collection(db, "orders"));
      state.orders = ordersSnap.docs.map((d) => ({ id: d.id, ...d.data() }));
    }

    saveLocalState();
    renderAll();
  } catch (err) {
    console.warn("Sync Firestore:", err.message);
  }
}

function navigateTo(pageId, filterCat = null, filterCol = null) {
  if (filterCat) state.selectedCategory = filterCat;
  if (filterCol) state.selectedCollection = filterCol;

  document.querySelectorAll(".page-view").forEach((sec) => {
    sec.classList.toggle("active", sec.id === `page-${pageId}`);
  });

  document.querySelectorAll(".nav-link").forEach((link) => {
    link.classList.toggle("active", link.dataset.page === pageId);
  });

  document.getElementById("mainNav")?.classList.remove("open");
  window.scrollTo({ top: 0, behavior: "smooth" });
  renderShop();
}

function applyTranslations() {
  document.documentElement.lang = state.lang;
  const dict = I18N[state.lang] || I18N.fr;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key]) el.textContent = dict[key];
  });

  document.getElementById("topTagline").textContent =
    state.lang === "fr" ? "Élégance au fil des perles." : "Elegance threaded in pearls.";
  document.getElementById("topShippingNote").textContent =
    state.lang === "fr" ? "✈ Livraison partout dans le monde" : "✈ Worldwide delivery";
  document.getElementById("heroScriptText").textContent =
    state.lang === "fr" ? "Élégance au fil des perles." : "Elegance threaded in pearls.";

  const searchInput = document.getElementById("shopSearchInput");
  if (searchInput) {
    searchInput.placeholder =
      state.lang === "fr" ? "Rechercher une création..." : "Search a creation...";
  }
}

function renderHome() {
  const catGrid = document.getElementById("homeCategoriesGrid");
  catGrid.innerHTML = state.settings.categories
    .map(
      (c) => `
      <button type="button" class="category-tile" data-goto-cat="${c.id}">
        <span class="category-tile-icon">${c.icon || "✦"}</span>
        <span class="category-tile-label">${state.lang === "fr" ? c.fr : c.en}</span>
      </button>
    `
    )
    .join("");

  catGrid.querySelectorAll("[data-goto-cat]").forEach((btn) => {
    btn.addEventListener("click", () => navigateTo("boutique", btn.dataset.gotoCat, "all"));
  });

  const featuredCol =
    state.collections.find((c) => c.featuredHome) || state.collections[0];
  const featuredBox = document.getElementById("homeFeaturedCollection");
  if (featuredCol) {
    featuredBox.innerHTML = `
      <div>
        <p class="featured-col-script">${getCollectionTitle(featuredCol)}</p>
        <p style="margin-bottom:1.4rem;">${getCollectionDesc(featuredCol)}</p>
        <button type="button" class="btn btn-dark" id="exploreFeaturedColBtn">
          ${state.lang === "fr" ? "Explorer la collection →" : "Explore collection →"}
        </button>
      </div>
      <div>
        ${
          featuredCol.imageUrl
            ? `<img src="${featuredCol.imageUrl}" alt="${getCollectionTitle(featuredCol)}" class="featured-col-img" />`
            : `<div class="empty-media-slot">${state.lang === "fr" ? "Ajoutez la photo de cette collection dans l'espace administrateur." : "Add this collection's photo in the admin panel."}</div>`
        }
      </div>
    `;
    document.getElementById("exploreFeaturedColBtn")?.addEventListener("click", () => {
      navigateTo("boutique", "all", featuredCol.id);
    });
  } else {
    featuredBox.innerHTML = `
      <div class="empty-media-slot" style="grid-column:1/-1;">
        ${state.lang === "fr" ? "Aucune collection ajoutée pour le moment. Ajoutez vos collections dans l'espace administrateur." : "No collections added yet. Add collections in the admin panel."}
      </div>
    `;
  }

  const bestGrid = document.getElementById("bestsellersGrid");
  const bestsellers = state.products.filter((p) => p.bestseller && Number(p.stock) > 0);
  const listToShow = bestsellers.length ? bestsellers : state.products.filter((p) => Number(p.stock) > 0).slice(0, 4);
  if (!listToShow.length) {
    bestGrid.innerHTML = `<div class="empty-media-slot" style="grid-column:1/-1;">${
      state.lang === "fr"
        ? "Aucun article disponible pour le moment. Ajoutez vos articles avec photo, prix et stock dans l'espace administrateur."
        : "No items available yet. Add items with photo, price, and stock in the admin panel."
    }</div>`;
    return;
  }
  bestGrid.innerHTML = listToShow.map((p) => buildProductCardHTML(p)).join("");
  bindProductCardEvents(bestGrid);
}

function buildProductCardHTML(prod) {
  const stockNum = Number(prod.stock) || 0;
  const outOfStock = stockNum <= 0;
  const stockLabel = outOfStock
    ? state.lang === "fr" ? "Stock épuisé" : "Out of stock"
    : state.lang === "fr" ? `En stock (${stockNum})` : `In stock (${stockNum})`;

  return `
    <article class="product-card">
      <div class="product-img-wrap" data-open-product="${prod.id}">
        ${
          prod.imageUrl
            ? `<img src="${prod.imageUrl}" alt="${getProductName(prod)}" loading="lazy" />`
            : `<div class="empty-media-slot" style="border:none; min-height:100%; width:100%;">${state.lang === "fr" ? "Photo à ajouter dans l'admin" : "Photo to add in admin"}</div>`
        }
        <span class="stock-pill ${outOfStock ? "out" : ""}">${stockLabel}</span>
      </div>
      <div class="product-body">
        <span class="product-cat-label">${getCategoryLabel(prod.category)}</span>
        <h3 class="product-title" data-open-product="${prod.id}">${getProductName(prod)}</h3>
        <p class="product-variants-meta">
          ${(prod.sizes || []).join(" · ")} | ${(prod.colors || []).join(", ")}
        </p>
        <div class="product-footer">
          <span class="product-price">${formatPriceFromXOF(prod.priceXOF)}</span>
          <button type="button" class="btn btn-dark btn-sm" data-quick-add="${prod.id}" ${outOfStock ? "disabled" : ""}>
            ${state.lang === "fr" ? "+ Panier" : "+ Bag"}
          </button>
        </div>
      </div>
    </article>
  `;
}

function bindProductCardEvents(container) {
  container.querySelectorAll("[data-open-product]").forEach((el) => {
    el.addEventListener("click", () => openProductModal(el.dataset.openProduct));
  });
  container.querySelectorAll("[data-quick-add]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const prod = state.products.find((item) => item.id === btn.dataset.quickAdd);
      if (!prod) return;
      addToCart(prod, prod.sizes?.[0] || "Unique", prod.colors?.[0] || "Standard", 1);
    });
  });
}

function renderShop() {
  const pillsWrap = document.getElementById("shopCategoryPills");
  const allLabel = state.lang === "fr" ? "Tout" : "All";
  pillsWrap.innerHTML = `
    <button type="button" class="pill-btn ${state.selectedCategory === "all" ? "active" : ""}" data-cat-pill="all">${allLabel}</button>
    ${state.settings.categories
      .map(
        (c) => `
        <button type="button" class="pill-btn ${state.selectedCategory === c.id ? "active" : ""}" data-cat-pill="${c.id}">
          ${state.lang === "fr" ? c.fr : c.en}
        </button>
      `
      )
      .join("")}
  `;
  pillsWrap.querySelectorAll("[data-cat-pill]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.selectedCategory = btn.dataset.catPill;
      renderShop();
    });
  });

  const colSelect = document.getElementById("shopCollectionFilter");
  const currentColVal = state.selectedCollection;
  colSelect.innerHTML = `
    <option value="all">${I18N[state.lang].all_collections}</option>
    ${state.collections
      .map((c) => `<option value="${c.id}" ${currentColVal === c.id ? "selected" : ""}>${getCollectionTitle(c)}</option>`)
      .join("")}
  `;

  const filtered = state.products.filter((p) => {
    const matchCat = state.selectedCategory === "all" || p.category === state.selectedCategory;
    const matchCol = state.selectedCollection === "all" || p.collectionId === state.selectedCollection;
    const q = state.searchQuery.trim().toLowerCase();
    const matchSearch =
      !q ||
      getProductName(p).toLowerCase().includes(q) ||
      getCategoryLabel(p.category).toLowerCase().includes(q);
    return matchCat && matchCol && matchSearch;
  });

  const grid = document.getElementById("shopProductsGrid");
  if (!filtered.length) {
    grid.innerHTML = `<div class="empty-media-slot" style="grid-column:1/-1;">${
      state.lang === "fr"
        ? "Aucun article affiché. Ajoutez vos articles dans l'espace administrateur."
        : "No items displayed. Add items in the admin panel."
    }</div>`;
    return;
  }
  grid.innerHTML = filtered.map((p) => buildProductCardHTML(p)).join("");
  bindProductCardEvents(grid);
}

function renderCollections() {
  const container = document.getElementById("collectionsContainer");
  if (!state.collections.length) {
    container.innerHTML = `<div class="empty-media-slot">${
      state.lang === "fr"
        ? "Aucune collection enregistrée. Créez vos collections dans l'espace administrateur."
        : "No collections saved yet. Create collections in the admin panel."
    }</div>`;
    return;
  }

  container.innerHTML = state.collections
    .map((col) => {
      const colProducts = state.products.filter((p) => p.collectionId === col.id);
      return `
        <div class="collection-block">
          <div class="collection-header-bar">
            <div>
              <h2 style="margin:0; font-family:'Cormorant Garamond',serif; font-size:1.9rem;">${getCollectionTitle(col)}</h2>
              <p style="margin:0.25rem 0 0; font-size:0.88rem;">${getCollectionDesc(col)}</p>
            </div>
            <button type="button" class="btn btn-dark btn-sm" data-view-col="${col.id}">
              ${state.lang === "fr" ? "Filtrer en boutique →" : "View in shop →"}
            </button>
          </div>
          <div class="products-grid">
            ${colProducts.length ? colProducts.map((p) => buildProductCardHTML(p)).join("") : `<div class="empty-media-slot" style="grid-column:1/-1;">${state.lang === "fr" ? "Aucune pièce associée à cette collection." : "No pieces linked to this collection yet."}</div>`}
          </div>
        </div>
      `;
    })
    .join("");

  container.querySelectorAll("[data-view-col]").forEach((btn) => {
    btn.addEventListener("click", () => navigateTo("boutique", "all", btn.dataset.viewCol));
  });
  bindProductCardEvents(container);
}

function openProductModal(productId) {
  const prod = state.products.find((p) => p.id === productId);
  if (!prod) return;

  const modal = document.getElementById("productModal");
  const body = document.getElementById("productModalBody");
  const sizes = prod.sizes?.length ? prod.sizes : ["Unique"];
  const colors = prod.colors?.length ? prod.colors : ["Standard"];
  const stockNum = Number(prod.stock) || 0;
  const outOfStock = stockNum <= 0;

  body.innerHTML = `
    <div>
      ${
        prod.imageUrl
          ? `<img src="${prod.imageUrl}" alt="${getProductName(prod)}" class="product-detail-img" />`
          : `<div class="empty-media-slot" style="min-height:280px;">${state.lang === "fr" ? "Aucune photo associée à cet article." : "No photo linked to this item."}</div>`
      }
    </div>
    <div class="form-stack">
      <span class="product-cat-label">${getCategoryLabel(prod.category)}</span>
      <h2 style="margin:0; font-family:'Cormorant Garamond',serif; font-size:1.9rem;">${getProductName(prod)}</h2>
      <div style="font-size:1.25rem; font-weight:700;">${formatPriceFromXOF(prod.priceXOF)}</div>
      <div style="font-size:0.78rem;">
        ${outOfStock
          ? (state.lang === "fr" ? "Stock épuisé" : "Out of stock")
          : (state.lang === "fr" ? `Disponible (${stockNum} en stock)` : `Available (${stockNum} in stock)`)}
      </div>
      <p style="margin:0; font-size:0.88rem;">${getProductDesc(prod)}</p>

      <label>
        <span>${state.lang === "fr" ? "Taille / Option" : "Size / Option"}</span>
        <select id="modalSizeSelect" class="input-field">
          ${sizes.map((s) => `<option value="${s}">${s}</option>`).join("")}
        </select>
      </label>

      <label>
        <span>${state.lang === "fr" ? "Couleur" : "Color"}</span>
        <select id="modalColorSelect" class="input-field">
          ${colors.map((c) => `<option value="${c}">${c}</option>`).join("")}
        </select>
      </label>

      <label>
        <span>${state.lang === "fr" ? "Quantité" : "Quantity"}</span>
        <input type="number" id="modalQtyInput" class="input-field" min="1" max="${Math.max(1, stockNum)}" value="1" />
      </label>

      <button type="button" class="btn btn-gold btn-full" id="modalAddToCartBtn" ${outOfStock ? "disabled" : ""}>
        ${state.lang === "fr" ? "Ajouter au panier" : "Add to bag"}
      </button>
    </div>
  `;

  document.getElementById("modalAddToCartBtn")?.addEventListener("click", () => {
    const size = document.getElementById("modalSizeSelect").value;
    const color = document.getElementById("modalColorSelect").value;
    const qty = Math.max(1, parseInt(document.getElementById("modalQtyInput").value, 10) || 1);
    addToCart(prod, size, color, qty);
    modal.classList.remove("open");
  });

  modal.classList.add("open");
}

function addToCart(prod, size, color, qty) {
  const existing = state.cart.find(
    (item) => item.productId === prod.id && item.size === size && item.color === color
  );
  if (existing) {
    existing.qty += qty;
  } else {
    state.cart.push({
      productId: prod.id,
      nameFr: prod.nameFr,
      nameEn: prod.nameEn,
      priceXOF: Number(prod.priceXOF) || 0,
      imageUrl: prod.imageUrl || "",
      size,
      color,
      qty
    });
  }
  saveLocalState();
  renderCart();
  showToast(state.lang === "fr" ? "Ajouté au panier PERLUXE" : "Added to PERLUXE bag");
}

function getSelectedShippingZone() {
  const selectEl = document.getElementById("custShippingZone");
  const zoneId = selectEl?.value || state.settings.shippingZones[0]?.id;
  return state.settings.shippingZones.find((z) => z.id === zoneId) || state.settings.shippingZones[0];
}

function renderShippingZonesSelect() {
  const selectEl = document.getElementById("custShippingZone");
  if (!selectEl) return;
  const current = selectEl.value;
  selectEl.innerHTML = state.settings.shippingZones
    .map(
      (z) =>
        `<option value="${z.id}">${state.lang === "fr" ? z.labelFr : z.labelEn}</option>`
    )
    .join("");
  if (current) selectEl.value = current;
}

function renderCart() {
  const totalQty = state.cart.reduce((acc, item) => acc + (Number(item.qty) || 0), 0);
  document.getElementById("cartCount").textContent = totalQty;

  const container = document.getElementById("cartItemsContainer");
  if (!state.cart.length) {
    container.innerHTML = `<p style="font-size:0.88rem;">${
      state.lang === "fr" ? "Votre panier est vide pour le moment." : "Your bag is currently empty."
    }</p>`;
  } else {
    container.innerHTML = state.cart
      .map(
        (item, idx) => `
        <div class="cart-item-row">
          ${
            item.imageUrl
              ? `<img src="${item.imageUrl}" alt="${state.lang === "fr" ? item.nameFr : item.nameEn}" class="cart-item-img" />`
              : `<div class="cart-item-img" style="display:grid; place-items:center; font-size:0.65rem;">PERLUXE</div>`
          }
          <div style="flex:1;">
            <div style="font-weight:600; font-size:0.86rem;">${state.lang === "fr" ? item.nameFr : item.nameEn}</div>
            <div style="font-size:0.75rem;">${item.size} · ${item.color}</div>
            <div style="font-size:0.82rem; font-weight:600; margin-top:0.2rem;">
              ${formatPriceFromXOF(item.priceXOF * item.qty)}
            </div>
            <div style="display:flex; gap:0.4rem; align-items:center; margin-top:0.35rem;">
              <button type="button" class="btn btn-outline-dark btn-sm" data-cart-dec="${idx}">-</button>
              <span style="font-size:0.8rem;">${item.qty}</span>
              <button type="button" class="btn btn-outline-dark btn-sm" data-cart-inc="${idx}">+</button>
              <button type="button" class="btn btn-outline-dark btn-sm" data-cart-rm="${idx}">✕</button>
            </div>
          </div>
        </div>
      `
      )
      .join("");

    container.querySelectorAll("[data-cart-dec]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const i = Number(btn.dataset.cartDec);
        if (state.cart[i].qty > 1) state.cart[i].qty -= 1;
        else state.cart.splice(i, 1);
        saveLocalState();
        renderCart();
      });
    });

    container.querySelectorAll("[data-cart-inc]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const i = Number(btn.dataset.cartInc);
        state.cart[i].qty += 1;
        saveLocalState();
        renderCart();
      });
    });

    container.querySelectorAll("[data-cart-rm]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const i = Number(btn.dataset.cartRm);
        state.cart.splice(i, 1);
        saveLocalState();
        renderCart();
      });
    });
  }

  const subtotalXOF = state.cart.reduce(
    (sum, item) => sum + (Number(item.priceXOF) || 0) * (Number(item.qty) || 1),
    0
  );
  const zone = getSelectedShippingZone();
  const shippingXOF = state.cart.length ? Number(zone?.feeXOF) || 0 : 0;
  const totalXOF = subtotalXOF + shippingXOF;

  document.getElementById("cartSubtotalDisplay").textContent = formatPriceFromXOF(subtotalXOF);
  document.getElementById("cartShippingDisplay").textContent = formatPriceFromXOF(shippingXOF);
  document.getElementById("cartGrandTotalDisplay").textContent = formatPriceFromXOF(totalXOF);
  document.getElementById("cartRefXofNote").textContent =
    `Référence : ${totalXOF.toLocaleString("fr-FR")} FCFA`;
}

function generateOrderNumber() {
  const year = new Date().getFullYear();
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `PRL-${year}-${rand}`;
}

function buildWhatsAppOrderUrl(order) {
  const cleanPhone = (state.settings.whatsappNumber || "2290198246259").replace(/\D/g, "");
  const lines = [
    `Bonjour PERLUXE, je souhaite finaliser ma commande *${order.orderNumber}*.`,
    ``,
    `*Client :* ${order.customer.fullName}`,
    `*Téléphone / WhatsApp :* ${order.customer.phone}`,
    `*Destination :* ${order.customer.cityCountry} (${order.shippingZoneLabel})`,
    `*Adresse :* ${order.customer.address}`,
    ``,
    `*Articles :*`,
    ...order.items.map(
      (it) => `- ${it.nameFr} (${it.size}, ${it.color}) x${it.qty} : ${(it.priceXOF * it.qty).toLocaleString("fr-FR")} FCFA`
    ),
    ``,
    `*Total de référence :* ${order.baseTotalXOF.toLocaleString("fr-FR")} FCFA`
  ];
  if (order.displayedCurrency !== "XOF") {
    lines.push(`*Montant affiché (${order.displayedCurrency}) :* ${order.displayedTotalFormatted}`);
  }
  if (order.customer.note) {
    lines.push(`*Note :* ${order.customer.note}`);
  }
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(lines.join("\n"))}`;
}

async function handleOrderSubmit(e) {
  e.preventDefault();
  if (!state.cart.length) {
    showToast(state.lang === "fr" ? "Votre panier est vide." : "Your bag is empty.");
    return;
  }

  const zone = getSelectedShippingZone();
  const subtotalXOF = state.cart.reduce((s, i) => s + i.priceXOF * i.qty, 0);
  const shippingXOF = Number(zone?.feeXOF) || 0;
  const baseTotalXOF = subtotalXOF + shippingXOF;
  const orderNumber = generateOrderNumber();

  const orderRecord = {
    orderNumber,
    status: "en_attente_whatsapp",
    createdAt: new Date().toISOString(),
    baseCurrency: "XOF",
    baseSubtotalXOF: subtotalXOF,
    baseShippingXOF: shippingXOF,
    baseTotalXOF,
    displayedCurrency: state.currency,
    displayedTotalFormatted: formatPriceFromXOF(baseTotalXOF, state.currency),
    shippingZoneId: zone?.id || "international",
    shippingZoneLabel: zone?.labelFr || "",
    customer: {
      fullName: document.getElementById("custFullName").value.trim(),
      phone: document.getElementById("custPhone").value.trim(),
      email: document.getElementById("custEmail").value.trim(),
      cityCountry: document.getElementById("custCityCountry").value.trim(),
      address: document.getElementById("custAddress").value.trim(),
      note: document.getElementById("custOrderNote").value.trim()
    },
    items: state.cart.map((i) => ({ ...i }))
  };

  state.orders.unshift(orderRecord);
  state.cart = [];
  saveLocalState();
  renderCart();

  if (isFirebaseConfigured && db) {
    try {
      const { collection, addDoc } = fbModules;
      await addDoc(collection(db, "orders"), orderRecord);
    } catch (err) {
      console.warn("Enregistrement commande Firestore:", err.message);
    }
  }

  const waUrl = buildWhatsAppOrderUrl(orderRecord);
  const confBox = document.getElementById("orderConfirmationBox");
  confBox.style.display = "block";
  confBox.innerHTML = `
    <p style="margin:0 0 0.4rem;"><strong>${state.lang === "fr" ? "Numéro de commande unique :" : "Unique order number:"}</strong> <code>${orderNumber}</code></p>
    <p style="margin:0 0 0.7rem;">
      ${state.lang === "fr"
        ? "Votre commande est enregistrée. Finalisez maintenant les détails sur WhatsApp :"
        : "Your order is saved. Finalize details on WhatsApp:"}
    </p>
    <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-gold btn-full">
      ${state.lang === "fr" ? "Continuer sur WhatsApp →" : "Continue on WhatsApp →"}
    </a>
  `;

  window.open(waUrl, "_blank", "noopener,noreferrer");
}

function handleTrackOrder(e) {
  e.preventDefault();
  const code = document.getElementById("trackOrderInput").value.trim().toUpperCase();
  const box = document.getElementById("trackOrderResult");
  const found = state.orders.find((o) => (o.orderNumber || "").toUpperCase() === code);

  if (!found) {
    box.innerHTML = `<span>${
      state.lang === "fr"
        ? `Aucune commande trouvée avec le numéro ${code}.`
        : `No order found with number ${code}.`
    }</span>`;
    return;
  }

  const st = ORDER_STATUS_LABELS[found.status] || { fr: found.status, en: found.status };
  box.innerHTML = `
    <div><strong>N° :</strong> ${found.orderNumber}</div>
    <div><strong>${state.lang === "fr" ? "Statut :" : "Status:"}</strong> <strong>${state.lang === "fr" ? st.fr : st.en}</strong></div>
    <div><strong>${state.lang === "fr" ? "Client :" : "Customer:"}</strong> ${found.customer?.fullName || ""}</div>
    <div><strong>${state.lang === "fr" ? "Montant (référence FCFA) :" : "Amount (FCFA ref):"}</strong> ${Number(found.baseTotalXOF).toLocaleString("fr-FR")} FCFA</div>
  `;
}

function handleCustomRequest(e) {
  e.preventDefault();
  const name = document.getElementById("customName").value.trim();
  const phone = document.getElementById("customPhone").value.trim();
  const cat = document.getElementById("customCategory").value;
  const colors = document.getElementById("customColors").value.trim();
  const size = document.getElementById("customSize").value.trim();
  const occasion = document.getElementById("customOccasion").value.trim();
  const notes = document.getElementById("customNotes").value.trim();

  const cleanPhone = (state.settings.whatsappNumber || "2290198246259").replace(/\D/g, "");
  const text = [
    `Bonjour PERLUXE, demande de création personnalisée :`,
    `- Nom : ${name} (${phone})`,
    `- Catégorie : ${getCategoryLabel(cat)}`,
    `- Couleurs : ${colors}`,
    size ? `- Taille : ${size}` : null,
    occasion ? `- Occasion : ${occasion}` : null,
    notes ? `- Notes : ${notes}` : null
  ]
    .filter(Boolean)
    .join("\n");

  e.target.reset();
  showToast("Demande préparée pour WhatsApp");
  window.open(`https://wa.me/${cleanPhone}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
}

function handleContactForm(e) {
  e.preventDefault();
  e.target.reset();
  showToast(
    state.lang === "fr"
      ? "Message envoyé à l'équipe PERLUXE."
      : "Message sent to the PERLUXE team."
  );
}

function canAccessAdmin() {
  return Boolean(state.adminUser || state.localAdminActive);
}

function renderAdminUI() {
  const loggedIn = canAccessAdmin();
  document.getElementById("adminLoginView").style.display = loggedIn ? "none" : "block";
  document.getElementById("adminDashboardView").style.display = loggedIn ? "block" : "none";
  document.getElementById("adminLogoutBtn").style.display = loggedIn ? "inline-flex" : "none";
  document.getElementById("localDemoAdminBox").style.display = isFirebaseConfigured ? "none" : "block";
  document.getElementById("adminModeBadge").textContent = state.adminUser
    ? `Firebase Admin (${state.adminUser.email})`
    : state.localAdminActive
      ? "Aperçu admin local"
      : isFirebaseConfigured
        ? "Firebase prêt"
        : "Mode local";

  if (!loggedIn) return;

  renderAdminStats();
  renderAdminOrders();
  renderAdminProducts();
  renderAdminCollectionsAndSettings();
}

function renderAdminStats() {
  const validOrders = state.orders.filter((o) => o.status !== "annulee");
  const totalRevenueXOF = validOrders.reduce((s, o) => s + (Number(o.baseTotalXOF) || 0), 0);
  const totalStock = state.products.reduce((s, p) => s + (Number(p.stock) || 0), 0);

  document.getElementById("adminKpiGrid").innerHTML = `
    <div class="kpi-card">
      <div class="kpi-label">Chiffre d'affaires (Réf. FCFA)</div>
      <div class="kpi-value">${totalRevenueXOF.toLocaleString("fr-FR")} FCFA</div>
    </div>
    <div class="kpi-card">
      <div class="kpi-label">Commandes enregistrées</div>
      <div class="kpi-value">${state.orders.length}</div>
    </div>
    <div class="kpi-card">
      <div class="kpi-label">Créations au catalogue</div>
      <div class="kpi-value">${state.products.length}</div>
    </div>
    <div class="kpi-card">
      <div class="kpi-label">Unités en stock</div>
      <div class="kpi-value">${totalStock}</div>
    </div>
  `;

  const catTotals = {};
  state.settings.categories.forEach((c) => {
    catTotals[c.id] = 0;
  });
  validOrders.forEach((ord) => {
    (ord.items || []).forEach((item) => {
      const prod = state.products.find((p) => p.id === item.productId);
      const catId = prod?.category || "bracelets";
      catTotals[catId] = (catTotals[catId] || 0) + (Number(item.priceXOF) || 0) * (Number(item.qty) || 1);
    });
  });

  const maxVal = Math.max(1, ...Object.values(catTotals));
  document.getElementById("adminCategoryStatsList").innerHTML = state.settings.categories
    .map((c) => {
      const val = catTotals[c.id] || 0;
      const pct = Math.round((val / maxVal) * 100);
      return `
        <div style="margin-bottom:0.7rem;">
          <div style="display:flex; justify-content:space-between; font-size:0.82rem;">
            <span>${c.fr}</span>
            <strong>${val.toLocaleString("fr-FR")} FCFA</strong>
          </div>
          <div style="height:7px; background:rgba(197,155,39,0.2); border-radius:999px; overflow:hidden; margin-top:0.25rem;">
            <div style="width:${pct}%; height:100%; background:var(--gold);"></div>
          </div>
        </div>
      `;
    })
    .join("");
}

function renderAdminOrders() {
  const filter = document.getElementById("adminOrderStatusFilter")?.value || "all";
  const rows = state.orders.filter((o) => filter === "all" || o.status === filter);
  const tbody = document.getElementById("adminOrdersTableBody");

  if (!rows.length) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align:center; padding:1.2rem;">Aucune commande pour ce filtre.</td></tr>`;
    return;
  }

  tbody.innerHTML = rows
    .map(
      (o) => `
      <tr>
        <td><strong>${o.orderNumber}</strong><br><span style="font-size:0.72rem;">${(o.createdAt || "").slice(0, 10)}</span></td>
        <td>
          <strong>${o.customer?.fullName || ""}</strong><br>
          <span>${o.customer?.phone || ""}</span><br>
          <span style="font-size:0.72rem;">${o.customer?.email || ""}</span>
        </td>
        <td>${o.customer?.cityCountry || ""}<br><span style="font-size:0.72rem;">${o.customer?.address || ""}</span></td>
        <td>${(o.items || []).map((i) => `${i.nameFr} (${i.size}/${i.color}) x${i.qty}`).join("<br>")}</td>
        <td><strong>${Number(o.baseTotalXOF || 0).toLocaleString("fr-FR")} FCFA</strong></td>
        <td>
          <select class="input-field" data-order-status-select="${o.orderNumber}" style="min-width:155px;">
            ${Object.entries(ORDER_STATUS_LABELS)
              .map(
                ([val, lbl]) =>
                  `<option value="${val}" ${o.status === val ? "selected" : ""}>${lbl.fr}</option>`
              )
              .join("")}
          </select>
        </td>
        <td>
          <a href="${buildWhatsAppOrderUrl(o)}" target="_blank" rel="noopener noreferrer" class="btn btn-dark btn-sm">WhatsApp</a>
        </td>
      </tr>
    `
    )
    .join("");

  tbody.querySelectorAll("[data-order-status-select]").forEach((sel) => {
    sel.addEventListener("change", async () => {
      const ordNum = sel.dataset.orderStatusSelect;
      const newStatus = sel.value;
      const target = state.orders.find((item) => item.orderNumber === ordNum);
      if (!target) return;
      target.status = newStatus;
      saveLocalState();
      renderAdminStats();
      showToast(`Statut mis à jour : ${ordNum}`);

      if (isFirebaseConfigured && db && target.id) {
        try {
          const { doc, updateDoc } = fbModules;
          await updateDoc(doc(db, "orders", target.id), { status: newStatus });
        } catch (err) {
          console.warn("Update statut Firestore:", err.message);
        }
      }
    });
  });
}

function renderAdminProducts() {
  const catSel = document.getElementById("prodCategory");
  const colSel = document.getElementById("prodCollection");

  catSel.innerHTML = state.settings.categories
    .map((c) => `<option value="${c.id}">${c.fr}</option>`)
    .join("");

  colSel.innerHTML = state.collections.length
    ? state.collections.map((c) => `<option value="${c.id}">${c.titleFr}</option>`).join("")
    : `<option value="">Aucune collection</option>`;

  const listEl = document.getElementById("adminProductsList");
  if (!state.products.length) {
    listEl.innerHTML = `<div class="empty-media-slot">Aucun article enregistré. Utilisez le formulaire ci-contre pour ajouter votre premier article.</div>`;
    return;
  }

  listEl.innerHTML = state.products
    .map((p) => {
      const stockVal = Number(p.stock) || 0;
      const outLabel = stockVal <= 0 ? " · <strong>Stock épuisé</strong>" : "";
      return `
        <div class="compact-row-item">
          <div style="display:flex; gap:0.65rem; align-items:center;">
            ${p.imageUrl ? `<img src="${p.imageUrl}" alt="${p.nameFr}" style="width:46px; height:46px; object-fit:cover; border-radius:4px; border:1px solid var(--border-gold);" />` : ""}
            <div>
              <strong>${p.nameFr}</strong> <span>(${getCategoryLabel(p.category)})</span><br>
              <span>${Number(p.priceXOF).toLocaleString("fr-FR")} FCFA · Stock : <strong>${stockVal}</strong>${outLabel}</span>
            </div>
          </div>
          <div class="btn-row">
            <button type="button" class="btn btn-outline-dark btn-sm" data-edit-prod="${p.id}">Modifier</button>
            <button type="button" class="btn btn-dark btn-sm" data-del-prod="${p.id}">
              ${stockVal <= 0 ? "Supprimer (stock fini)" : "Supprimer"}
            </button>
          </div>
        </div>
      `;
    })
    .join("");

  listEl.querySelectorAll("[data-edit-prod]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const p = state.products.find((item) => item.id === btn.dataset.editProd);
      if (!p) return;
      document.getElementById("productFormHeading").textContent = "Modifier le produit";
      document.getElementById("prodEditId").value = p.id;
      document.getElementById("prodNameFr").value = p.nameFr || "";
      document.getElementById("prodNameEn").value = p.nameEn || "";
      document.getElementById("prodCategory").value = p.category || "bracelets";
      document.getElementById("prodCollection").value = p.collectionId || "";
      document.getElementById("prodPriceXof").value = p.priceXOF || 0;
      document.getElementById("prodStock").value = p.stock ?? 0;
      document.getElementById("prodSizes").value = (p.sizes || []).join(", ");
      document.getElementById("prodColors").value = (p.colors || []).join(", ");
      document.getElementById("prodImageUrl").value = (p.imageUrl || "").startsWith("data:") ? "" : (p.imageUrl || "");
      document.getElementById("prodImageUrl").dataset.existingDataUrl = (p.imageUrl || "").startsWith("data:") ? p.imageUrl : "";
      document.getElementById("prodDescFr").value = p.descFr || "";
      document.getElementById("prodDescEn").value = p.descEn || "";
      document.getElementById("prodBestseller").checked = Boolean(p.bestseller);
    });
  });

  listEl.querySelectorAll("[data-del-prod]").forEach((btn) => {
    btn.addEventListener("click", () => {
      deleteProductById(btn.dataset.delProd, "Article supprimé du catalogue");
    });
  });
}

async function handleAdminProductSubmit(e) {
  e.preventDefault();
  const stockNum = Math.max(0, parseInt(document.getElementById("prodStock").value, 10) || 0);
  const editId = document.getElementById("prodEditId").value.trim();

  // Si le stock est mis à 0 sur un article existant, le supprimer automatiquement
  if (stockNum <= 0 && editId) {
    await deleteProductById(editId, "Stock à 0 : article supprimé automatiquement");
    resetProductForm();
    return;
  }

  const fileInput = document.getElementById("prodImageFile");
  const urlInput = document.getElementById("prodImageUrl");
  let finalImageUrl = urlInput.value.trim();

  if (fileInput && fileInput.files && fileInput.files[0]) {
    finalImageUrl = await readFileAsDataUrl(fileInput.files[0]);
  } else if (!finalImageUrl && urlInput.dataset.existingDataUrl) {
    finalImageUrl = urlInput.dataset.existingDataUrl;
  }

  const id = editId || `prd-${Date.now()}`;
  const productData = {
    id,
    nameFr: document.getElementById("prodNameFr").value.trim(),
    nameEn: document.getElementById("prodNameEn").value.trim(),
    category: document.getElementById("prodCategory").value,
    collectionId: document.getElementById("prodCollection").value,
    priceXOF: Math.max(0, Number(document.getElementById("prodPriceXof").value) || 0),
    stock: stockNum,
    sizes: document
      .getElementById("prodSizes")
      .value.split(",")
      .map((s) => s.trim())
      .filter(Boolean),
    colors: document
      .getElementById("prodColors")
      .value.split(",")
      .map((c) => c.trim())
      .filter(Boolean),
    imageUrl: finalImageUrl,
    descFr: document.getElementById("prodDescFr").value.trim(),
    descEn: document.getElementById("prodDescEn").value.trim(),
    bestseller: document.getElementById("prodBestseller").checked
  };

  const idx = state.products.findIndex((p) => p.id === id);
  if (idx >= 0) state.products[idx] = productData;
  else state.products.unshift(productData);

  saveLocalState();
  renderAll();
  renderAdminProducts();
  resetProductForm();
  showToast("Produit enregistré");

  if (isFirebaseConfigured && db) {
    try {
      await fbModules.setDoc(fbModules.doc(db, "products", id), productData);
    } catch (err) {
      console.warn(err.message);
    }
  }
}

function resetProductForm() {
  document.getElementById("adminProductForm").reset();
  document.getElementById("prodEditId").value = "";
  const urlInput = document.getElementById("prodImageUrl");
  if (urlInput) delete urlInput.dataset.existingDataUrl;
  document.getElementById("productFormHeading").textContent = "Ajouter un produit";
}

function renderAdminCollectionsAndSettings() {
  document.getElementById("setWhatsappInput").value = state.settings.whatsappNumber || "";
  document.getElementById("rateEurInput").value = state.settings.currencyRatesFromXOF.EUR;
  document.getElementById("rateUsdInput").value = state.settings.currencyRatesFromXOF.USD;
  document.getElementById("rateCnyInput").value = state.settings.currencyRatesFromXOF.CNY;

  const colList = document.getElementById("adminCollectionsList");
  if (!state.collections.length) {
    colList.innerHTML = `<div class="empty-media-slot">Aucune collection ajoutée.</div>`;
    return;
  }

  colList.innerHTML = state.collections
    .map(
      (c) => `
      <div class="compact-row-item">
        <div>
          <strong>${c.titleFr}</strong> ${c.featuredHome ? "· <em>Vedette Accueil</em>" : ""}
        </div>
        <button type="button" class="btn btn-outline-dark btn-sm" data-edit-col="${c.id}">Modifier</button>
      </div>
    `
    )
    .join("");

  colList.querySelectorAll("[data-edit-col]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const col = state.collections.find((item) => item.id === btn.dataset.editCol);
      if (!col) return;
      document.getElementById("colEditId").value = col.id;
      document.getElementById("colTitleFr").value = col.titleFr || "";
      document.getElementById("colTitleEn").value = col.titleEn || "";
      document.getElementById("colDescFr").value = col.descFr || "";
      document.getElementById("colDescEn").value = col.descEn || "";
      document.getElementById("colImageUrl").value = col.imageUrl || "";
      document.getElementById("colFeaturedHome").checked = Boolean(col.featuredHome);
    });
  });
}

async function handleCollectionSubmit(e) {
  e.preventDefault();
  const editId = document.getElementById("colEditId").value.trim();
  const id = editId || `col-${Date.now()}`;
  const featuredHome = document.getElementById("colFeaturedHome").checked;

  if (featuredHome) {
    state.collections.forEach((c) => {
      c.featuredHome = false;
    });
  }

  const colData = {
    id,
    titleFr: document.getElementById("colTitleFr").value.trim(),
    titleEn: document.getElementById("colTitleEn").value.trim(),
    descFr: document.getElementById("colDescFr").value.trim(),
    descEn: document.getElementById("colDescEn").value.trim(),
    imageUrl: document.getElementById("colImageUrl").value.trim(),
    featuredHome
  };

  const idx = state.collections.findIndex((c) => c.id === id);
  if (idx >= 0) state.collections[idx] = colData;
  else state.collections.push(colData);

  saveLocalState();
  renderAll();
  renderAdminCollectionsAndSettings();
  e.target.reset();
  document.getElementById("colEditId").value = "";
  showToast("Collection enregistrée");

  if (isFirebaseConfigured && db) {
    try {
      await fbModules.setDoc(fbModules.doc(db, "collections", id), colData);
    } catch (err) {
      console.warn(err.message);
    }
  }
}

async function handleSettingsSubmit(e) {
  e.preventDefault();
  state.settings.whatsappNumber = document.getElementById("setWhatsappInput").value.trim().replace(/\D/g, "");
  state.settings.currencyRatesFromXOF.EUR = Math.max(1, Number(document.getElementById("rateEurInput").value) || 655.957);
  state.settings.currencyRatesFromXOF.USD = Math.max(1, Number(document.getElementById("rateUsdInput").value) || 615);
  state.settings.currencyRatesFromXOF.CNY = Math.max(1, Number(document.getElementById("rateCnyInput").value) || 85);

  saveLocalState();
  updateContactDisplay();
  renderAll();
  showToast("Paramètres & taux enregistrés");

  if (isFirebaseConfigured && db) {
    try {
      await fbModules.setDoc(fbModules.doc(db, "storeSettings", "main"), state.settings, { merge: true });
    } catch (err) {
      console.warn(err.message);
    }
  }
}

function updateContactDisplay() {
  const clean = (state.settings.whatsappNumber || "2290198246259").replace(/\D/g, "");
  const disp = document.getElementById("displayWhatsappNumber");
  if (disp) disp.textContent = `+${clean}`;
  const link = document.getElementById("directWhatsappLink");
  if (link) {
    link.href = `https://wa.me/${clean}?text=${encodeURIComponent("Bonjour PERLUXE, j'aimerais avoir des informations.")}`;
  }
}

function renderAll() {
  applyTranslations();
  renderShippingZonesSelect();
  renderHome();
  renderShop();
  renderCollections();
  renderCart();
  updateContactDisplay();
}

function initEvents() {
  document.querySelectorAll("[data-page]").forEach((el) => {
    el.addEventListener("click", (ev) => {
      if (el.tagName === "A") ev.preventDefault();
      navigateTo(el.dataset.page);
    });
  });

  document.getElementById("burgerBtn").addEventListener("click", () => {
    document.getElementById("mainNav").classList.toggle("open");
  });

  document.getElementById("langSelect").value = state.lang;
  document.getElementById("langSelect").addEventListener("change", (e) => {
    state.lang = e.target.value;
    saveLocalState();
    renderAll();
  });

  document.getElementById("currencySelect").value = state.currency;
  document.getElementById("currencySelect").addEventListener("change", (e) => {
    state.currency = e.target.value;
    saveLocalState();
    renderAll();
  });

  document.getElementById("shopSearchInput").addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    renderShop();
  });

  document.getElementById("shopCollectionFilter").addEventListener("change", (e) => {
    state.selectedCollection = e.target.value;
    renderShop();
  });

  document.getElementById("custShippingZone").addEventListener("change", renderCart);

  const cartDrawer = document.getElementById("cartDrawer");
  document.getElementById("openCartBtn").addEventListener("click", () => cartDrawer.classList.add("open"));
  document.getElementById("closeCartBtn").addEventListener("click", () => cartDrawer.classList.remove("open"));
  cartDrawer.addEventListener("click", (e) => {
    if (e.target === cartDrawer) cartDrawer.classList.remove("open");
  });

  const prodModal = document.getElementById("productModal");
  document.getElementById("closeProductModal").addEventListener("click", () => prodModal.classList.remove("open"));
  prodModal.addEventListener("click", (e) => {
    if (e.target === prodModal) prodModal.classList.remove("open");
  });

  document.getElementById("checkoutForm").addEventListener("submit", handleOrderSubmit);
  document.getElementById("trackOrderForm").addEventListener("submit", handleTrackOrder);
  document.getElementById("customRequestForm").addEventListener("submit", handleCustomRequest);
  document.getElementById("contactForm").addEventListener("submit", handleContactForm);

  const adminModal = document.getElementById("adminModal");
  document.getElementById("openAdminBtn").addEventListener("click", () => {
    renderAdminUI();
    adminModal.classList.add("open");
  });
  document.getElementById("closeAdminModal").addEventListener("click", () => adminModal.classList.remove("open"));
  adminModal.addEventListener("click", (e) => {
    if (e.target === adminModal) adminModal.classList.remove("open");
  });

  document.getElementById("enterLocalDemoAdminBtn").addEventListener("click", () => {
    state.localAdminActive = true;
    saveLocalState();
    renderAdminUI();
  });

  document.getElementById("adminLogoutBtn").addEventListener("click", async () => {
    state.localAdminActive = false;
    saveLocalState();
    if (isFirebaseConfigured && auth && state.adminUser) {
      await fbModules.signOut(auth);
    }
    state.adminUser = null;
    renderAdminUI();
  });

  document.getElementById("adminLoginForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = document.getElementById("adminEmailInput").value.trim();
    const password = document.getElementById("adminPasswordInput").value;

    if (!isFirebaseConfigured || !auth) {
      state.localAdminActive = true;
      saveLocalState();
      renderAdminUI();
      showToast("Connecté en aperçu admin local");
      return;
    }

    try {
      const cred = await fbModules.signInWithEmailAndPassword(auth, email, password);
      const adminDoc = await fbModules.getDoc(fbModules.doc(db, "admins", cred.user.uid));
      if (!adminDoc.exists()) {
        await fbModules.signOut(auth);
        showToast("Compte non autorisé comme administrateur.");
        return;
      }
      state.adminUser = cred.user;
      renderAdminUI();
      await syncFromFirestore();
      showToast("Connexion administrateur réussie");
    } catch (err) {
      showToast(`Erreur connexion : ${err.message}`);
    }
  });

  document.querySelectorAll(".admin-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".admin-tab").forEach((t) => t.classList.remove("active"));
      document.querySelectorAll(".admin-tab-panel").forEach((p) => p.classList.remove("active"));
      tab.classList.add("active");
      document.getElementById(`admintab-${tab.dataset.admintab}`).classList.add("active");
    });
  });

  document.getElementById("adminOrderStatusFilter").addEventListener("change", renderAdminOrders);
  document.getElementById("adminProductForm").addEventListener("submit", handleAdminProductSubmit);
  document.getElementById("resetProductFormBtn").addEventListener("click", resetProductForm);
  document.getElementById("adminCollectionForm").addEventListener("submit", handleCollectionSubmit);
  document.getElementById("adminSettingsForm").addEventListener("submit", handleSettingsSubmit);
}

const customCatSelect = document.getElementById("customCategory");
if (customCatSelect) {
  customCatSelect.innerHTML = state.settings.categories
    .map((c) => `<option value="${c.id}">${c.fr}</option>`)
    .join("");
}

initEvents();
renderAll();
await syncFromFirestore();
