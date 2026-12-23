"use client";

import React, { useMemo, useState } from "react";
import {
  Check,
  ExternalLink,
  Gem,
  MapPin,
  MessageCircle,
  Phone,
  Search,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import {
  FACEBOOK_MARKETPLACE_URL,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  PHONE_DISPLAY,
  PHONE_E164,
  PRODUCTS,
  Product,
  ProductCategory,
  STORE_ADDRESS,
  buildSmsLink,
  buildWhatsAppLink,
  formatGbp,
} from "@/data/catalog";
import { BrandLogo } from "./BrandLogo";
import { CartItem, QuoteDrawer } from "./QuoteDrawer";
import { ProductModal } from "./ProductModal";

const CATEGORIES: ProductCategory[] = [
  "All",
  "Gold Chains & Bracelets",
  "Watches & Bangles",
  "Earrings & Rings",
  "Silver & Gift Sets",
];

export function Storefront() {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc">("featured");

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [bagItems, setBagItems] = useState<CartItem[]>([
    { product: PRODUCTS[1], quantity: 1 },
  ]);

  // Viewing / Valuation Enquiry Form
  const [clientName, setClientName] = useState("");
  const [enquiryType, setEnquiryType] = useState("In-Store Viewing / Reserve");
  const [metalType, setMetalType] = useState("9ct / 18ct Gold");
  const [visitPreference, setVisitPreference] = useState("Visit 139 Linthorpe Road");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((item) => {
      const matchesCat = activeCategory === "All" || item.category === activeCategory;
      const matchesQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.sku.toLowerCase().includes(query) ||
        item.metal.toLowerCase().includes(query) ||
        item.stoneSpec.toLowerCase().includes(query);
      return matchesCat && matchesQuery;
    });

    if (sortBy === "price-asc") {
      return [...list].sort((a, b) => a.priceGbp - b.priceGbp);
    }
    if (sortBy === "price-desc") {
      return [...list].sort((a, b) => b.priceGbp - a.priceGbp);
    }
    return list;
  }, [activeCategory, searchQuery, sortBy]);

  const totalBagCount = bagItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddToBag = (product: Product, quantity = 1) => {
    setBagItems((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id ? { ...i, quantity: i.quantity + quantity } : i
        );
      }
      return [...prev, { product, quantity }];
    });
    setIsDrawerOpen(true);
  };

  const handleUpdateQty = (productId: string, delta: number) => {
    setBagItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: Math.max(0, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemove = (productId: string) => {
    setBagItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const enquiryMessage = [
    "Hi CJ Jewellery Middlesbrough, Enquiry:",
    `- Name: ${clientName || "Customer"}`,
    `- Service: ${enquiryType}`,
    `- Metal / Item: ${metalType}`,
    `- Preference: ${visitPreference}`,
    notes ? `- Notes: ${notes}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  const handleEnquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    window.open(buildWhatsAppLink(enquiryMessage), "_blank", "noopener,noreferrer");
  };

  return (
    <div className="min-h-screen bg-[#faf7f2] pb-20 text-[#2c180e] md:pb-0">
      {/* Sticky Ivory Header */}
      <header className="sticky top-0 z-40 border-b border-[#e5dac9] bg-[#f4ede2]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <a href="#top" aria-label="CJ Jewellery Home">
            <BrandLogo tone="dark" />
          </a>

          <nav className="hidden items-center gap-8 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#3b2114] lg:flex">
            <a href="#catalog" className="transition hover:text-[#b9977b]">
              Inventory
            </a>
            <a href="#services" className="transition hover:text-[#b9977b]">
              We Buy Gold
            </a>
            <a href="#enquire" className="transition hover:text-[#b9977b]">
              Book Viewing
            </a>
            <a href="#contact" className="transition hover:text-[#b9977b]">
              Visit Us
            </a>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={() => setIsDrawerOpen(true)}
              className="relative flex items-center gap-2 rounded-full border border-[#d6bfa9] bg-white px-3 py-1.5 text-xs font-semibold text-[#3b2114] transition hover:border-[#3b2114] sm:px-3.5 sm:py-2"
            >
              <ShoppingBag className="h-4 w-4 text-[#3b2114]" />
              <span className="hidden sm:inline">Enquiry List</span>
              <span className="flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#3b2114] px-1 text-[10px] font-bold text-[#f4ede2]">
                {totalBagCount}
              </span>
            </button>

            <a
              href={`tel:${PHONE_E164}`}
              className="hidden items-center gap-1.5 rounded-full bg-[#3b2114] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#f4ede2] transition hover:bg-[#2a160c] sm:inline-flex"
            >
              <Phone className="h-3.5 w-3.5" />
              {PHONE_DISPLAY}
            </a>
          </div>
        </div>
      </header>

      {/* Full-Bleed Hero Video Section */}
      <section
        id="top"
        className="relative flex min-h-[78vh] items-center justify-center overflow-hidden bg-[#2a160c] sm:min-h-[84vh]"
      >
        <video
          className="absolute inset-0 h-full w-full object-cover"
          src="/videos/cj-hero.mp4"
          autoPlay
          loop
          muted
          playsInline
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#2a160c]/65 via-[#2a160c]/45 to-[#2a160c]/85"
        />

        <div className="relative z-10 mx-auto max-w-3xl px-5 py-16 text-center text-[#faf7f2]">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#d6bfa9] sm:text-xs">
            CJ JEWELLERY &bull; {INSTAGRAM_HANDLE}
          </p>

          <h1 className="mt-4 font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-[#faf7f2] sm:text-5xl lg:text-6xl">
            Gold, Silver, Diamonds &amp; Luxury Watches
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#f4ede2]/90 sm:text-base">
            Middlesbrough&apos;s trusted jewellery experts at 139 Linthorpe Road. Explore our live in-store inventory, check all our merchandise on Facebook Marketplace, or visit us for top prices on unwanted gold.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <a
              href="#catalog"
              className="w-full rounded-sm bg-[#f4ede2] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#2a160c] transition hover:bg-white sm:w-auto"
            >
              Explore Inventory
            </a>
            <a
              href={buildWhatsAppLink("Hi CJ Jewellery Middlesbrough, I'd like to enquire about your stock.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-sm border border-[#f4ede2]/70 bg-[#2a160c]/55 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#faf7f2] backdrop-blur-xs transition hover:bg-[#2a160c]/80 sm:w-auto"
            >
              <MessageCircle className="h-4 w-4" />
              Call / Text {PHONE_DISPLAY}
            </a>
          </div>
        </div>
      </section>

      {/* Subtle Editorial Strip */}
      <section className="border-b border-[#e5dac9] bg-[#f4ede2]">
        <div className="mx-auto grid max-w-7xl grid-cols-3 divide-x divide-[#e5dac9] px-2 py-5 text-center sm:px-6 lg:px-8">
          <div className="px-2">
            <p className="font-serif text-lg font-semibold text-[#3b2114] sm:text-2xl">
              6,955+
            </p>
            <p className="mt-0.5 text-[10px] uppercase tracking-wider text-[#6c5649] sm:text-xs">
              Instagram Followers
            </p>
          </div>
          <div className="px-2">
            <p className="font-serif text-lg font-semibold text-[#3b2114] sm:text-2xl">
              Gold &bull; Silver
            </p>
            <p className="mt-0.5 text-[10px] uppercase tracking-wider text-[#6c5649] sm:text-xs">
              Diamonds &amp; Watches
            </p>
          </div>
          <div className="px-2">
            <p className="font-serif text-lg font-semibold text-[#3b2114] sm:text-2xl">
              TS1 5ED
            </p>
            <p className="mt-0.5 text-[10px] uppercase tracking-wider text-[#6c5649] sm:text-xs">
              139 Linthorpe Road
            </p>
          </div>
        </div>
      </section>

      {/* Catalog Section */}
      <section id="catalog" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#b9977b]">
              Live Showroom Reels &bull; Middlesbrough
            </p>
            <h2 className="mt-1.5 font-serif text-3xl font-semibold text-[#3b2114] sm:text-4xl">
              In-Store Inventory
            </h2>
          </div>

          <div className="flex gap-2.5">
            <div className="relative flex-1 sm:w-60 sm:flex-initial">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6c5649]" />
              <input
                type="text"
                placeholder="Search gold, silver, watch..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-lg border border-[#d6bfa9] bg-white py-2 pl-9 pr-3 text-xs text-[#2c180e] placeholder-[#8c7365] focus:border-[#3b2114] focus:outline-none"
              />
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as "featured" | "price-asc" | "price-desc")}
              aria-label="Sort products"
              className="rounded-lg border border-[#d6bfa9] bg-white px-3 py-2 text-xs text-[#3b2114] focus:border-[#3b2114] focus:outline-none"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low–High</option>
              <option value="price-desc">Price: High–Low</option>
            </select>
          </div>
        </div>

        {/* Horizontal Swipeable Categories on Mobile */}
        <div className="no-scrollbar -mx-4 mt-5 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition ${
                activeCategory === category
                  ? "bg-[#3b2114] text-[#f4ede2]"
                  : "border border-[#d6bfa9] bg-white text-[#6c5649] hover:border-[#3b2114] hover:text-[#3b2114]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-[#e5dac9] bg-white p-10 text-center">
            <p className="font-serif text-xl text-[#3b2114]">No matching items found</p>
            <button
              onClick={() => {
                setActiveCategory("All");
                setSearchQuery("");
              }}
              className="mt-4 rounded-lg border border-[#3b2114] px-4 py-2 text-xs font-semibold text-[#3b2114]"
            >
              Show All Inventory
            </button>
          </div>
        ) : (
          <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <article
                key={product.id}
                className="flex flex-col overflow-hidden rounded-xl border border-[#e5dac9] bg-white shadow-[0_8px_24px_rgba(42,22,12,0.05)] transition hover:border-[#b9977b]"
              >
                <div
                  onClick={() => setSelectedProduct(product)}
                  className="relative aspect-[4/5] cursor-pointer overflow-hidden bg-[#140b06]"
                >
                  <video
                    src={product.video}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="h-full w-full object-cover transition duration-300 hover:scale-[1.03]"
                  />
                  {product.tag && (
                    <span className="absolute left-3 top-3 rounded-sm bg-[#3b2114] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#f4ede2]">
                      {product.tag}
                    </span>
                  )}
                  <span className="absolute bottom-2.5 right-2.5 rounded-sm bg-[#faf7f2]/90 px-2 py-0.5 text-[10px] font-medium text-[#3b2114]">
                    {product.sku}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#b9977b]">
                      {product.category}
                    </p>
                    <h3
                      onClick={() => setSelectedProduct(product)}
                      className="mt-1 cursor-pointer font-serif text-xl font-semibold text-[#3b2114] hover:text-[#6c5649]"
                    >
                      {product.name}
                    </h3>
                    <p className="mt-1 text-xs text-[#6c5649]">
                      {product.metal} &bull; {product.stoneSpec}
                    </p>
                  </div>

                  <div className="mt-4 flex items-baseline justify-between rounded-lg border border-[#e5dac9] bg-[#faf7f2] px-3.5 py-2.5">
                    <div>
                      <span className="block text-[10px] uppercase tracking-wider text-[#6c5649]">
                        Guide Price
                      </span>
                      <span className="font-serif text-xl font-bold text-[#3b2114]">
                        {formatGbp(product.priceGbp)}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="block text-[10px] uppercase tracking-wider text-[#8c7365]">
                        In-Store
                      </span>
                      <span className="text-xs font-medium text-[#3b2114]">
                        TS1 5ED
                      </span>
                    </div>
                  </div>

                  <div className="mt-3.5 grid grid-cols-2 gap-2">
                    <button
                      onClick={() => handleAddToBag(product, 1)}
                      className="flex items-center justify-center gap-1.5 rounded-lg bg-[#3b2114] px-3 py-2.5 text-xs font-semibold text-[#f4ede2] transition hover:bg-[#2a160c]"
                    >
                      <ShoppingBag className="h-3.5 w-3.5" />
                      Add to List
                    </button>
                    <button
                      onClick={() => setSelectedProduct(product)}
                      className="rounded-lg border border-[#d6bfa9] bg-white px-3 py-2.5 text-xs font-semibold text-[#3b2114] transition hover:bg-[#f4ede2]"
                    >
                      Watch &amp; Details
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* We Buy Gold, Facebook Marketplace & Storefront Services */}
      <section id="services" className="border-y border-[#e5dac9] bg-[#f4ede2] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#b9977b]">
                139 Linthorpe Road, Middlesbrough
              </p>
              <h2 className="mt-1.5 font-serif text-3xl font-semibold text-[#3b2114] sm:text-4xl">
                Best Prices Paid for Your Unwanted Gold
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#6c5649]">
                Bring your unwanted gold, silver, diamonds, or luxury watches to our Middlesbrough store for an instant, transparent valuation — or part-exchange towards something new.
              </p>

              <div className="mt-5 rounded-xl border border-[#e5dac9] bg-white p-4">
                <div className="flex items-start gap-2.5">
                  <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#b9977b]" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#3b2114]">
                      Facebook Marketplace Merchandise
                    </p>
                    <p className="mt-1 text-xs text-[#6c5649]">
                      Check all our live merchandise, daily arrivals, and special offers on Facebook Marketplace or Instagram {INSTAGRAM_HANDLE}.
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <a
                        href={FACEBOOK_MARKETPLACE_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#3b2114] px-3.5 py-2 text-[11px] font-semibold text-[#f4ede2] hover:bg-[#2a160c]"
                      >
                        Facebook Marketplace
                        <ExternalLink className="h-3 w-3" />
                      </a>
                      <a
                        href={INSTAGRAM_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#d6bfa9] bg-[#faf7f2] px-3.5 py-2 text-[11px] font-semibold text-[#3b2114] hover:bg-white"
                      >
                        {INSTAGRAM_HANDLE}
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              <div className="overflow-hidden rounded-xl border border-[#e5dac9] bg-[#140b06] shadow-xs">
                <video
                  src="/videos/inventory/item-16.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="h-full min-h-[300px] w-full object-cover"
                />
              </div>

              <div className="flex flex-col justify-between gap-4">
                {[
                  {
                    title: "Gold & Sovereign Buying",
                    points: [
                      "9ct, 14ct, 18ct, 22ct & 24ct gold",
                      "Scrap, broken chains & sovereigns",
                      "Instant cash or bank transfer",
                    ],
                  },
                  {
                    title: "Diamonds & Swiss Watches",
                    points: [
                      "Rolex, Cartier, Omega & more",
                      "Diamond rings & tennis bracelets",
                      "Part-exchange welcome in-store",
                    ],
                  },
                ].map((card) => (
                  <div
                    key={card.title}
                    className="flex flex-1 flex-col justify-between rounded-xl border border-[#e5dac9] bg-white p-5 shadow-xs"
                  >
                    <div>
                      <h3 className="font-serif text-xl font-semibold text-[#3b2114]">
                        {card.title}
                      </h3>
                      <ul className="mt-3 space-y-2 border-t border-[#e5dac9] pt-3">
                        {card.points.map((pt) => (
                          <li key={pt} className="flex items-start gap-2 text-xs text-[#4e2f20]">
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#b9977b]" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Book Viewing / Valuation Enquiry */}
      <section id="enquire" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#b9977b]">
              Direct Middlesbrough Service
            </p>
            <h2 className="mt-1.5 font-serif text-3xl font-semibold text-[#3b2114] sm:text-4xl">
              Call, Text or Visit In-Store
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#6c5649]">
              Looking for a specific chain weight, diamond ring, or watch? Send us a quick message and we&apos;ll reply with live photos, videos, and pricing.
            </p>

            <div className="mt-6 space-y-3 text-sm">
              <div className="rounded-xl border border-[#e5dac9] bg-white p-4">
                <p className="font-semibold text-[#3b2114]">1. Call or Text {PHONE_DISPLAY}</p>
                <p className="mt-1 text-xs text-[#6c5649]">
                  Direct line for stock checks, reservations, and gold buying rates.
                </p>
              </div>
              <div className="rounded-xl border border-[#e5dac9] bg-white p-4">
                <p className="font-semibold text-[#3b2114]">2. Visit 139 Linthorpe Road</p>
                <p className="mt-1 text-xs text-[#6c5649]">
                  Try on chains, rings, bangles, and watches in our Middlesbrough showroom (TS1 5ED).
                </p>
              </div>
              <div className="rounded-xl border border-[#e5dac9] bg-white p-4">
                <p className="font-semibold text-[#3b2114]">3. Part-Exchange Your Gold</p>
                <p className="mt-1 text-xs text-[#6c5649]">
                  Trade in old gold jewellery towards any new piece or timepiece in stock.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-[#e5dac9] bg-white p-5 shadow-xs sm:p-7 lg:col-span-7">
            <div className="flex items-center gap-2">
              <Gem className="h-4 w-4 text-[#b9977b]" />
              <h3 className="font-serif text-2xl font-semibold text-[#3b2114]">
                Send an Enquiry to CJ Jewellery
              </h3>
            </div>

            <form onSubmit={handleEnquirySubmit} className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-[#4e2f20]">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="Your name"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="w-full rounded-lg border border-[#d6bfa9] bg-[#faf7f2] px-3.5 py-2.5 text-sm text-[#2c180e] placeholder-[#8c7365] focus:border-[#3b2114] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-[#4e2f20]">Enquiry Type</label>
                <select
                  value={enquiryType}
                  onChange={(e) => setEnquiryType(e.target.value)}
                  className="w-full rounded-lg border border-[#d6bfa9] bg-[#faf7f2] px-3.5 py-2.5 text-sm text-[#2c180e] focus:border-[#3b2114] focus:outline-none"
                >
                  <option>In-Store Viewing / Reserve</option>
                  <option>Sell / Value My Gold</option>
                  <option>Watch Enquiry / Part-Exchange</option>
                  <option>Bespoke / Gift Recommendation</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-[#4e2f20]">Category / Metal</label>
                <select
                  value={metalType}
                  onChange={(e) => setMetalType(e.target.value)}
                  className="w-full rounded-lg border border-[#d6bfa9] bg-[#faf7f2] px-3.5 py-2.5 text-sm text-[#2c180e] focus:border-[#3b2114] focus:outline-none"
                >
                  <option>9ct / 18ct Gold</option>
                  <option>925 Sterling Silver</option>
                  <option>Diamonds</option>
                  <option>Luxury Watch</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-[#4e2f20]">Preferred Contact</label>
                <select
                  value={visitPreference}
                  onChange={(e) => setVisitPreference(e.target.value)}
                  className="w-full rounded-lg border border-[#d6bfa9] bg-[#faf7f2] px-3.5 py-2.5 text-sm text-[#2c180e] focus:border-[#3b2114] focus:outline-none"
                >
                  <option>Visit 139 Linthorpe Road</option>
                  <option>WhatsApp / Text Reply</option>
                  <option>Phone Call</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-medium text-[#4e2f20]">
                  Details
                </label>
                <textarea
                  rows={3}
                  placeholder="Tell us what you're looking for (e.g. 9ct rope chain length, creole hoops, watch model, or gold to sell)..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full rounded-lg border border-[#d6bfa9] bg-[#faf7f2] px-3.5 py-2.5 text-sm text-[#2c180e] placeholder-[#8c7365] focus:border-[#3b2114] focus:outline-none"
                />
              </div>

              <div className="grid gap-2.5 sm:col-span-2 sm:grid-cols-2">
                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#3b2114] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#f4ede2] transition hover:bg-[#2a160c] sm:text-sm"
                >
                  <MessageCircle className="h-4 w-4" />
                  Send via WhatsApp
                </button>
                <a
                  href={buildSmsLink(enquiryMessage)}
                  className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#3b2114] bg-white px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#3b2114] transition hover:bg-[#f4ede2] sm:text-sm"
                >
                  <Phone className="h-4 w-4" />
                  Text {PHONE_DISPLAY}
                </a>
                {submitted && (
                  <p className="text-center text-xs text-emerald-800 sm:col-span-2">
                    WhatsApp opened. Direct Call/Text line: {PHONE_DISPLAY}
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Deep Espresso Footer */}
      <footer id="contact" className="bg-[#2a160c] py-12 text-[#f4ede2]">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
          <div>
            <BrandLogo tone="light" />
            <p className="mt-3 max-w-xs text-xs leading-relaxed text-[#d6bfa9]">
              Middlesbrough-based Jewellery expert. Gold, Silver, Diamonds &amp; Watches. Best prices paid for unwanted gold.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#d6bfa9]">
              Contact &amp; Social
            </h4>
            <div className="mt-3 space-y-2.5 text-sm text-[#f4ede2]">
              <a href={`tel:${PHONE_E164}`} className="flex items-center gap-2 hover:text-[#d6bfa9]">
                <Phone className="h-4 w-4 text-[#b9977b]" />
                Call / Text: {PHONE_DISPLAY}
              </a>
              <a
                href={buildWhatsAppLink("Hi CJ Jewellery Middlesbrough, I have an enquiry.")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-[#d6bfa9]"
              >
                <MessageCircle className="h-4 w-4 text-[#b9977b]" />
                WhatsApp Direct
              </a>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-[#d6bfa9]"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4 text-[#b9977b]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                {INSTAGRAM_HANDLE}
                <ExternalLink className="h-3 w-3 opacity-60" />
              </a>
            </div>
          </div>

          <div className="text-xs text-[#d6bfa9]">
            <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#d6bfa9]">
              Visit Our Showroom
            </h4>
            <p className="mt-3 flex items-start gap-2 leading-relaxed text-[#f4ede2]">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#b9977b]" />
              <span>{STORE_ADDRESS}</span>
            </p>
            <p className="mt-2 leading-relaxed">
              Check all our merchandise on Facebook Marketplace &amp; Instagram (921+ posts &bull; 6,955+ followers).
            </p>
          </div>
        </div>

        <div className="mx-auto mt-8 max-w-7xl border-t border-[#4e2f20] px-4 pt-5 text-center text-[11px] text-[#b9977b] sm:px-6 lg:px-8">
          &copy; 2026 CJ Jewellery Middlesbrough. {STORE_ADDRESS}.
        </div>
      </footer>

      {/* Mobile Sticky Bottom Action Bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#e5dac9] bg-[#f4ede2]/95 px-3 py-2 backdrop-blur-md md:hidden">
        <div className="grid grid-cols-3 gap-2">
          <a
            href="#catalog"
            className="flex items-center justify-center rounded-lg border border-[#d6bfa9] bg-white py-2.5 text-xs font-semibold text-[#3b2114]"
          >
            Inventory
          </a>
          <button
            onClick={() => setIsDrawerOpen(true)}
            className="flex items-center justify-center gap-1.5 rounded-lg border border-[#3b2114]/30 bg-white py-2.5 text-xs font-semibold text-[#3b2114]"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            List ({totalBagCount})
          </button>
          <a
            href={`tel:${PHONE_E164}`}
            className="flex items-center justify-center gap-1.5 rounded-lg bg-[#3b2114] py-2.5 text-xs font-bold text-[#f4ede2]"
          >
            <Phone className="h-3.5 w-3.5" />
            Call / Text
          </a>
        </div>
      </div>

      <QuoteDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        items={bagItems}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemove}
        onClear={() => setBagItems([])}
      />

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToBag={handleAddToBag}
      />
    </div>
  );
}
