import { Heart } from "lucide-react";

import { useShop } from "@/components/shop/shop-provider";
import { Button } from "@/components/ui/button";
import { formatINR, type Product } from "@/data/products";

export function ProductCard({ product }: { product: Product }) {
  const { wishlist, toggleWishlist, addToCart, setPreview } = useShop();
  const loved = wishlist.includes(product.id);

  return (
    <article className="group min-w-0">
      <div className="relative aspect-[4/5.5] overflow-hidden bg-secondary">
        <button type="button" onClick={() => setPreview(product)} className="block h-full w-full" aria-label={`Preview ${product.name}`}>
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            width={800}
            height={1104}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
          />
        </button>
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
          onClick={() => toggleWishlist(product.id)}
          className="absolute right-2 top-2 rounded-full bg-background/90 hover:bg-background"
        >
          <Heart className={loved ? "fill-foreground" : ""} />
        </Button>
        <Button
          type="button"
          onClick={() => addToCart(product)}
          className="absolute inset-x-3 bottom-3 h-10 rounded-none bg-primary text-primary-foreground shadow-none transition-all duration-300 md:translate-y-14 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 focus-visible:translate-y-0 focus-visible:opacity-100"
        >
          Add to bag
        </Button>
      </div>
      <div className="pt-3">
        <h3 className="truncate font-medium text-foreground">{product.name}</h3>
        <p className="mt-1 text-xs text-muted-foreground">{product.detail}</p>
        <div className="mt-2 flex items-baseline gap-2 text-sm">
          <span className="font-semibold">{formatINR(product.price)}</span>
          {product.oldPrice && <span className="text-muted-foreground line-through">{formatINR(product.oldPrice)}</span>}
        </div>
      </div>
    </article>
  );
}

export function ProductGrid({ items }: { items: Product[] }) {
  return (
    <div className="grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-4 md:gap-x-5 lg:gap-x-6">
      {items.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
