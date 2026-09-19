import { Heart, Minus, Package, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { formatINR, products, sizes } from "@/data/products";
import { useShop } from "@/components/shop/shop-provider";

function EmptyState({ icon, title, body }: { icon: React.ReactNode; title: string; body: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="mb-4 text-muted-foreground">{icon}</div>
      <p className="font-display text-xl">{title}</p>
      <p className="mt-2 max-w-xs text-sm text-muted-foreground">{body}</p>
    </div>
  );
}

function ProductPreview() {
  const { preview, setPreview, addToCart, wishlist, toggleWishlist } = useShop();
  const [size, setSize] = useState("M · 40");

  useEffect(() => {
    if (preview) setSize("M · 40");
  }, [preview]);

  const product = preview;

  return (
    <Dialog open={!!product} onOpenChange={(open) => !open && setPreview(null)}>
      <DialogContent className="max-h-[92vh] overflow-y-auto sm:max-w-3xl">
        {product && (
          <div className="grid gap-6 md:grid-cols-2">
            <div className="aspect-[4/5] overflow-hidden bg-secondary">
              <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
            </div>
            <div className="flex flex-col">
              <DialogHeader className="text-left">
                <DialogTitle className="font-display text-3xl font-medium">{product.name}</DialogTitle>
                <DialogDescription>{product.detail}</DialogDescription>
              </DialogHeader>
              <div className="mt-3 flex items-baseline gap-3">
                <span className="text-lg font-semibold">{formatINR(product.price)}</span>
                {product.oldPrice && (
                  <span className="text-sm text-muted-foreground line-through">{formatINR(product.oldPrice)}</span>
                )}
              </div>
              <p className="mt-4 text-sm leading-6 text-muted-foreground">{product.description}</p>
              <p className="mt-6 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">Select size</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {sizes.map((option) => (
                  <Button
                    key={option}
                    type="button"
                    variant={size === option ? "default" : "outline"}
                    onClick={() => setSize(option)}
                    className="h-10 rounded-none text-xs"
                  >
                    {option}
                  </Button>
                ))}
              </div>
              <div className="mt-auto flex gap-2 pt-7">
                <Button className="h-11 flex-1 rounded-none" onClick={() => addToCart(product, size)}>
                  Add to bag
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  className="size-11 rounded-none"
                  aria-label="Save to wishlist"
                  onClick={() => toggleWishlist(product.id)}
                >
                  <Heart className={wishlist.includes(product.id) ? "fill-foreground" : ""} />
                </Button>
              </div>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

function CartSheet() {
  const { panel, closePanel, openPanel, cart, cartTotal, updateQty, removeLine } = useShop();

  return (
    <Sheet open={panel === "cart"} onOpenChange={(open) => !open && closePanel()}>
      <SheetContent className="flex w-full flex-col sm:max-w-md">
        <SheetHeader>
          <SheetTitle className="font-display text-2xl">Your bag</SheetTitle>
          <SheetDescription>Demo bag — nothing is charged.</SheetDescription>
        </SheetHeader>
        {cart.length === 0 ? (
          <EmptyState icon={<ShoppingBag className="size-8" />} title="Your bag is empty" body="Add a few pieces and they will appear here." />
        ) : (
          <>
            <div className="flex-1 space-y-5 overflow-y-auto px-4">
              {cart.map((line) => (
                <div key={`${line.id}-${line.size}`} className="flex gap-4">
                  <img src={line.product.image} alt={line.product.name} className="h-28 w-20 shrink-0 object-cover" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{line.product.name}</p>
                    <p className="mt-1 text-xs text-muted-foreground">Size {line.size}</p>
                    <p className="mt-1 text-sm font-semibold">{formatINR(line.product.price * line.qty)}</p>
                    <div className="mt-3 flex items-center gap-2">
                      <Button variant="outline" size="icon" className="size-8 rounded-none" aria-label="Decrease quantity" onClick={() => updateQty(line.id, line.size, line.qty - 1)}>
                        <Minus className="size-3" />
                      </Button>
                      <span className="w-6 text-center text-sm">{line.qty}</span>
                      <Button variant="outline" size="icon" className="size-8 rounded-none" aria-label="Increase quantity" onClick={() => updateQty(line.id, line.size, line.qty + 1)}>
                        <Plus className="size-3" />
                      </Button>
                      <Button variant="ghost" size="icon" className="ml-auto size-8" aria-label="Remove item" onClick={() => removeLine(line.id, line.size)}>
                        <Trash2 className="size-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="border-t border-border p-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-semibold">{formatINR(cartTotal)}</span>
              </div>
              <p className="mt-1 text-xs text-muted-foreground">Shipping and taxes calculated at checkout.</p>
              <Button className="mt-4 h-11 w-full rounded-none" onClick={() => openPanel("checkout")}>
                Checkout
              </Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}

function WishlistSheet() {
  const { panel, closePanel, wishlist, toggleWishlist, addToCart, setPreview } = useShop();
  const items = products.filter((product) => wishlist.includes(product.id));

  return (
    <Sheet open={panel === "wishlist"} onOpenChange={(open) => !open && closePanel()}>
      <SheetContent className="flex w-full flex-col sm:max-w-md">
        <SheetHeader>
          <SheetTitle className="font-display text-2xl">Wishlist</SheetTitle>
          <SheetDescription>Pieces you have saved for later.</SheetDescription>
        </SheetHeader>
        {items.length === 0 ? (
          <EmptyState icon={<Heart className="size-8" />} title="No saved pieces" body="Tap the heart on any product to save it here." />
        ) : (
          <div className="flex-1 space-y-5 overflow-y-auto px-4 pb-6">
            {items.map((product) => (
              <div key={product.id} className="flex gap-4">
                <button type="button" onClick={() => { closePanel(); setPreview(product); }} className="shrink-0">
                  <img src={product.image} alt={product.name} className="h-28 w-20 object-cover" />
                </button>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{product.name}</p>
                  <p className="mt-1 text-sm font-semibold">{formatINR(product.price)}</p>
                  <div className="mt-3 flex gap-2">
                    <Button size="sm" className="h-9 rounded-none" onClick={() => addToCart(product)}>Add to bag</Button>
                    <Button size="sm" variant="ghost" className="h-9" onClick={() => toggleWishlist(product.id)}>Remove</Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}

function CheckoutDialog() {
  const { panel, closePanel, openPanel, cart, cartTotal, placeOrder, user } = useShop();
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");

  useEffect(() => {
    if (panel === "checkout" && user) setName(user.name);
  }, [panel, user]);

  const shipping = cartTotal > 4999 || cartTotal === 0 ? 0 : 149;

  return (
    <Dialog open={panel === "checkout"} onOpenChange={(open) => !open && closePanel()}>
      <DialogContent className="max-h-[92vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl">Checkout</DialogTitle>
          <DialogDescription>Demo checkout — no payment is taken.</DialogDescription>
        </DialogHeader>
        <form
          className="space-y-4"
          onSubmit={(event) => {
            event.preventDefault();
            if (!cart.length) return;
            placeOrder({ name, address });
            setAddress("");
            openPanel("orders");
          }}
        >
          <div className="space-y-2">
            <Label htmlFor="checkout-name">Full name</Label>
            <Input id="checkout-name" required value={name} onChange={(event) => setName(event.target.value)} placeholder="Arjun Menon" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="checkout-address">Delivery address</Label>
            <Input id="checkout-address" required value={address} onChange={(event) => setAddress(event.target.value)} placeholder="12 Gandhi Road, Chennai 600001" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="checkout-card">Card number</Label>
            <Input id="checkout-card" inputMode="numeric" placeholder="4242 4242 4242 4242" />
          </div>
          <div className="space-y-2 border-t border-border pt-4 text-sm">
            <div className="flex justify-between"><span className="text-muted-foreground">Items ({cart.length})</span><span>{formatINR(cartTotal)}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Shipping</span><span>{shipping ? formatINR(shipping) : "Free"}</span></div>
            <div className="flex justify-between font-semibold"><span>Total</span><span>{formatINR(cartTotal + shipping)}</span></div>
          </div>
          <Button type="submit" disabled={!cart.length} className="h-11 w-full rounded-none">
            Place order
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function OrdersSheet() {
  const { panel, closePanel, orders } = useShop();

  return (
    <Sheet open={panel === "orders"} onOpenChange={(open) => !open && closePanel()}>
      <SheetContent className="flex w-full flex-col sm:max-w-md">
        <SheetHeader>
          <SheetTitle className="font-display text-2xl">Your orders</SheetTitle>
          <SheetDescription>Sample order history for this demo.</SheetDescription>
        </SheetHeader>
        {orders.length === 0 ? (
          <EmptyState icon={<Package className="size-8" />} title="No orders yet" body="Place a demo order and it will show up here." />
        ) : (
          <div className="flex-1 space-y-4 overflow-y-auto px-4 pb-6">
            {orders.map((order) => (
              <div key={order.id} className="border border-border p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-semibold">{order.id}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{order.placedAt} · {order.lines.length} item(s)</p>
                  </div>
                  <span className="bg-secondary px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.1em]">{order.status}</span>
                </div>
                <div className="mt-3 flex gap-2">
                  {order.lines.map((line) => (
                    <img key={`${line.id}-${line.size}`} src={line.product.image} alt={line.product.name} className="h-16 w-12 object-cover" />
                  ))}
                </div>
                <p className="mt-3 text-xs text-muted-foreground">Ships to {order.name || "you"} · {order.address}</p>
                <p className="mt-2 text-sm font-semibold">{formatINR(order.total)}</p>
              </div>
            ))}
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}

function AuthDialog() {
  const { panel, closePanel, signIn } = useShop();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  return (
    <Dialog open={panel === "auth"} onOpenChange={(open) => !open && closePanel()}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl">Welcome to Aangan</DialogTitle>
          <DialogDescription>Demo account — any details work.</DialogDescription>
        </DialogHeader>
        <Tabs defaultValue="login">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="login">Log in</TabsTrigger>
            <TabsTrigger value="signup">Sign up</TabsTrigger>
          </TabsList>
          <TabsContent value="login">
            <form
              className="space-y-4 pt-4"
              onSubmit={(event) => {
                event.preventDefault();
                signIn({ name: email.split("@")[0] || "Guest", email });
                closePanel();
              }}
            >
              <div className="space-y-2">
                <Label htmlFor="login-email">Email</Label>
                <Input id="login-email" type="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="login-password">Password</Label>
                <Input id="login-password" type="password" required placeholder="••••••••" />
              </div>
              <Button type="submit" className="h-11 w-full rounded-none">Log in</Button>
            </form>
          </TabsContent>
          <TabsContent value="signup">
            <form
              className="space-y-4 pt-4"
              onSubmit={(event) => {
                event.preventDefault();
                signIn({ name: name || "Guest", email });
                closePanel();
              }}
            >
              <div className="space-y-2">
                <Label htmlFor="signup-name">Full name</Label>
                <Input id="signup-name" required value={name} onChange={(event) => setName(event.target.value)} placeholder="Arjun Menon" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="signup-email">Email</Label>
                <Input id="signup-email" type="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="signup-password">Password</Label>
                <Input id="signup-password" type="password" required placeholder="••••••••" />
              </div>
              <Button type="submit" className="h-11 w-full rounded-none">Create account</Button>
            </form>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}

export function ShopDialogs() {
  return (
    <>
      <ProductPreview />
      <CartSheet />
      <WishlistSheet />
      <CheckoutDialog />
      <OrdersSheet />
      <AuthDialog />
    </>
  );
}
