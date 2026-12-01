"use client";

import { Heart } from "lucide-react";
import type { Product } from "@/types/product";
import { useWishlistStore } from "@/store/wishlistStore";

interface WishlistButtonProps {
  product: Product;
}

export default function WishlistButton({ product }: WishlistButtonProps) {
  const isFavorite = useWishlistStore((state) =>
    state.items.some((item) => item.id === product.id)
  );
  const toggleWishlist = useWishlistStore((state) => state.toggleWishlist);

  return (
    <button
      type="button"
      className={`wishlist-button transition-colors hover:text-[#b7795b] ${
        isFavorite ? "text-[#b7795b]" : "text-gray-500"
      }`}
      aria-label={`${isFavorite ? "Remove" : "Add"} ${product.name} ${
        isFavorite ? "from" : "to"
      } wishlist`}
      aria-pressed={isFavorite}
      onClick={() => toggleWishlist(product)}
    >
      <Heart size={19} fill={isFavorite ? "currentColor" : "none"} />
    </button>
  );
}
