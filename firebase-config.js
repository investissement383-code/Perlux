export const firebaseConfig = {
  apiKey: "REMPLACER_PAR_VOTRE_API_KEY",
  authDomain: "REMPLACER_PAR_VOTRE_PROJECT_ID.firebaseapp.com",
  projectId: "REMPLACER_PAR_VOTRE_PROJECT_ID",
  storageBucket: "REMPLACER_PAR_VOTRE_PROJECT_ID.appspot.com",
  messagingSenderId: "REMPLACER_PAR_SENDER_ID",
  appId: "REMPLACER_PAR_APP_ID"
};

export const DEFAULT_STORE_SETTINGS = {
  brandName: "PERLUXE",
  whatsappNumber: "2290198246259",
  baseCurrency: "XOF",
  // Facteurs de division depuis le prix de référence en FCFA : montantDevise = prixFCFA / rate
  currencyRatesFromXOF: {
    XOF: 1,
    EUR: 655.957,
    USD: 615,
    CNY: 85
  },
  currencySymbols: {
    XOF: "FCFA",
    EUR: "€",
    USD: "$",
    CNY: "¥"
  },
  categories: [
    { id: "bracelets", icon: "◯", fr: "Bracelets", en: "Bracelets" },
    { id: "perles-de-taille", icon: "❖", fr: "Perles de taille", en: "Waist beads" },
    { id: "accessoires-cheveux", icon: "♛", fr: "Accessoires pour cheveux", en: "Hair accessories" },
    { id: "chaines-telephone", icon: "✦", fr: "Chaînes de téléphone", en: "Phone charms" },
    { id: "coffrets-cadeaux", icon: "🎁", fr: "Coffrets cadeaux", en: "Gift sets" },
    { id: "couronnes", icon: "👑", fr: "Couronnes", en: "Crowns" }
  ],
  shippingZones: [
    {
      id: "benin-cotonou-calavi",
      labelFr: "Bénin — Cotonou & Abomey-Calavi (1 500 FCFA)",
      labelEn: "Benin — Cotonou & Abomey-Calavi (1,500 FCFA)",
      feeXOF: 1500
    },
    {
      id: "benin-autres",
      labelFr: "Bénin — Autres villes (2 500 FCFA)",
      labelEn: "Benin — Other cities (2,500 FCFA)",
      feeXOF: 2500
    },
    {
      id: "afrique-ouest-centre",
      labelFr: "Afrique de l'Ouest & Centrale (12 000 FCFA)",
      labelEn: "West & Central Africa (12,000 FCFA)",
      feeXOF: 12000
    },
    {
      id: "international",
      labelFr: "International — Europe / Amérique / Asie (22 000 FCFA)",
      labelEn: "International — Europe / Americas / Asia (22,000 FCFA)",
      feeXOF: 22000
    }
  ]
};

export const SEED_COLLECTIONS = [
  {
    id: "eclosion",
    titleFr: "Éclosion",
    titleEn: "Bloom",
    descFr: "Une collection qui célèbre la beauté dans sa pureté, avec des perles nacrées et des éclats dorés délicats.",
    descEn: "A collection celebrating beauty in its purity, crafted with luminous pearls and delicate golden accents.",
    imageUrl: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=1000&q=80",
    featuredHome: true
  },
  {
    id: "souveraine",
    titleFr: "Souveraine",
    titleEn: "Sovereign",
    descFr: "Couronnes, parures et pièces cérémonielles pensées pour les mariées, galas et instants d'exception.",
    descEn: "Crowns, sets, and ceremonial pieces designed for brides, galas, and unforgettable moments.",
    imageUrl: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1000&q=80",
    featuredHome: false
  }
];

export const SEED_PRODUCTS = [
  {
    id: "prd-1",
    nameFr: "Bracelet Élégance Royale",
    nameEn: "Royal Elegance Bracelet",
    category: "bracelets",
    collectionId: "eclosion",
    priceXOF: 25000,
    stock: 14,
    sizes: ["16 cm", "18 cm", "20 cm"],
    colors: ["Ivoire", "Champagne", "Or"],
    imageUrl: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=800&q=80",
    descFr: "Bracelet artisanal en perles nacrées sélectionnées avec fermoir doré raffiné.",
    descEn: "Handcrafted pearl bracelet with a refined gold-tone clasp.",
    bestseller: true
  },
  {
    id: "prd-2",
    nameFr: "Perles de Taille Impériales",
    nameEn: "Imperial Waist Beads",
    category: "perles-de-taille",
    collectionId: "eclosion",
    priceXOF: 15000,
    stock: 22,
    sizes: ["75 cm", "90 cm", "110 cm"],
    colors: ["Ivoire & Or", "Noir & Champagne"],
    imageUrl: "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=800&q=80",
    descFr: "Perles de taille montées à la main pour épouser la silhouette avec délicatesse.",
    descEn: "Hand-strung waist beads crafted to accentuate the silhouette gracefully.",
    bestseller: true
  },
  {
    id: "prd-3",
    nameFr: "Couronne Impératrice",
    nameEn: "Empress Crown",
    category: "couronnes",
    collectionId: "souveraine",
    priceXOF: 40000,
    stock: 6,
    sizes: ["Unique"],
    colors: ["Or & Ivoire", "Champagne"],
    imageUrl: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80",
    descFr: "Couronne majestueuse sertie de perles et d'éclats dorés pour cérémonies et mariages.",
    descEn: "Majestic crown adorned with pearls and golden highlights for weddings and galas.",
    bestseller: true
  },
  {
    id: "prd-4",
    nameFr: "Coffret Prestige PERLUXE",
    nameEn: "PERLUXE Prestige Gift Set",
    category: "coffrets-cadeaux",
    collectionId: "souveraine",
    priceXOF: 55000,
    stock: 9,
    sizes: ["Coffret Standard", "Grand Coffret"],
    colors: ["Noir & Or", "Ivoire & Champagne"],
    imageUrl: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=800&q=80",
    descFr: "Coffret cadeau luxueux réunissant créations en perles et écrin signature noir et or.",
    descEn: "Luxury gift box combining pearl creations in a signature black and gold case.",
    bestseller: true
  },
  {
    id: "prd-5",
    nameFr: "Accessoire Cheveux Lumière",
    nameEn: "Lumière Hair Accessory",
    category: "accessoires-cheveux",
    collectionId: "eclosion",
    priceXOF: 18000,
    stock: 12,
    sizes: ["Unique"],
    colors: ["Ivoire", "Or Champagne"],
    imageUrl: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80",
    descFr: "Peigne ou broche perlée idéale pour chignons, tresses et coiffures de soirée.",
    descEn: "Pearl hair piece ideal for buns, braids, and evening hairstyles.",
    bestseller: false
  },
  {
    id: "prd-6",
    nameFr: "Chaîne de Téléphone Céleste",
    nameEn: "Celestial Phone Charm",
    category: "chaines-telephone",
    collectionId: "eclosion",
    priceXOF: 12000,
    stock: 18,
    sizes: ["Dragonne", "Bandoulière"],
    colors: ["Noir & Perles", "Or & Ivoire"],
    imageUrl: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=800&q=80",
    descFr: "Chaîne de téléphone élégante en perles et détails dorés, pratique et chic.",
    descEn: "Chic pearl and gold-accented phone strap designed for everyday elegance.",
    bestseller: false
  }
];
