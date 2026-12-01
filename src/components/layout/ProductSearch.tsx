"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Search, X } from "lucide-react";
import { products } from "@/data/products";

export default function ProductSearch() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    inputRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const normalizedQuery = query.trim().toLowerCase();
  const results = normalizedQuery
    ? products.filter(
        (product) =>
          product.name.toLowerCase().includes(normalizedQuery) ||
          product.category.toLowerCase().includes(normalizedQuery)
      )
    : [];

  function closeSearch() {
    setIsOpen(false);
    setQuery("");
  }

  return (
    <>
      <button
        type="button"
        aria-label="Search products"
        aria-expanded={isOpen}
        aria-controls="product-search-dialog"
        onClick={() => setIsOpen(true)}
      >
        <Search size={21} />
      </button>

      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-start justify-center bg-black/40 px-4 pt-[12vh]"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              closeSearch();
            }
          }}
        >
          <section
            id="product-search-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="product-search-title"
            className="w-full max-w-xl rounded-2xl bg-white p-5 shadow-2xl sm:p-6"
          >
            <div className="flex items-center gap-3">
              <Search size={20} className="shrink-0 text-gray-400" />
              <h2 id="product-search-title" className="sr-only">
                Search products
              </h2>
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search products or categories..."
                aria-label="Search products or categories"
                className="min-w-0 flex-1 border-0 bg-transparent py-2 text-base text-[#292522] outline-none placeholder:text-gray-400"
              />
              <button
                type="button"
                onClick={closeSearch}
                aria-label="Close search"
                className="rounded-full p-2 text-gray-500 transition hover:bg-gray-100"
              >
                <X size={19} />
              </button>
            </div>

            <div className="mt-4 border-t border-gray-100 pt-4">
              {!normalizedQuery ? (
                <p className="py-5 text-center text-sm text-gray-500">
                  Search by product name or category.
                </p>
              ) : results.length > 0 ? (
                <ul className="max-h-[55vh] space-y-1 overflow-y-auto">
                  {results.map((product) => (
                    <li key={product.id}>
                      <Link
                        href={`/products/${product.id}`}
                        onClick={closeSearch}
                        className="flex items-center justify-between gap-4 rounded-lg px-3 py-3 transition hover:bg-[#faf8f5] focus-visible:outline-2 focus-visible:outline-[#b7795b]"
                      >
                        <span className="min-w-0">
                          <span className="block truncate font-medium text-[#292522]">
                            {product.name}
                          </span>
                          <span className="mt-1 block text-sm text-gray-500">
                            {product.category}
                          </span>
                        </span>
                        <span className="shrink-0 font-semibold text-[#b7795b]">
                          €{product.price.toFixed(2)}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="py-5 text-center text-sm text-gray-500">
                  No products found for &quot;{query.trim()}&quot;.
                </p>
              )}
            </div>
          </section>
        </div>
      )}
    </>
  );
}
