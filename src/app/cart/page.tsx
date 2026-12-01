
"use client";

import Link from "next/link";
import { ShoppingBag, Trash2, Plus, Minus } from "lucide-react";
import { useCartStore } from "../../store/cartStore";
import Navbar from "../../components/layout/Navbar";

export default function CartPage() {
  const items = useCartStore((state) => state.items);
  const increaseQuantity = useCartStore(
    (state) => state.increaseQuantity
  );
  const decreaseQuantity = useCartStore(
    (state) => state.decreaseQuantity
  );
  const removeFromCart = useCartStore(
    (state) => state.removeFromCart
  );
  const clearCart = useCartStore((state) => state.clearCart);

  const subtotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  if (items.length === 0) {
    return (
      <>
        <Navbar />
        <main className="flex min-h-[75vh] items-center justify-center bg-[#faf8f5] px-4 py-16">
          <div className="w-full max-w-xl rounded-2xl bg-white px-6 py-14 text-center shadow-sm sm:px-12">
            <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-[#f5e9e2]">
              <ShoppingBag size={42} className="text-[#b7795b]" />
            </div>

            <h1 className="mt-8 text-3xl font-bold text-[#292522]">
              Your Cart is Empty
            </h1>

            <p className="mx-auto mt-4 max-w-sm leading-7 text-gray-500">
              Looks like you haven&apos;t added anything to your cart yet.
              Explore our collection and find something you love!
            </p>

            <Link
              href="/products"
              className="mt-8 inline-flex items-center justify-center rounded-lg bg-[#b7795b] px-8 py-4 font-semibold text-white transition hover:bg-[#986347]"
            >
              Start Shopping
            </Link>
          </div>
        </main>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#faf8f5] px-4 py-12 sm:px-6 lg:px-8">
      <section className="mx-auto w-full max-w-7xl">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-[#292522]">
              Shopping Cart
            </h1>

            <p className="mt-2 text-gray-600">
              You have {items.reduce(
                (total, item) => total + item.quantity,
                0
              )} item(s) in your cart.
            </p>
          </div>

          <button
            onClick={clearCart}
            className="text-sm font-semibold text-red-600 hover:text-red-800"
          >
            Clear Cart
          </button>
        </div>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[2fr_1fr]">
          {/* Cart Products */}
          <div className="space-y-6">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex flex-col gap-5 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm transition-shadow hover:shadow-md sm:flex-row sm:p-5"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-48 w-full rounded-xl object-cover sm:h-40 sm:w-36"
                />

                <div className="flex flex-1 flex-col justify-between">
                  <div>
                    <p className="text-sm font-medium uppercase tracking-wide text-gray-500">
                      {item.category}
                    </p>

                    <h2 className="mt-1 text-lg font-semibold text-[#292522]">
                      {item.name}
                    </h2>

                    <p className="mt-2 font-bold text-[#b7795b]">
                      €{item.price.toFixed(2)}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                    {/* Quantity Controls */}
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => decreaseQuantity(item.id)}
                        className="rounded-lg border border-gray-200 bg-white p-2 text-gray-700 transition hover:border-[#b7795b] hover:text-[#b7795b]"
                        aria-label="Decrease quantity"
                      >
                        <Minus size={16} />
                      </button>

                      <span className="font-semibold">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() => increaseQuantity(item.id)}
                        className="rounded-lg border border-gray-200 bg-white p-2 text-gray-700 transition hover:border-[#b7795b] hover:text-[#b7795b]"
                        aria-label="Increase quantity"
                      >
                        <Plus size={16} />
                      </button>
                    </div>

                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="flex items-center gap-2 rounded-md px-2 py-1 text-sm text-red-600 transition hover:bg-red-50 hover:text-red-800"
                    >
                      <Trash2 size={16} />
                      Remove
                    </button>
                  </div>
                </div>

                <div className="text-lg font-bold text-[#292522] sm:text-right">
                  €{(item.price * item.quantity).toFixed(2)}
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <aside className="h-fit rounded-xl border border-gray-100 bg-white p-6 shadow-md lg:sticky lg:top-6">
            <h2 className="text-xl font-bold text-[#292522]">
              Order Summary
            </h2>

            <div className="mt-6 flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span>€{subtotal.toFixed(2)}</span>
            </div>

            <div className="mt-4 flex justify-between text-gray-600">
              <span>Shipping</span>
              <span>Free</span>
            </div>

            <div className="my-6 border-t border-gray-200" />

            <div className="flex justify-between text-lg font-bold text-[#292522]">
              <span>Total</span>
              <span>€{subtotal.toFixed(2)}</span>
            </div>

            <Link
              href="/checkout"
              className="mt-8 block w-full rounded-lg bg-[#b7795b] px-6 py-4 text-center font-semibold text-white transition hover:bg-[#986347]"
            >
              Checkout
            </Link>

            <Link
              href="/products"
              className="mt-4 block text-center text-sm font-semibold text-[#b7795b] hover:underline"
            >
              Continue Shopping
            </Link>
          </aside>
        </div>
      </section>
      </main>
    </>
  );
}
