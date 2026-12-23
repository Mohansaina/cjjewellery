export type ProductCategory =
  | "All"
  | "Gold Chains & Bracelets"
  | "Watches & Bangles"
  | "Earrings & Rings"
  | "Silver & Gift Sets";

export interface Product {
  id: string;
  sku: string;
  name: string;
  category: Exclude<ProductCategory, "All">;
  video: string;
  metal: string;
  stoneSpec: string;
  priceGbp: number;
  tag?: string;
  description: string;
  specs: string[];
}

export const PHONE_DISPLAY = "07459 372782";
export const PHONE_E164 = "+447459372782";
export const WHATSAPP_NUMBER = "447459372782";
export const STORE_ADDRESS = "139 Linthorpe Road, Middlesbrough TS1 5ED";
export const INSTAGRAM_HANDLE = "@cjjewellerymiddlesbrough";
export const INSTAGRAM_URL = "https://www.instagram.com/cjjewellerymiddlesbrough/";
export const FACEBOOK_MARKETPLACE_URL = "https://www.facebook.com/marketplace/";

export const PRODUCTS: Product[] = [
  {
    id: "rolex-datejust-two-tone-suite",
    sku: "CJ-WT-011",
    name: "Two-Tone Rolex Datejust & Gold Bangles",
    category: "Watches & Bangles",
    video: "/videos/inventory/item-11.mp4",
    metal: "18ct Gold & Oystersteel",
    stoneSpec: "Fluted Bezel • Jubilee Bracelet",
    priceGbp: 5450,
    tag: "Featured",
    description:
      "Classic two-tone Rolex Datejust with champagne dial paired alongside our 9ct gold diamond-cut bangles and nugget bracelet.",
    specs: [
      "Authenticated Swiss timepiece",
      "Available in-store at 139 Linthorpe Rd",
      "Part-exchange on gold & watches welcome",
      "Full inspection before purchase",
    ],
  },
  {
    id: "heavy-gold-rope-chains",
    sku: "CJ-CH-004",
    name: "9ct Gold Heavy & Medium Rope Chains",
    category: "Gold Chains & Bracelets",
    video: "/videos/inventory/item-04.mp4",
    metal: "9ct Yellow Gold",
    stoneSpec: "UK Hallmarked Solid Rope",
    priceGbp: 695,
    tag: "In Stock",
    description:
      "Diamond-cut 9ct yellow gold rope chains in multiple widths and lengths, presented in signature CJ Jewellery display boxes.",
    specs: [
      "Full UK hallmark",
      "Secure lobster clasp",
      "Multiple weights & lengths in stock",
      "Reserve via Call or Text 07459 372782",
    ],
  },
  {
    id: "boxed-gold-belcher-chain",
    sku: "CJ-CH-007",
    name: "9ct Gold Classic Belcher Chain",
    category: "Gold Chains & Bracelets",
    video: "/videos/inventory/item-07.mp4",
    metal: "9ct Yellow Gold",
    stoneSpec: "Heavy Round Link",
    priceGbp: 850,
    tag: "Bestseller",
    description:
      "Heavy 9ct yellow gold belcher link necklace, timeless everyday weight with luxury CJ Jewellery presentation box.",
    specs: [
      "Solid 9ct gold links",
      "Hallmarked in the UK",
      "Presentation box included",
      "Part-exchange your old gold",
    ],
  },
  {
    id: "tulip-belcher-bracelets",
    sku: "CJ-BR-015",
    name: "9ct Gold Tulip & Patterned Bracelets",
    category: "Gold Chains & Bracelets",
    video: "/videos/inventory/item-15.mp4",
    metal: "9ct Yellow Gold",
    stoneSpec: "6\" – 7.5\" Lengths",
    priceGbp: 340,
    tag: "New Stock",
    description:
      "Selection of 6 to 7.5 inch 9ct gold tulip, patterned belcher, and Albert-clasp bracelets ready for immediate collection.",
    specs: [
      "Sizes 6\", 6.5\", 7\" & 7.5\"",
      "Solid T-bar & swivel clasps",
      "Great for gifting or daily wear",
      "Check Facebook Marketplace for live stock",
    ],
  },
  {
    id: "creole-gypsy-hoop-tray",
    sku: "CJ-ER-005",
    name: "9ct Gold Creole & Gypsy Hoop Earrings",
    category: "Earrings & Rings",
    video: "/videos/inventory/item-05.mp4",
    metal: "9ct Yellow Gold",
    stoneSpec: "Spiked & Scroll Creole",
    priceGbp: 90,
    tag: "From £90",
    description:
      "Huge tray selection of 9ct gold creole hoops and gypsy earrings in store and on Facebook Marketplace, starting from £90.",
    specs: [
      "9ct hallmarked yellow gold",
      "Hinged snap-post closure",
      "Multiple sizes available in-store",
      "Prices from £90 – £150+",
    ],
  },
  {
    id: "engraved-gold-bangles",
    sku: "CJ-BG-014",
    name: "9ct Gold Diamond-Cut & Patterned Bangles",
    category: "Watches & Bangles",
    video: "/videos/inventory/item-14.mp4",
    metal: "9ct Yellow Gold",
    stoneSpec: "Greek Key & Floral Engraving",
    priceGbp: 420,
    tag: "In Stock",
    description:
      "Stunning 9ct yellow gold hinged and slip-on bangles featuring classic diamond-cut Greek key and floral engravings.",
    specs: [
      "9ct yellow gold",
      "Hinged safety clasp options",
      "Individual or stacked sets",
      "View in-store at 139 Linthorpe Road",
    ],
  },
  {
    id: "iced-rolex-link-bracelets",
    sku: "CJ-BR-006",
    name: "925 Silver Iced Link Tennis Bracelets",
    category: "Silver & Gift Sets",
    video: "/videos/inventory/item-06.mp4",
    metal: "925 Sterling Silver",
    stoneSpec: "Clear, Ice Blue & Pink Stones",
    priceGbp: 85,
    tag: "New Stock",
    description:
      "925 sterling silver president-link iced bracelets set with brilliant clear, aqua blue, and blush pink stones.",
    specs: [
      "925 stamped sterling silver",
      "Hidden fold-over clasp",
      "3 colourways in stock",
      "Luxury CJ Jewellery gift box",
    ],
  },
  {
    id: "silver-diamond-gift-sets",
    sku: "CJ-GS-008",
    name: "925 Silver Pendant & Stud Gift Sets",
    category: "Silver & Gift Sets",
    video: "/videos/inventory/item-08.mp4",
    metal: "925 Sterling Silver",
    stoneSpec: "Solitaire & Halo Pavé",
    priceGbp: 40,
    tag: "£40 – £60",
    description:
      "Matching 925 sterling silver pendant necklace and stud earring gift sets, individually boxed and ready for gifting.",
    specs: [
      "925 sterling silver chain & studs",
      "Sets priced from £40 to £60",
      "Includes CJ Jewellery gift box",
      "Collection or local enquiry",
    ],
  },
  {
    id: "diamond-cluster-studs",
    sku: "CJ-ER-010",
    name: "Diamond Cluster Stud Earrings",
    category: "Earrings & Rings",
    video: "/videos/inventory/item-10.mp4",
    metal: "9ct White Gold / 925 Silver",
    stoneSpec: "Round Brilliant Cluster",
    priceGbp: 145,
    description:
      "Sparkling flower and round cluster stud earrings presented in velvet-lined CJ Jewellery presentation boxes.",
    specs: [
      "Secure butterfly backs",
      "High-sparkle pavé cluster",
      "Gift-ready presentation",
      "Call or text for exact carat weights",
    ],
  },
  {
    id: "belcher-bracelet-drop-earrings",
    sku: "CJ-BR-009",
    name: "Gold Patterned Bracelet & Drop Earring Set",
    category: "Gold Chains & Bracelets",
    video: "/videos/inventory/item-09.mp4",
    metal: "9ct Yellow Gold",
    stoneSpec: "Polished & Textured Links",
    priceGbp: 380,
    description:
      "Coordinated 9ct yellow gold patterned link bracelets and matching drop earrings presented in black velvet CJ boxes.",
    specs: [
      "9ct hallmarked gold",
      "Matching bracelet & earring styles",
      "Boxed individually",
      "Trade-in gold accepted",
    ],
  },
  {
    id: "cross-pendants-silver-sets",
    sku: "CJ-GS-013",
    name: "Cross Pendants, Rings & Stud Showcase",
    category: "Silver & Gift Sets",
    video: "/videos/inventory/item-13.mp4",
    metal: "925 Silver & 9ct Gold",
    stoneSpec: "Plain & Stone-Set Designs",
    priceGbp: 35,
    tag: "From £20",
    description:
      "Wide cabinet selection of cross pendants, heart studs, and everyday necklaces in 925 silver and 9ct gold.",
    specs: [
      "Prices starting from £20",
      "Crosses, hearts & classic studs",
      "In-store cabinet display",
      "Message us for today's availability",
    ],
  },
  {
    id: "signature-gold-chains-rings",
    sku: "CJ-CH-003",
    name: "Heavy 9ct Gold Chains & Keeper Rings",
    category: "Earrings & Rings",
    video: "/videos/inventory/item-03.mp4",
    metal: "9ct Yellow Gold",
    stoneSpec: "Curb, Figaro & Keeper Styles",
    priceGbp: 750,
    tag: "In-Store",
    description:
      "Heavyweight 9ct gold chains, traditional keeper rings, and statement pieces from our Middlesbrough showroom.",
    specs: [
      "Heavy UK hallmarked gold",
      "Ring sizing advice in-store",
      "Part-exchange welcome",
      "139 Linthorpe Road, TS1 5ED",
    ],
  },
  {
    id: "diamond-tennis-bracelet-reel",
    sku: "CJ-BR-002",
    name: "Classic Tennis Bracelet Showcase",
    category: "Silver & Gift Sets",
    video: "/videos/inventory/item-02.mp4",
    metal: "925 Silver / White Gold",
    stoneSpec: "4-Prong Brilliant Cut",
    priceGbp: 120,
    description:
      "Sleek 4-prong tennis bracelet with continuous brilliant sparkle, packaged in a CJ Jewellery presentation case.",
    specs: [
      "4-prong basket setting",
      "Double-safety box clasp",
      "7\" & 7.5\" standard lengths",
      "Text 07459 372782 to reserve",
    ],
  },
  {
    id: "baby-gold-tulip-bracelet",
    sku: "CJ-BR-001",
    name: "9ct Gold Baby & Fine Link Bracelets",
    category: "Gold Chains & Bracelets",
    video: "/videos/inventory/item-01.mp4",
    metal: "9ct Yellow Gold",
    stoneSpec: "Fine Tulip & Curb Links",
    priceGbp: 165,
    tag: "Gift Idea",
    description:
      "Delicate 9ct yellow gold baby and fine-link bracelets, ideal for christenings, birthdays, and keepsake gifts.",
    specs: [
      "9ct solid yellow gold",
      "Lightweight & comfortable fit",
      "Gift box included",
      "In stock at Middlesbrough shop",
    ],
  },
];

export function formatGbp(amount: number): string {
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function buildSmsLink(message: string): string {
  return `sms:${PHONE_E164}?body=${encodeURIComponent(message)}`;
}
