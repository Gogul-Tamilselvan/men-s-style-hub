import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Heart, ShoppingBag } from "lucide-react";

import { ProductGrid } from "@/components/shop/product-card";
import { ShopDialogs } from "@/components/shop/shop-dialogs";
import { ShopProvider, useShop } from "@/components/shop/shop-provider";
import { Button } from "@/components/ui/button";
import { Toaster } from "@/components/ui/sonner";
import { collectionProducts, collections, getCollection } from "@/data/collections";
import { products } from "@/data/products";

export const Route = createFileRoute("/collections/$slug")({
  loader: ({ params }) => {
    const collection = getCollection(params.slug);
    if (!collection) throw notFound();
    return collection;
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.name ?? "Collection"} — Aangan` },
      { name: "description", content: loaderData?.description ?? "Curated menswear collections from Aangan." },
      { property: "og:title", content: `${loaderData?.name ?? "Collection"} — Aangan` },
      { property: "og:description", content: loaderData?.description ?? "Curated menswear collections from Aangan." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CollectionRoute,
  notFoundComponent: CollectionNotFound,
});

function CollectionNotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background px-6 text-center text-foreground">
      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">Collection</p>
      <h1 className="mt-3 font-display text-4xl">We could not find that edit</h1>
      <Button asChild className="mt-8 rounded-none">
        <Link to="/">Back to the storefront <ArrowRight /></Link>
      </Button>
    </main>
  );
}

function CollectionRoute() {
  return (
    <ShopProvider>
      <CollectionPage />
      <ShopDialogs />
      <Toaster />
    </ShopProvider>
  );
}

function CollectionPage() {
  const collection = Route.useLoaderData();
  const { cartCount, wishlist, openPanel, setPreview } = useShop();

  const items = collectionProducts(collection);
  const hero = items[0];
  const featured = items.flatMap((item) => item.id);
  const morePieces = products.filter((product) => !featured.includes(product.id)).slice(0, 4);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="bg-primary px-4 py-2 text-center text-[10px] font-semibold uppercase tracking-[0.16em] text-primary-foreground">
        Complimentary shipping across India · Easy 7-day exchanges
      </div>

      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 md:h-[74px] md:px-8">
          <Button asChild variant="ghost" size="icon" aria-label="Back to storefront">
            <Link to="/"><ArrowLeft /></Link>
          </Button>
          <Link to="/" className="font-display text-2xl font-semibold uppercase tracking-[0.16em] md:text-3xl">Aangan</Link>
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon" aria-label={`Wishlist with ${wishlist.length} items`} onClick={() => openPanel("wishlist")}>
              <Heart className={wishlist.length ? "fill-foreground" : ""} />
            </Button>
            <Button variant="ghost" size="icon" aria-label={`Shopping bag with ${cartCount} items`} className="relative" onClick={() => openPanel("cart")}>
              <ShoppingBag />
              {cartCount > 0 && <span className="absolute right-0 top-0 flex size-4 items-center justify-center rounded-full bg-primary text-[9px] text-primary-foreground">{cartCount}</span>}
            </Button>
          </div>
        </div>
      </header>

      {hero && (
        <section className="relative overflow-hidden bg-primary">
          <div className="mx-auto grid max-w-[1440px] items-end gap-0 md:grid-cols-2">
            <div className="relative z-10 order-2 px-5 py-12 text-primary-foreground md:order-1 md:px-14 md:py-24">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-inverse-muted">The {collection.name} edit</p>
              <h1 className="mt-3 font-display text-4xl font-medium leading-[1.02] sm:text-5xl md:text-7xl">{collection.name}</h1>
              <p className="mt-4 font-display text-xl italic text-inverse-muted md:text-2xl">{collection.tagline}</p>
              <p className="mt-5 max-w-md text-sm leading-6 text-inverse-muted">{collection.description}</p>
              <Button className="mt-8 rounded-none bg-background text-foreground hover:bg-secondary" onClick={() => setPreview(hero)}>
                Preview the lead piece <ArrowRight />
              </Button>
            </div>
            <div className="order-1 aspect-[4/3] md:order-2 md:aspect-auto md:h-full md:min-h-[520px]">
              <img src={hero.image} alt={hero.name} width={800} height={1104} fetchPriority="high" className="h-full w-full object-cover object-top opacity-90" />
            </div>
          </div>
        </section>
      )}

      <section className="border-y border-border bg-secondary px-4 py-14 md:px-8 md:py-20">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-8 text-center md:mb-12">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">Curated looks</p>
            <h2 className="mt-2 font-display text-3xl md:text-4xl">How to wear it</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2 md:gap-6">
            {collection.looks.map((look) => {
              const pieces = look.productIds
                .map((id) => products.find((product) => product.id === id))
                .filter((product): product is NonNullable<typeof product> => Boolean(product));
              const cover = pieces[0];
              if (!cover) return null;
              return (
                <article key={look.title} className="group relative aspect-[4/5] overflow-hidden bg-background sm:aspect-[5/4]">
                  <button type="button" onClick={() => setPreview(cover)} className="block h-full w-full" aria-label={`Preview look: ${look.title}`}>
                    <img src={cover.image} alt={look.title} loading="lazy" width={800} height={1104} className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]" />
                  </button>
                  <div className="pointer-events-none absolute inset-0 bg-tile-shade" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-inverse md:p-7">
                    <div className="min-w-0">
                      <p className="font-display text-2xl md:text-3xl">{look.title}</p>
                      <p className="mt-1 text-xs leading-5 text-inverse-muted">{look.note}</p>
                    </div>
                    <div className="flex shrink-0 gap-1.5">
                      {pieces.slice(0, 3).map((piece) => (
                        <img key={piece.id} src={piece.image} alt={piece.name} className="h-16 w-12 border border-inverse-muted/50 object-cover md:h-20 md:w-14" />
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-4 py-14 md:px-8 md:py-20">
        <div className="mb-7 flex items-end justify-between gap-4 border-b border-border pb-4 md:mb-9">
          <div className="min-w-0">
            <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">{items.length} pieces</p>
            <h2 className="font-display text-2xl font-medium sm:text-3xl md:text-4xl">Shop {collection.name.toLowerCase()}</h2>
          </div>
        </div>
        <ProductGrid items={items} />
      </section>

      <section className="mx-auto max-w-[1440px] px-4 pb-14 md:px-8 md:pb-20">
        <div className="mb-7 flex items-end justify-between gap-4 border-b border-border pb-4 md:mb-9">
          <div className="min-w-0">
            <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">Keep browsing</p>
            <h2 className="font-display text-2xl font-medium sm:text-3xl md:text-4xl">You may also like</h2>
          </div>
          <Button asChild variant="link" className="h-auto shrink-0 p-0 text-xs uppercase tracking-[0.12em]">
            <Link to="/">All pieces <ArrowRight /></Link>
          </Button>
        </div>
        <ProductGrid items={morePieces} />
      </section>

      <section className="border-t border-border bg-secondary px-4 py-12 md:px-8">
        <div className="mx-auto flex max-w-[1200px] flex-wrap justify-center gap-2">
          {collections.map((other) => (
            <Button
              key={other.slug}
              asChild
              variant={other.slug === collection.slug ? "default" : "outline"}
              className="rounded-none"
            >
              <Link to="/collections/$slug" params={{ slug: other.slug }}>{other.name}</Link>
            </Button>
          ))}
        </div>
      </section>

      <footer className="bg-primary px-4 py-10 text-center text-primary-foreground">
        <p className="font-display text-2xl uppercase tracking-[0.14em]">Aangan</p>
        <p className="mt-3 text-[10px] uppercase tracking-[0.12em] text-inverse-muted">© 2026 Aangan · Instagram · Pinterest · Terms</p>
      </footer>
    </main>
  );
}
