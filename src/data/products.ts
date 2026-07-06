export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewsCount: number;
  description: string;
  longDescription: string;
  images: string[];
  colors: { name: string; value: string }[];
  sizes?: string[];
  specifications: { label: string; value: string }[];
  isNew?: boolean;
  isBestSeller?: boolean;
  isFeatured?: boolean;
  isTrending?: boolean;
  isLimitedEdition?: boolean;
  availability: 'in_stock' | 'low_stock' | 'out_of_stock';
  details: string[];
  videoUrl?: string;
}

export const CATEGORIES = [
  "Bags",
  "Sunglasses",
  "Watches",
  "Wallets",
  "Belts",
  "Perfumes",
  "Jewelry",
  "Shoes",
  "Hats & Caps",
  "Lifestyle Accessories"
];

export const PRODUCTS: Product[] = [
  // 1. BAGS
  {
    id: "bag-signature-tote",
    name: "Signature Grain Leather Tote",
    category: "Bags",
    price: 1250,
    originalPrice: 1500,
    rating: 4.9,
    reviewsCount: 142,
    description: "Meticulously crafted from full-grain Italian calfskin, designed for minimalist everyday utility.",
    longDescription: "The Signature Grain Leather Tote blends high-end architectural aesthetics with daily functionality. Featuring raw-edge finishings, double-wrapped handles, and a spacious alcantara-lined interior with zipped compartments. Finished with hand-painted edges and subtle gold foil branding, it embodies quiet luxury.",
    images: [
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?q=80&w=800&auto=format&fit=crop"
    ],
    colors: [
      { name: "Noir", value: "#000000" },
      { name: "Tan", value: "#A0522D" },
      { name: "Albâtre", value: "#EAE6DF" }
    ],
    specifications: [
      { label: "Material", value: "100% Italian Calfskin Leather" },
      { label: "Dimensions", value: "38cm x 30cm x 15cm" },
      { label: "Origin", value: "Handcrafted in Florence, Italy" },
      { label: "Hardware", value: "Solid brass coated in 24k gold" }
    ],
    isFeatured: true,
    isBestSeller: true,
    availability: "in_stock",
    details: [
      "Removable inner zip pouch",
      "Magnetic top clasp closure",
      "Reinforced base with metal protective feet",
      "Dustbag included"
    ]
  },
  {
    id: "bag-minimalist-sling",
    name: "Classic Box Shoulder Bag",
    category: "Bags",
    price: 890,
    rating: 4.7,
    reviewsCount: 68,
    description: "A compact structured shoulder bag in box-calf leather with an adjustable strap.",
    longDescription: "With its structured silhouette and clean horizontal proportions, this box bag references vintage luggage styling in a ultra-modern minimalist framework. The custom push-lock closure in matte gold and micro-suede lining ensure luxury down to the final touch.",
    images: [
      "https://images.unsplash.com/photo-1591561954557-26941169b49e?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=800&auto=format&fit=crop"
    ],
    colors: [
      { name: "Noir", value: "#000000" },
      { name: "Bordeaux", value: "#58111A" }
    ],
    specifications: [
      { label: "Material", value: "Smooth Box-calf Leather" },
      { label: "Dimensions", value: "22cm x 15cm x 7cm" },
      { label: "Origin", value: "Made in France" }
    ],
    isNew: true,
    isTrending: true,
    availability: "low_stock",
    details: [
      "Adjustable leather strap (45cm-55cm drop)",
      "Three interior gusseted compartments",
      "Polished hand-painted leather edges"
    ]
  },

  // 2. SUNGLASSES
  {
    id: "sunglasses-acetate-square",
    name: "Atelier D-Frame Sunglasses",
    category: "Sunglasses",
    price: 340,
    rating: 4.8,
    reviewsCount: 94,
    description: "Chunky polished bio-acetate frame with dark nylon lenses providing 100% UV protection.",
    longDescription: "Inspired by Saint Laurent silhouette and French Riviera high-fashion, these D-Frame sunglasses feature custom beveling, triple-barrel hinges, and gold-filled pins. Made with sustainable bio-degradable acetate and impact-resistant lenses.",
    images: [
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1572635196237-14b3f281503f?q=80&w=800&auto=format&fit=crop"
    ],
    colors: [
      { name: "Black Tortoise", value: "#1A1A1A" },
      { name: "Honey Amber", value: "#C68E4F" }
    ],
    specifications: [
      { label: "Frame Material", value: "Mazzucchelli Bio-Acetate" },
      { label: "Lens", value: "CR-39 Scratch Resistant (Category 3)" },
      { label: "Measurements", value: "52mm - 19mm - 145mm" }
    ],
    isFeatured: true,
    isTrending: true,
    availability: "in_stock",
    details: [
      "100% UVA/UVB protection",
      "Reinforced wire temples",
      "Hard leather case and microfiber cleaning cloth"
    ]
  },
  {
    id: "sunglasses-minimalist-oval",
    name: "Aurelia Wire Oval Sunglasses",
    category: "Sunglasses",
    price: 380,
    rating: 4.6,
    reviewsCount: 31,
    description: "Ultralight titanium frame in a sleek oval shape with 24k gold-plated finish.",
    longDescription: "Understated elegance at its finest. The Aurelia wire oval sunglasses are crafted in Japan from premium aerospace-grade titanium, plated in pure gold, and featuring customized temple tips for maximum comfort. Very light weight with high-contrast gradient lenses.",
    images: [
      "https://images.unsplash.com/photo-1508296695146-257a814070b4?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1511556532299-8f662fc26c06?q=80&w=800&auto=format&fit=crop"
    ],
    colors: [
      { name: "Gold / Olive", value: "#C9A227" },
      { name: "Silver / Charcoal", value: "#C0C0C0" }
    ],
    specifications: [
      { label: "Frame Material", value: "Pure Japanese Titanium" },
      { label: "Plating", value: "24k Gold Electroplated" },
      { label: "Origin", value: "Sabae, Japan" }
    ],
    isNew: true,
    availability: "in_stock",
    details: [
      "Hypoallergenic titanium nose pads",
      "Flexible beta-titanium temples",
      "Handcrafted leather storage envelope"
    ]
  },

  // 3. WATCHES
  {
    id: "watch-atemporal-gold",
    name: "The Atemporal Gold Watch",
    category: "Watches",
    price: 2450,
    originalPrice: 2800,
    rating: 5.0,
    reviewsCount: 52,
    description: "Swiss automatic movement watch with a gold-plated case and genuine alligator strap.",
    longDescription: "A testament to high watchmaking. The Atemporal features a Swiss Sellita SW200-1 automatic caliber, sapphire crystal exhibition case back, and a brushed circular dial with gold leaf indices. A luxury timepiece meant to be passed down.",
    images: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?q=80&w=800&auto=format&fit=crop"
    ],
    colors: [
      { name: "Gold / Emerald Dial", value: "#C9A227" },
      { name: "Gold / Onyx Dial", value: "#000000" }
    ],
    specifications: [
      { label: "Movement", value: "Swiss Sellita SW200-1 Automatic" },
      { label: "Case Diameter", value: "39mm" },
      { label: "Power Reserve", value: "38 hours" },
      { label: "Water Resistance", value: "50m (5 ATM)" }
    ],
    isFeatured: true,
    isLimitedEdition: true,
    availability: "low_stock",
    details: [
      "Double dome anti-reflective sapphire crystal",
      "Custom gold-rotor visible through clear case back",
      "Alligator leather strap with deployant clasp"
    ]
  },
  {
    id: "watch-classic-monolithic",
    name: "Atelier Monolithic Steel Watch",
    category: "Watches",
    price: 1850,
    rating: 4.9,
    reviewsCount: 41,
    description: "Integrated steel watch with textured waffle dial and automatic mechanical movement.",
    longDescription: "The Atelier Monolithic is defined by its architectural lines and integrated bracelet. Crafted from marine-grade 904L stainless steel, it features high polishing and brushed details. A sport-chic classic embodying modern minimalist luxury.",
    images: [
      "https://images.unsplash.com/photo-1612817288484-6f916006741a?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1539874754764-5a96559165b0?q=80&w=800&auto=format&fit=crop"
    ],
    colors: [
      { name: "Stainless Steel", value: "#E5E5E5" }
    ],
    specifications: [
      { label: "Movement", value: "Miyota 9015 Premium Automatic" },
      { label: "Case", value: "904L Stainless Steel" },
      { label: "Case Thickness", value: "9.5mm" }
    ],
    isTrending: true,
    availability: "in_stock",
    details: [
      "Integrated H-link steel bracelet with butterfly clasp",
      "Super-LumiNova filled hands and indexes",
      "Screw-down crown"
    ]
  },

  // 4. WALLETS
  {
    id: "wallet-grained-bifold",
    name: "Saffiano Leather Bifold Wallet",
    category: "Wallets",
    price: 290,
    rating: 4.8,
    reviewsCount: 88,
    description: "Slim bifold wallet constructed in scratch-resistant Saffiano calf leather.",
    longDescription: "Our signature bifold wallet is meticulously engineered to remain slim even when filled. Lined in fine nappa leather, it features six card slots, a bill compartment, and two receipt pockets. Debossed inside with the gold Zaryal_Co logo.",
    images: [
      "https://images.unsplash.com/photo-1627124703853-3a6a17ef08af?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?q=80&w=800&auto=format&fit=crop"
    ],
    colors: [
      { name: "Noir", value: "#000000" },
      { name: "Bordeaux", value: "#58111A" },
      { name: "Navy Blue", value: "#002040" }
    ],
    specifications: [
      { label: "Material", value: "Saffiano Calf Leather" },
      { label: "Dimensions", value: "11cm x 9cm x 1.5cm" },
      { label: "Origin", value: "Handcrafted in Spain" }
    ],
    isBestSeller: true,
    availability: "in_stock",
    details: [
      "RFID blocking shield technology",
      "Hand-lacquered edge coloring",
      "Packaged in custom presentation box"
    ]
  },

  // 5. BELTS
  {
    id: "belt-aurelia-gold",
    name: "Aurelia Monogram Buckle Belt",
    category: "Belts",
    price: 390,
    rating: 4.9,
    reviewsCount: 112,
    description: "Reversible belt in smooth box calfskin with a solid brass Z logo buckle.",
    longDescription: "The Aurelia Belt functions as a piece of sculpture for the waist. Highlighting the solid brass buckle sculpted in our custom monogram, plated in 24k satin gold. The reversible leather strap switches from deep black to rich tan with a simple twist.",
    images: [
      "https://images.unsplash.com/photo-1624222247344-550fb8ecf7c4?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=800&auto=format&fit=crop"
    ],
    colors: [
      { name: "Gold / Black-Tan", value: "#C9A227" }
    ],
    sizes: ["80", "85", "90", "95", "100"],
    specifications: [
      { label: "Strap Width", value: "32mm" },
      { label: "Material", value: "Box Calfskin (Black) & Grained Calf (Tan)" },
      { label: "Buckle", value: "Solid Brass with 24k Gold Electroplating" }
    ],
    isFeatured: true,
    availability: "in_stock",
    details: [
      "Reversible rotation buckle mechanism",
      "Hand-stitched leather edge borders",
      "Five adjustment holes spaced 2.5cm apart"
    ]
  },

  // 6. PERFUMES
  {
    id: "perfume-santal-dor",
    name: "Santal D'Or Eau De Parfum",
    category: "Perfumes",
    price: 240,
    rating: 4.9,
    reviewsCount: 175,
    description: "An opulent woody fragrance combining sandalwood, ambergris, cardamon, and gold accord.",
    longDescription: "Santal D'Or opens with warm cardamom and crisp violet leaf, before expanding into a creamy heart of Mysore sandalwood and Virginia cedar. Underpinned by ambergris and a custom leather accord, it leaves a premium, expensive trail. Housed in a heavy hand-polished crystal bottle with a magnetic gold cap.",
    images: [
      "https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=800&auto=format&fit=crop"
    ],
    colors: [
      { name: "100ml", value: "#D4AF37" }
    ],
    specifications: [
      { label: "Type", value: "Eau de Parfum" },
      { label: "Volume", value: "100 ml / 3.4 fl oz" },
      { label: "Concentration", value: "22% Essential Oils (Extrait Strength)" },
      { label: "Origin", value: "Formulated in Grasse, France" }
    ],
    isFeatured: true,
    isBestSeller: true,
    availability: "in_stock",
    details: [
      "Top Notes: Cardamom, Violet Leaf, Bergamot",
      "Heart Notes: Mysore Sandalwood, Orris Butter, Virginia Cedar",
      "Base Notes: Ambergris, Leather Accord, Cashmere Musks"
    ]
  },
  {
    id: "perfume-noir-oud",
    name: "Noir Oud Extrait de Parfum",
    category: "Perfumes",
    price: 320,
    rating: 5.0,
    reviewsCount: 39,
    description: "A dark, hypnotic, and rich blend of rare Cambodian oud, Turkish rose, and patchouli.",
    longDescription: "The peak of scent luxury. Noir Oud uses aged natural Cambodian oud, absolute Turkish rose, saffron, and sweet vanilla beans. Immensely rich, smoky, and seductive, it is formulated in high concentration. Perfect for editorial evenings.",
    images: [
      "https://images.unsplash.com/photo-1523293182086-7651a899d37f?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=800&auto=format&fit=crop"
    ],
    colors: [
      { name: "50ml", value: "#000000" }
    ],
    specifications: [
      { label: "Type", value: "Extrait de Parfum" },
      { label: "Volume", value: "50 ml / 1.7 fl oz" },
      { label: "Origin", value: "Grasse, France" }
    ],
    isLimitedEdition: true,
    availability: "low_stock",
    details: [
      "Top Notes: saffron, Nutmeg, Cinnamon",
      "Heart Notes: Turkish Rose Absolute, Jasmine Sambac",
      "Base Notes: Aged Cambodian Oud, Indonesian Patchouli, Madagascar Vanilla"
    ]
  },

  // 7. JEWELRY
  {
    id: "jewelry-link-chain",
    name: "Aurelia Bold Link Chain",
    category: "Jewelry",
    price: 680,
    rating: 4.8,
    reviewsCount: 81,
    description: "Hand-assembled interlocking link necklace crafted in sterling silver plated with 18k yellow gold.",
    longDescription: "A statement accessory reflecting Saint Laurent-style rock-chic luxury. Each link is hand-polished and custom molded with an invisible integrated safety clasp. Heavyweight drape with beautiful movement on the collarbone.",
    images: [
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=800&auto=format&fit=crop"
    ],
    colors: [
      { name: "18k Yellow Gold", value: "#C9A227" },
      { name: "Sterling Silver", value: "#C0C0C0" }
    ],
    sizes: ["40cm", "45cm"],
    specifications: [
      { label: "Material", value: ".925 Sterling Silver base" },
      { label: "Plating", value: "5 Microns 18k Yellow Gold (Vermeil)" },
      { label: "Weight", value: "48 grams" }
    ],
    isFeatured: true,
    isTrending: true,
    availability: "in_stock",
    details: [
      "Hidden integrated trigger clasp",
      "Hypoallergenic & nickel-free",
      "Lifetime plating warranty"
    ]
  },
  {
    id: "jewelry-hoop-earrings",
    name: "Minimalist Sculptural Hoops",
    category: "Jewelry",
    price: 320,
    rating: 4.7,
    reviewsCount: 46,
    description: "Thick curved architectural hoops in a high-polish 18k gold vermeil finish.",
    longDescription: "Crafted for day-to-night versatility. These hoop earrings boast a distinctive modern hollow-core structure, meaning they deliver a chunky bold look while remaining light and comfortable enough for all-day wear.",
    images: [
      "https://images.unsplash.com/photo-1630019852942-f89202989a59?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?q=80&w=800&auto=format&fit=crop"
    ],
    colors: [
      { name: "18k Yellow Gold", value: "#C9A227" }
    ],
    specifications: [
      { label: "Diameter", value: "24mm" },
      { label: "Thickness", value: "6mm at widest point" },
      { label: "Material", value: "18k Gold Vermeil on Sterling Silver" }
    ],
    isNew: true,
    availability: "in_stock",
    details: [
      "Hinge post closure for security",
      "Packaged in velvet pouch & luxury drawer box"
    ]
  },

  // 8. SHOES
  {
    id: "shoes-chelsea-boots",
    name: "Atelier Leather Chelsea Boots",
    category: "Shoes",
    price: 690,
    rating: 4.9,
    reviewsCount: 63,
    description: "Sleek, chisel-toe Chelsea boots crafted in full-grain box calf leather with Blake stitching.",
    longDescription: "The ultimate minimalist boots. Made from select European box calfskin that creases beautifully over time. Featuring twin elasticated side panels, custom pull tabs, a tapered shaft that fits cleanly under trousers, and a durable leather sole with rubber grip panels.",
    images: [
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=800&auto=format&fit=crop"
    ],
    colors: [
      { name: "Nero", value: "#000000" },
      { name: "Cognac", value: "#704214" }
    ],
    sizes: ["40", "41", "42", "43", "44", "45"],
    specifications: [
      { label: "Upper Material", value: "100% French Calfskin Leather" },
      { label: "Sole Type", value: "Blake Stitched Italian Leather" },
      { label: "Heel Height", value: "25mm" }
    ],
    isFeatured: true,
    availability: "in_stock",
    details: [
      "Calfskin lining and cushioned leather insole",
      "Premium elastic sides with shape retention",
      "Made by master bootmakers in Portugal"
    ]
  },
  {
    id: "shoes-minimalist-sneaker",
    name: "Classic Monochrome Trainer",
    category: "Shoes",
    price: 450,
    originalPrice: 520,
    rating: 4.8,
    reviewsCount: 119,
    description: "Low-top court sneaker crafted in matte nappa leather with Margom rubber soles.",
    longDescription: "A luxurious translation of the athletic sneaker. Devoid of branding, it utilizes ultra-soft Italian nappa leather, waxed cotton laces, and hand-stitched detailing. The original Margom cup sole provides durability and walking comfort.",
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?q=80&w=800&auto=format&fit=crop"
    ],
    colors: [
      { name: "Blanc", value: "#FFFFFF" },
      { name: "Noir", value: "#000000" }
    ],
    sizes: ["40", "41", "42", "43", "44", "45"],
    specifications: [
      { label: "Material", value: "Nappa Calfskin Leather" },
      { label: "Sole", value: "100% Margom Italian Rubber" },
      { label: "Origin", value: "Handcrafted in Italy" }
    ],
    isBestSeller: true,
    availability: "in_stock",
    details: [
      "Fully lined in breathable calf leather",
      "Removable cushioned memory foam bed",
      "Includes extra laces and shoe horn"
    ]
  },

  // 9. HATS & CAPS
  {
    id: "hats-cashmere-beanie",
    name: "Premium Ribbed Cashmere Beanie",
    category: "Hats & Caps",
    price: 180,
    rating: 4.7,
    reviewsCount: 55,
    description: "An ultra-soft four-ply cashmere beanie knit with wide ribbed structure.",
    longDescription: "Knitted from premium long-fiber Mongolian cashmere, this beanie is incredibly warm yet exceptionally lightweight. Designed with a wide ribbed fold-up cuff that adjusts the depth, providing a soft slouchy fit or a classic fit.",
    images: [
      "https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?q=80&w=800&auto=format&fit=crop"
    ],
    colors: [
      { name: "Melange Grey", value: "#808080" },
      { name: "Oatmeal", value: "#D2B48C" },
      { name: "Noir", value: "#000000" }
    ],
    specifications: [
      { label: "Material", value: "100% Grade-A Mongolian Cashmere" },
      { label: "Knit Type", value: "4-Ply 12-Gauge Rib" },
      { label: "Care", value: "Dry Clean or Hand Wash Cold" }
    ],
    availability: "in_stock",
    details: [
      "Naturally insulating and breathable",
      "Resistant to pilling",
      "Signature minimalist label stitch inside"
    ]
  },

  // 10. LIFESTYLE ACCESSORIES
  {
    id: "lifestyle-candle-santal",
    name: "No. 01 Santal Scented Candle",
    category: "Lifestyle Accessories",
    price: 85,
    rating: 4.9,
    reviewsCount: 154,
    description: "Hand-poured coconut-soy wax candle housed in a textured stone holder.",
    longDescription: "Elevate your ambient interior styling. Our No. 01 Santal candle features rich notes of sandalwood, amber, leather, and smoked cedar. Housed in a hand-carved, heavy travertine vessel which can be repurposed as a vase or organizer after burning. Fitted with a clean-burning crackling wooden wick.",
    images: [
      "https://images.unsplash.com/photo-1609599006353-e629afabfeae?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1585776245991-cf89dd7fc73a?q=80&w=800&auto=format&fit=crop"
    ],
    colors: [
      { name: "Stone Travertine", value: "#EAE6DF" }
    ],
    specifications: [
      { label: "Wax Type", value: "Sustainable Coconut Soy Wax" },
      { label: "Burn Time", value: "Approximately 65 Hours" },
      { label: "Weight", value: "280g / 9.8 oz" }
    ],
    isFeatured: true,
    isBestSeller: true,
    availability: "in_stock",
    details: [
      "Natural premium wooden wick",
      "Phthalate-free and paraben-free fragrance oils",
      "Vessel hand-carved from solid travertine block"
    ]
  },
  {
    id: "lifestyle-tech-sleeve",
    name: "Leather Laptop Sleeve",
    category: "Lifestyle Accessories",
    price: 320,
    rating: 4.8,
    reviewsCount: 29,
    description: "Sleek magnetic envelope laptop sleeve in Saffiano leather with wool felt lining.",
    longDescription: "A beautiful solution for business commutes. This envelope sleeve is built with a reinforced semi-rigid frame to protect against bumps, and uses strong integrated magnets for a clean, secure closure. Lined with premium German merino wool felt to keep your laptop clean.",
    images: [
      "https://images.unsplash.com/photo-1616401784845-180882ba9ba8?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=800&auto=format&fit=crop"
    ],
    colors: [
      { name: "Noir", value: "#000000" },
      { name: "Camel", value: "#C19A6B" }
    ],
    sizes: ["13-inch", "14-inch", "16-inch"],
    specifications: [
      { label: "Material", value: "Grained Saffiano Leather" },
      { label: "Lining", value: "100% Merino Wool Felt" },
      { label: "Closure", value: "Invisible Magnetic Flap" }
    ],
    isNew: true,
    availability: "in_stock",
    details: [
      "Rear external slip pocket for notebooks",
      "Slim profile adds zero bulk",
      "Fits modern MacBook Air & Pro models"
    ]
  }
];
