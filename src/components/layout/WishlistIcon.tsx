"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import { useWishlistStore } from "@/store/wishlistStore";

export default function WishlistIcon() {
  const count = useWishlistStore((state) => state.items.length);

  return (
    <Link
      href="/wishlist"
      aria-label={`Wishlist, ${count} saved ${count === 1 ? "item" : "items"}`}
      className="cart-icon"
    >
      <Heart size={21} />
      {count > 0 && (
        <span aria-hidden="true">{count > 99 ? "99+" : count}</span>
      )}
    </Link>
  );
}
