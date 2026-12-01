"use client";

import { useState } from "react";
import { ShoppingBag } from "lucide-react";
import { useCartStore } from "../../store/cartStore";
import type { Product } from "../../types/product";

interface AddToCartButtonProps {
  product: Product;
}

export default function AddToCartButton({
  product,
}: AddToCartButtonProps) {
  const [addedToCart, setAddedToCart] = useState(false);
  const addToCart = useCartStore((state) => state.addToCart);

  const handleAddToCart = () => {
    addToCart(product);
    setAddedToCart(true);
  };

  return (
    <>
      <button
        type="button"
        onClick={handleAddToCart}
        className="mt-8 flex w-full items-center justify-center gap-2 rounded-lg bg-[#b7795b] px-6 py-4 font-semibold text-white transition hover:bg-[#986347] md:w-fit"
      >
        <ShoppingBag size={19} />
        Add to Cart
      </button>
      {addedToCart && (
        <p role="status" className="mt-3 text-sm text-green-700">
          {product.name} added to cart.
        </p>
      )}
    </>
  );
}