import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { toast } from "sonner";

import { products, type Product } from "@/data/products";

export type CartLine = { id: number; size: string; qty: number; product: Product };

export type Order = {
  id: string;
  placedAt: string;
  lines: CartLine[];
  total: number;
  name: string;
  address: string;
  status: string;
};

export type User = { name: string; email: string };

type Panel = "cart" | "wishlist" | "checkout" | "orders" | "auth" | null;

type ShopContextValue = {
  cart: CartLine[];
  cartCount: number;
  cartTotal: number;
  wishlist: number[];
  orders: Order[];
  user: User | null;
  panel: Panel;
  preview: Product | null;
  openPanel: (panel: Panel) => void;
  closePanel: () => void;
  setPreview: (product: Product | null) => void;
  addToCart: (product: Product, size?: string, qty?: number) => void;
  updateQty: (id: number, size: string, qty: number) => void;
  removeLine: (id: number, size: string) => void;
  toggleWishlist: (id: number) => void;
  placeOrder: (details: { name: string; address: string }) => Order;
  signIn: (user: User) => void;
  signOut: () => void;
};

const ShopContext = createContext<ShopContextValue | null>(null);

export function useShop() {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error("useShop must be used inside ShopProvider");
  return ctx;
}

export function ShopProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>([]);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [panel, setPanel] = useState<Panel>(null);
  const [preview, setPreview] = useState<Product | null>(null);

  const value = useMemo<ShopContextValue>(() => {
    const cartCount = cart.reduce((sum, line) => sum + line.qty, 0);
    const cartTotal = cart.reduce((sum, line) => sum + line.qty * line.product.price, 0);

    return {
      cart,
      cartCount,
      cartTotal,
      wishlist,
      orders,
      user,
      panel,
      preview,
      openPanel: setPanel,
      closePanel: () => setPanel(null),
      setPreview,
      addToCart: (product, size = "M · 40", qty = 1) => {
        setCart((current) => {
          const existing = current.find((line) => line.id === product.id && line.size === size);
          if (existing) {
            return current.map((line) =>
              line === existing ? { ...line, qty: line.qty + qty } : line,
            );
          }
          return [...current, { id: product.id, size, qty, product }];
        });
        toast.success(`${product.name} added to bag`, { description: `Size ${size}` });
      },
      updateQty: (id, size, qty) =>
        setCart((current) =>
          qty <= 0
            ? current.filter((line) => !(line.id === id && line.size === size))
            : current.map((line) => (line.id === id && line.size === size ? { ...line, qty } : line)),
        ),
      removeLine: (id, size) =>
        setCart((current) => current.filter((line) => !(line.id === id && line.size === size))),
      toggleWishlist: (id) =>
        setWishlist((current) => {
          const has = current.includes(id);
          const name = products.find((item) => item.id === id)?.name ?? "Piece";
          toast(has ? `${name} removed from wishlist` : `${name} saved to wishlist`);
          return has ? current.filter((item) => item !== id) : [...current, id];
        }),
      placeOrder: ({ name, address }) => {
        const order: Order = {
          id: `AAN-${Math.floor(100000 + Math.random() * 899999)}`,
          placedAt: new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }),
          lines: cart,
          total: cartTotal,
          name,
          address,
          status: "Confirmed · Packing",
        };
        setOrders((current) => [order, ...current]);
        setCart([]);
        toast.success("Order placed", { description: `Order ${order.id} is confirmed.` });
        return order;
      },
      signIn: (nextUser) => {
        setUser(nextUser);
        toast.success(`Welcome, ${nextUser.name.split(" ")[0]}`);
      },
      signOut: () => {
        setUser(null);
        toast("Signed out");
      },
    };
  }, [cart, wishlist, orders, user, panel, preview]);

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}
