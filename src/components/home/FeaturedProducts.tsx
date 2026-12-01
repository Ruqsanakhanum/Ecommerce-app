
"use client";

import { useState } from "react";
import { ShoppingBag, ArrowRight } from "lucide-react";
import Link from "next/link";
import { products } from "../../data/products";
import { useCartStore } from "../../store/cartStore";
import WishlistButton from "@/components/products/WishlistButton";


export default function FeaturedProducts() {
  const addToCart = useCartStore((state) => state.addToCart);
  const [addedProductId, setAddedProductId] = useState<number | null>(null);

  return (
    <section className="section featured-section" id="featured">
      <div className="section-heading">
        <div>
          <span className="eyebrow">OUR SELECTION</span>
          <h2>Featured Products</h2>
          <p className="section-description">
            Handpicked essentials you&apos;ll love.
          </p>
        </div>

        <Link href="/products" className="text-link">
          View all products <ArrowRight size={17} />
        </Link>
      </div>

      <div className="product-grid">
        {products.slice(0, 4).map((product) => {
          return (
            <article className="product-card" key={product.id}>
              <div className="product-image">
                <img src={product.image} alt={product.name} />
                <span className="product-label">{product.label}</span>
                <WishlistButton product={product} />
              </div>

              <div className="product-info">
                <span className="product-category">
                  {product.category}
                </span>

                <h3>{product.name}</h3>

                <p className="product-price">
                  €{product.price.toFixed(2)}
                </p>

                <button
                  type="button"
                  className="add-cart-button"
                  onClick={() => {
                    addToCart(product);
                    setAddedProductId(product.id);
                  }}
                >
                  <ShoppingBag size={17} />
                  {addedProductId === product.id
                    ? "Added to Cart"
                    : "Add to Cart"}
                </button>
                {addedProductId === product.id && (
                  <p
                    role="status"
                    className="mt-2 text-center text-xs text-green-700"
                  >
                    {product.name} added to cart.
                  </p>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
