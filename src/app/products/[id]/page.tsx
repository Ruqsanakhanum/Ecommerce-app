import AddToCartButton from "../../cart/AddToCartButton";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft, ShoppingBag } from "lucide-react";
import { products } from "../../../data/products";
import Navbar from "../../../components/layout/Navbar";
import WishlistButton from "@/components/products/WishlistButton";

// Tell Next.js which product pages to generate
export function generateStaticParams() {
  return products.map((product) => ({
    id: String(product.id),
  }));
}

interface ProductDetailsPageProps {
  params: Promise<{
    id: string;
  }>;
}

// Main page: provides the Suspense boundary
export default function ProductDetailsPage({
  params,
}: ProductDetailsPageProps) {
  return (
    <>
      <Navbar />
      <Suspense fallback={<div className="p-10 text-center">Loading product...</div>}>
        <ProductContent params={params} />
      </Suspense>
    </>
  );
}

// This component reads the URL parameters inside Suspense
async function ProductContent({
  params,
}: ProductDetailsPageProps) {
  const { id } = await params;

  const product = products.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#faf8f5]">
      <section className="mx-auto max-w-6xl px-6 py-12">
        <Link
          href="/products"
          className="mb-8 inline-flex items-center gap-2 text-gray-600 hover:text-[#b7795b]"
        >
          <ArrowLeft size={18} />
          Back to Products
        </Link>

        <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
          {/* Product Image */}
          <div className="relative overflow-hidden rounded-xl bg-white">
            <img
              src={product.image}
              alt={product.name}
              className="h-full max-h-[600px] w-full object-cover"
            />
            <WishlistButton product={product} />
          </div>

          {/* Product Information */}
          <div className="flex flex-col justify-center">
            <span className="mb-4 w-fit rounded bg-[#f0e4dc] px-3 py-1 text-sm font-semibold text-[#b7795b]">
              {product.label}
            </span>

            <p className="mb-2 text-sm uppercase tracking-widest text-gray-500">
              {product.category}
            </p>

            <h1 className="text-3xl font-bold text-[#292522] md:text-4xl">
              {product.name}
            </h1>

            <p className="mt-5 text-2xl font-bold text-[#b7795b]">
              €{product.price.toFixed(2)}
            </p>

            <p className="mt-6 leading-7 text-gray-600">
              Discover this carefully selected ShopEase product.
              Designed to complement your everyday style, it is
              a great addition to your collection.
            </p>

            <AddToCartButton product={product} />
          </div>
        </div>
      </section>
    </main>
  );
}
