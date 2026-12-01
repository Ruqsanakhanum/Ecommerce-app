"use client";

import Link from "next/link";
import { Heart, Trash2 } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import { useWishlistStore } from "@/store/wishlistStore";

export default function WishlistPage() {
  const items = useWishlistStore((state) => state.items);
  const removeFromWishlist = useWishlistStore(
    (state) => state.removeFromWishlist
  );

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#faf8f5] px-4 py-12 sm:px-6 lg:px-8">
        <section className="mx-auto w-full max-w-7xl">
          <div className="mb-8">
            <p className="mb-3 text-sm font-semibold tracking-[0.2em] text-[#b7795b]">
              SAVED FOR LATER
            </p>
            <h1 className="text-3xl font-bold text-[#292522]">
              My Wishlist
            </h1>
            <p className="mt-2 text-gray-600">
              {items.length} {items.length === 1 ? "item" : "items"} saved
            </p>
          </div>

          {items.length === 0 ? (
            <div className="rounded-2xl bg-white px-6 py-14 text-center shadow-sm">
              <Heart size={40} className="mx-auto text-[#b7795b]" />
              <h2 className="mt-5 text-2xl font-semibold text-[#292522]">
                Your wishlist is empty
              </h2>
              <p className="mt-2 text-gray-500">
                Save your favorite finds here and come back to them anytime.
              </p>
              <Link
                href="/products"
                className="mt-6 inline-flex rounded-lg bg-[#b7795b] px-6 py-3 font-semibold text-white transition hover:bg-[#986347]"
              >
                Explore Products
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {items.map((item) => (
                <article
                  key={item.id}
                  className="overflow-hidden rounded-xl bg-white shadow-sm"
                >
                  <Link href={`/products/${item.id}`} className="block">
                    <div className="aspect-[3/4] overflow-hidden bg-gray-100">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover transition duration-300 hover:scale-105"
                      />
                    </div>
                    <div className="p-4">
                      <p className="text-sm text-gray-500">{item.category}</p>
                      <h2 className="mt-1 text-lg font-semibold text-[#292522]">
                        {item.name}
                      </h2>
                      <p className="mt-2 font-bold text-[#b7795b]">
                        €{item.price.toFixed(2)}
                      </p>
                    </div>
                  </Link>
                  <div className="px-4 pb-4">
                    <button
                      type="button"
                      onClick={() => removeFromWishlist(item.id)}
                      className="inline-flex items-center gap-2 text-sm text-red-600 transition hover:text-red-800"
                    >
                      <Trash2 size={16} />
                      Remove
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    </>
  );
}
