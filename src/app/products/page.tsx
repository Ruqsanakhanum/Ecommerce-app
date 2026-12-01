
"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { products } from "../../data/products";
import Navbar from "../../components/layout/Navbar";
import WishlistButton from "@/components/products/WishlistButton";

const categories = [
  "All",
  ...Array.from(new Set(products.map((product) => product.category))),
];

function getCategoryFromSearch(value: string | null) {
  return value && categories.includes(value) ? value : "All";
}

function ProductsCatalog() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const requestedCategory = searchParams.get("category");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("default");
  const category = getCategoryFromSearch(requestedCategory);

  const handleCategoryChange = (value: string) => {
    const params = new URLSearchParams(searchParams.toString());

    if (value === "All") {
      params.delete("category");
    } else {
      params.set("category", value);
    }

    const query = params.toString();
    router.replace(query ? `/products?${query}` : "/products", {
      scroll: false,
    });
  };

  // Search and filter products
  let filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  // Sort products by price
  if (sort === "low-to-high") {
    filteredProducts = [...filteredProducts].sort(
      (a, b) => a.price - b.price
    );
  } else if (sort === "high-to-low") {
    filteredProducts = [...filteredProducts].sort(
      (a, b) => b.price - a.price
    );
  }

  return (
    <main className="min-h-screen bg-[#faf8f5]">
      <Navbar />
      <section className="mx-auto max-w-7xl px-6 py-12">
        {/* Page heading */}
        <div className="mb-10 text-center">
          <p className="mb-3 text-sm font-semibold tracking-[0.2em] text-[#b7795b]">
            DISCOVER OUR COLLECTION
          </p>

          <h1 className="text-4xl font-bold text-[#292522] md:text-5xl">
            Our Products
          </h1>

          <p className="mt-4 text-gray-500">
            Find your favourite styles and everyday essentials.
          </p>
        </div>

        {/* Search and filters */}
        <div className="mb-8 flex flex-col gap-4 md:flex-row">
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-[#b7795b] md:flex-1"
          />

          <select
            value={category}
            onChange={(event) => handleCategoryChange(event.target.value)}
            className="rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-[#b7795b]"
          >
            {categories.map((item) => (
              <option key={item} value={item}>
                {item === "All" ? "All Categories" : item}
              </option>
            ))}
          </select>

          <select
            value={sort}
            onChange={(event) => setSort(event.target.value)}
            className="rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-[#b7795b]"
          >
            <option value="default">Sort: Default</option>
            <option value="low-to-high">Price: Low to High</option>
            <option value="high-to-low">Price: High to Low</option>
          </select>
        </div>

        {/* Product count */}
        <p className="mb-6 text-sm text-gray-500">
          Showing {filteredProducts.length} of {products.length} products
        </p>

        {/* Product grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filteredProducts.map((product) => (
              <article
                key={product.id}
                className="overflow-hidden rounded-xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
                  <Link
                    href={`/products/${product.id}`}
                    className="block h-full"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-cover transition duration-300 hover:scale-105"
                    />
                  </Link>

                  <span className="absolute left-3 top-3 rounded bg-white px-3 py-1 text-xs font-semibold text-[#b7795b]">
                    {product.label}
                  </span>
                  <WishlistButton product={product} />
                </div>

                <Link
                  href={`/products/${product.id}`}
                  className="block p-4"
                >
                  <p className="text-sm text-gray-500">{product.category}</p>
                  <h2 className="mt-1 text-lg font-semibold text-[#292522]">
                    {product.name}
                  </h2>
                  <p className="mt-2 font-bold text-[#b7795b]">
                    €{product.price.toFixed(2)}
                  </p>
                </Link>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-xl bg-white py-16 text-center">
            <h2 className="text-xl font-semibold text-gray-700">
              No products found
            </h2>
            <p className="mt-2 text-gray-500">
              Try another search or category.
            </p>

            <button
              onClick={() => {
                setSearch("");
                router.replace("/products", { scroll: false });
                setSort("default");
              }}
              className="mt-5 rounded-lg bg-[#b7795b] px-5 py-2 text-white hover:bg-[#986347]"
            >
              Clear Filters
            </button>
          </div>
        )}
      </section>
    </main>
  );
}

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-[#faf8f5]">
          <Navbar />
          <p className="py-16 text-center text-gray-600">Loading products...</p>
        </main>
      }
    >
      <ProductsCatalog />
    </Suspense>
  );
}
