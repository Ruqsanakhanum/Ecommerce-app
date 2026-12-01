"use client";

import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { useCartStore } from "@/store/cartStore";

export default function CartIcon() {
  const items = useCartStore((state) => state.items);
  const cartCount = items.reduce((total, item) => total + item.quantity, 0);

  return (
    <Link
      href="/cart"
      aria-label={`Shopping cart, ${cartCount} ${
        cartCount === 1 ? "item" : "items"
      }`}
      className="cart-icon"
    >
      <ShoppingCart size={21} />
      {cartCount > 0 && (
        <span aria-hidden="true">{cartCount > 99 ? "99+" : cartCount}</span>
      )}
    </Link>
  );
}
