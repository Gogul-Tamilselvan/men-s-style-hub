import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  ChevronDown,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  Sparkles,
  UserRound,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";

import heroImage from "@/assets/menswear-hero.jpg";
import blackSherwani from "@/assets/product-black-sherwani.jpg";
import blueKurta from "@/assets/product-blue-kurta.jpg";
import charcoalCoord from "@/assets/product-charcoal-coord.jpg";
import creamVeshti from "@/assets/product-cream-veshti.jpg";
import greenKurta from "@/assets/product-green-kurta.jpg";
import ivoryKurta from "@/assets/product-ivory-kurta.jpg";
import linenSummer from "@/assets/product-linen-summer.jpg";
import mustardKurta from "@/assets/product-mustard-kurta.jpg";
import navyBandhgala from "@/assets/product-navy-bandhgala.jpg";
import navyTrack from "@/assets/product-navy-track.jpg";
import oliveOvershirt from "@/assets/product-olive-overshirt.jpg";
import roseKurta from "@/assets/product-rose-kurta.jpg";
import rustJacket from "@/assets/product-rust-jacket.jpg";
import sagePolo from "@/assets/product-sage-polo.jpg";
import tanJacket from "@/assets/product-tan-jacket.jpg";
import woolCoat from "@/assets/product-wool-coat.jpg";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Aangan — Modern Indian Menswear" },
      {
        name: "description",
        content:
          "Discover refined kurtas, Nehru jackets, sherwanis and festive sets for the modern Indian man.",
      },
      { property: "og:title", content: "Aangan — Modern Indian Menswear" },
      {
        property: "og:description",
        content: "Thoughtfully made Indian occasionwear and everyday classics for men.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

type Product = {
  id: number;
  name: string;
  detail: string;
  price: string;
  oldPrice?: string;
  image: string;
  label?: string;
};

const products: Product[] = [
  { id: 1, name: "Safed Resham Kurta", detail: "Embroidered cotton silk", price: "₹4,990", oldPrice: "₹5,990", image: ivoryKurta, label: "Bestseller" },
  { id: 2, name: "Vanraj Kurta Set", detail: "Handwoven silk blend", price: "₹5,490", image: greenKurta, label: "New" },
  { id: 3, name: "Surkh Nehru Set", detail: "Textured cotton blend", price: "₹6,290", image: rustJacket },
  { id: 4, name: "Neel Bandhgala", detail: "Embroidered suiting", price: "₹9,990", oldPrice: "₹12,990", image: navyBandhgala, label: "Limited" },
  { id: 5, name: "Haldi Cotton Kurta", detail: "Airy handloom cotton", price: "₹2,990", image: mustardKurta },
  { id: 6, name: "Gulabi Linen Set", detail: "Washed linen blend", price: "₹4,490", image: roseKurta, label: "New" },
  { id: 7, name: "Siyah Sherwani", detail: "Zari embroidered velvet", price: "₹16,990", image: blackSherwani, label: "Wedding Edit" },
  { id: 8, name: "Aasmaan Kurta", detail: "Textured cotton", price: "₹3,490", image: blueKurta },
  { id: 9, name: "Zaitoon Overshirt", detail: "Street utility cotton", price: "₹3,290", image: oliveOvershirt, label: "New" },
  { id: 10, name: "Raat Co-ord Set", detail: "Boxy shirt & wide trouser", price: "₹4,790", image: charcoalCoord },
  { id: 11, name: "Neel Track Set", detail: "Performance knit", price: "₹3,990", oldPrice: "₹4,990", image: navyTrack, label: "Sport" },
  { id: 12, name: "Pudina Polo Set", detail: "Active polo & shorts", price: "₹2,790", image: sagePolo },
  { id: 13, name: "Kanchi Veshti Set", detail: "Pure silk with gold border", price: "₹5,990", image: creamVeshti, label: "Traditional" },
  { id: 14, name: "Sunehra Trucker Jacket", detail: "Suede finish", price: "₹6,490", image: tanJacket, label: "New" },
  { id: 15, name: "Shawl Wool Overcoat", detail: "Winter melton wool", price: "₹9,490", oldPrice: "₹11,990", image: woolCoat },
  { id: 16, name: "Safed Linen Set", detail: "Summer linen shirt & trouser", price: "₹4,290", image: linenSummer, label: "Summer" },
];

const categories = [
  { name: "Kurtas", image: mustardKurta },
  { name: "Kurta sets", image: greenKurta },
  { name: "Nehru jackets", image: rustJacket },
  { name: "Sherwanis", image: blackSherwani },
  { name: "Veshti", image: creamVeshti },
  { name: "Streetwear", image: oliveOvershirt },
  { name: "Sportswear", image: navyTrack },
  { name: "Jackets", image: tanJacket },
  { name: "Winter wear", image: woolCoat },
  { name: "Summer wear", image: linenSummer },
];

function ProductCard({ product, loved, onLove, onAdd }: { product: Product; loved: boolean; onLove: () => void; onAdd: () => void }) {
  return (
    <article className="group min-w-0">
      <div className="relative aspect-[4/5.5] overflow-hidden bg-secondary">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          width={800}
          height={1104}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
        />
        {product.label && (
          <span className="absolute left-2 top-2 bg-background/95 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-foreground">
            {product.label}
          </span>
        )}
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label={loved ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          onClick={onLove}
          className="absolute right-2 top-2 rounded-full bg-background/90 hover:bg-background"
        >
          <Heart className={loved ? "fill-foreground" : ""} />
        </Button>
        <Button
          type="button"
          onClick={onAdd}
          className="absolute inset-x-3 bottom-3 h-10 translate-y-14 rounded-none bg-primary text-primary-foreground opacity-0 shadow-none transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 focus-visible:translate-y-0 focus-visible:opacity-100"
        >
          Add to bag
        </Button>
      </div>
      <div className="pt-3">
        <h3 className="truncate font-medium text-foreground">{product.name}</h3>
        <p className="mt-1 text-xs text-muted-foreground">{product.detail}</p>
        <div className="mt-2 flex items-baseline gap-2 text-sm">
          <span className="font-semibold">{product.price}</span>
          {product.oldPrice && <span className="text-muted-foreground line-through">{product.oldPrice}</span>}
        </div>
      </div>
    </article>
  );
}

function ProductGrid({ items, loved, onLove, onAdd }: { items: Product[]; loved: Set<number>; onLove: (id: number) => void; onAdd: () => void }) {
  return (
    <div className="grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-4 md:gap-x-5 lg:gap-x-6">
      {items.map((product) => (
        <ProductCard key={product.id} product={product} loved={loved.has(product.id)} onLove={() => onLove(product.id)} onAdd={onAdd} />
      ))}
    </div>
  );
}

function SectionHeader({ eyebrow, title, link = "View all" }: { eyebrow?: string; title: string; link?: string }) {
  return (
    <div className="mb-7 flex items-end justify-between border-b border-border pb-4 md:mb-9">
      <div>
        {eyebrow && <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">{eyebrow}</p>}
        <h2 className="font-display text-3xl font-medium md:text-4xl">{title}</h2>
      </div>
      <Button variant="link" className="h-auto p-0 text-xs uppercase tracking-[0.12em]">{link} <ArrowRight /></Button>
    </div>
  );
}

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [loved, setLoved] = useState<Set<number>>(new Set());
  const [bagCount, setBagCount] = useState(0);
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProducts = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return products;
    return products.filter((item) => `${item.name} ${item.detail}`.toLowerCase().includes(normalized));
  }, [query]);

  const toggleLove = (id: number) => {
    setLoved((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="bg-primary px-4 py-2 text-center text-[10px] font-semibold uppercase tracking-[0.16em] text-primary-foreground">
        Complimentary shipping across India · Easy 7-day exchanges
      </div>

      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 md:h-[74px] md:px-8">
          <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label="Open menu">
            {menuOpen ? <X /> : <Menu />}
          </Button>
          <a href="#top" className="font-display text-2xl font-semibold uppercase tracking-[0.16em] md:text-3xl">Aangan</a>
          <nav className="hidden items-center gap-7 md:flex" aria-label="Main navigation">
            {["New arrivals", "Kurtas", "Festive", "Wedding", "Jackets"].map((item) => (
              <a key={item} href="#collection" className="flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.1em] hover:text-muted-foreground">
                {item}{item === "Kurtas" && <ChevronDown className="size-3" />}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon" aria-label="Search" onClick={() => setSearchOpen(!searchOpen)}><Search /></Button>
            <Button variant="ghost" size="icon" aria-label="Account" className="hidden sm:inline-flex"><UserRound /></Button>
            <Button variant="ghost" size="icon" aria-label={`Wishlist with ${loved.size} items`} className="hidden sm:inline-flex"><Heart className={loved.size ? "fill-foreground" : ""} /></Button>
            <Button variant="ghost" size="icon" aria-label={`Shopping bag with ${bagCount} items`} className="relative">
              <ShoppingBag />
              {bagCount > 0 && <span className="absolute right-0 top-0 flex size-4 items-center justify-center rounded-full bg-primary text-[9px] text-primary-foreground">{bagCount}</span>}
            </Button>
          </div>
        </div>
        {menuOpen && (
          <nav className="border-t border-border bg-background px-5 py-5 md:hidden" aria-label="Mobile navigation">
            {["New arrivals", "Kurtas", "Festive", "Wedding", "Nehru jackets"].map((item) => <a key={item} href="#collection" onClick={() => setMenuOpen(false)} className="block border-b border-border py-3 text-sm uppercase tracking-[0.1em]">{item}</a>)}
          </nav>
        )}
        {searchOpen && (
          <div className="border-t border-border bg-background px-4 py-4">
            <label className="mx-auto flex max-w-2xl items-center border-b border-foreground pb-2">
              <Search className="mr-3 size-4" />
              <span className="sr-only">Search collection</span>
              <input autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search kurtas, jackets, sherwanis…" className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground" />
              <Button variant="ghost" size="icon" onClick={() => { setSearchOpen(false); setQuery(""); }} aria-label="Close search"><X /></Button>
            </label>
          </div>
        )}
      </header>

      <section id="top" className="relative h-[66vh] min-h-[500px] overflow-hidden bg-primary md:aspect-[1920/912] md:h-auto md:min-h-0 md:max-h-[85vh]">
        <img src={heroImage} alt="Three men wearing ivory, maroon and charcoal kurta sets" width={1920} height={912} fetchPriority="high" className="h-full w-full object-cover object-center md:object-[center_30%]" />
        <div className="absolute inset-0 bg-hero-shade" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-[1440px] px-5 pb-10 md:px-10 md:pb-14">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-inverse">The celebration edit · 2026</p>
          <h1 className="max-w-3xl font-display text-5xl font-medium leading-[0.98] text-inverse md:text-7xl lg:text-8xl">Tradition,<br />cut for today.</h1>
          <Button className="mt-7 h-11 rounded-none bg-background px-6 text-foreground shadow-none hover:bg-secondary">Shop the collection <ArrowRight /></Button>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-4 py-12 md:px-8 md:py-16">
        <div className="mb-8 text-center">
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">Find your silhouette</p>
          <h2 className="mt-2 font-display text-3xl md:text-4xl">Made for every gathering</h2>
        </div>
        <div className="scrollbar-hide flex gap-4 overflow-x-auto pb-3 md:justify-between md:gap-6">
          {categories.map((category) => (
            <Button key={category.name} variant="ghost" onClick={() => setActiveCategory(category.name)} className="h-auto min-w-24 flex-col gap-3 rounded-none p-0 hover:bg-transparent">
              <span className={`block size-24 overflow-hidden rounded-full border-2 p-1 transition-colors md:size-32 ${activeCategory === category.name ? "border-foreground" : "border-transparent"}`}>
                <img src={category.image} alt="" loading="lazy" width={800} height={1104} className="h-full w-full rounded-full object-cover object-top" />
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-[0.08em]">{category.name}</span>
            </Button>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-secondary px-4 py-8 md:px-8">
        <div className="mx-auto grid max-w-[1200px] gap-5 text-center md:grid-cols-[1fr_auto_1fr] md:items-center">
          <div><p className="text-xs font-semibold uppercase tracking-[0.2em]">The festive offer</p><p className="mt-1 font-display text-3xl">Up to 30% off</p></div>
          <Sparkles className="mx-auto hidden size-6 md:block" />
          <p className="text-sm text-muted-foreground">Limited-time prices on celebration-ready pieces. Selected styles only.</p>
        </div>
      </section>

      <section id="collection" className="mx-auto max-w-[1440px] px-4 py-14 md:px-8 md:py-20">
        <SectionHeader eyebrow="Fresh from the atelier" title={query ? `Search results (${filteredProducts.length})` : "New arrivals"} />
        {filteredProducts.length ? <ProductGrid items={filteredProducts.slice(0, 4)} loved={loved} onLove={toggleLove} onAdd={() => setBagCount((count) => count + 1)} /> : <p className="py-20 text-center text-muted-foreground">No pieces match your search.</p>}
      </section>

      <section className="relative mx-auto min-h-[420px] max-w-[1440px] overflow-hidden bg-primary md:min-h-[520px]">
        <img src={blackSherwani} alt="Black embroidered sherwani from the wedding collection" loading="lazy" width={800} height={1104} className="absolute inset-0 h-full w-full object-cover object-[65%_24%] opacity-75 md:w-1/2 md:object-top" />
        <div className="absolute inset-0 bg-campaign-shade md:hidden" />
        <div className="relative z-10 ml-auto flex min-h-[420px] w-full flex-col justify-end px-6 py-10 text-inverse md:min-h-[520px] md:w-1/2 md:justify-center md:px-14">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em]">The wedding house</p>
          <h2 className="mt-3 font-display text-5xl font-medium md:text-6xl">For vows,<br />and every ritual.</h2>
          <p className="mt-5 max-w-md text-sm leading-6 text-inverse-muted">Statement sherwanis and bandhgalas, considered down to the final stitch.</p>
          <Button className="mt-7 w-fit rounded-none bg-background text-foreground hover:bg-secondary">Explore occasionwear <ArrowRight /></Button>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-4 py-14 md:px-8 md:py-20">
        <SectionHeader eyebrow="Loved most" title="Bestsellers" />
        <ProductGrid items={products.slice(4, 8)} loved={loved} onLove={toggleLove} onAdd={() => setBagCount((count) => count + 1)} />
      </section>

      <section className="mx-auto max-w-[1440px] px-4 pb-14 md:px-8 md:pb-20">
        <SectionHeader eyebrow="Off-duty" title="Street & sport" />
        <ProductGrid items={products.slice(8, 12)} loved={loved} onLove={toggleLove} onAdd={() => setBagCount((count) => count + 1)} />
      </section>

      <section className="border-y border-border bg-secondary px-4 py-14 md:px-8 md:py-20">
        <div className="mx-auto max-w-[1440px]">
          <SectionHeader eyebrow="Tradition to season" title="Veshti, jackets & seasonal wear" />
          <ProductGrid items={products.slice(12, 16)} loved={loved} onLove={toggleLove} onAdd={() => setBagCount((count) => count + 1)} />
        </div>
      </section>

      <section className="bg-primary py-14 text-primary-foreground md:py-18">
        <div className="mx-auto max-w-[1200px] px-4 text-center md:px-8">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-inverse-muted">The right fit, every time</p>
          <h2 className="mt-3 font-display text-4xl md:text-5xl">Shop your size</h2>
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {["XS · 36", "S · 38", "M · 40", "L · 42", "XL · 44", "XXL · 46"].map((size) => (
              <Button key={size} variant="outline" className="h-12 min-w-24 rounded-none border-inverse-muted bg-transparent text-primary-foreground shadow-none hover:bg-background hover:text-foreground">{size}</Button>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-4 py-14 md:px-8 md:py-20">
        <SectionHeader eyebrow="Curated edits" title="Dress for the moment" link="Explore edits" />
        <div className="grid gap-3 md:grid-cols-3">
          {[
            { title: "Mehendi morning", image: greenKurta, pos: "object-top" },
            { title: "An evening wedding", image: navyBandhgala, pos: "object-top" },
            { title: "Easy celebrations", image: mustardKurta, pos: "object-top" },
          ].map((edit) => (
            <a key={edit.title} href="#collection" className="group relative aspect-[4/5] overflow-hidden bg-secondary">
              <img src={edit.image} alt="" loading="lazy" width={800} height={1104} className={`h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03] ${edit.pos}`} />
              <div className="absolute inset-0 bg-tile-shade" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-inverse">
                <p className="font-display text-3xl">{edit.title}</p>
                <span className="mt-2 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em]">Shop the edit <ArrowRight className="size-3" /></span>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-secondary py-10">
        <div className="mx-auto grid max-w-[1200px] gap-8 px-4 text-center sm:grid-cols-3 md:px-8">
          <div><p className="font-display text-xl">Crafted in India</p><p className="mt-2 text-xs text-muted-foreground">Rooted in textile traditions</p></div>
          <div><p className="font-display text-xl">Considered details</p><p className="mt-2 text-xs text-muted-foreground">Fabrics chosen for comfort</p></div>
          <div><p className="font-display text-xl">Personal styling</p><p className="mt-2 text-xs text-muted-foreground">Guidance for every occasion</p></div>
        </div>
      </section>

      <footer className="bg-primary px-4 py-12 text-primary-foreground md:px-8 md:py-16">
        <div className="mx-auto grid max-w-[1440px] gap-10 md:grid-cols-[1.5fr_1fr_1fr_1.5fr]">
          <div><p className="font-display text-3xl uppercase tracking-[0.14em]">Aangan</p><p className="mt-4 max-w-xs text-sm leading-6 text-inverse-muted">Modern Indian menswear, made with respect for cloth, craft and the moments that matter.</p></div>
          <div><p className="text-xs font-semibold uppercase tracking-[0.14em]">Shop</p><div className="mt-4 space-y-3 text-sm text-inverse-muted"><p>Kurtas</p><p>Jackets</p><p>Wedding</p><p>New arrivals</p></div></div>
          <div><p className="text-xs font-semibold uppercase tracking-[0.14em]">Help</p><div className="mt-4 space-y-3 text-sm text-inverse-muted"><p>Size guide</p><p>Shipping</p><p>Exchanges</p><p>Contact</p></div></div>
          <div><p className="text-xs font-semibold uppercase tracking-[0.14em]">The Aangan letter</p><p className="mt-4 text-sm text-inverse-muted">New collections, craft stories and private previews.</p><label className="mt-5 flex border-b border-inverse-muted pb-2"><span className="sr-only">Email address</span><input type="email" placeholder="Email address" className="w-full bg-transparent text-sm outline-none placeholder:text-inverse-muted" /><Button variant="ghost" size="icon" className="text-primary-foreground hover:bg-transparent hover:text-inverse-muted" aria-label="Subscribe"><ArrowRight /></Button></label></div>
        </div>
        <div className="mx-auto mt-12 flex max-w-[1440px] flex-col gap-3 border-t border-inverse-muted/40 pt-5 text-[10px] uppercase tracking-[0.12em] text-inverse-muted sm:flex-row sm:justify-between"><p>© 2026 Aangan</p><p>Instagram · Pinterest · Terms</p></div>
      </footer>
    </main>
  );
}