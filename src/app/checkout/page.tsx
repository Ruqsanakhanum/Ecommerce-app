
"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import Navbar from "../../components/layout/Navbar";
import { useCartStore } from "../../store/cartStore";

const requiredText = (fieldName: string) =>
  z.string().trim().min(1, `${fieldName} is required`);

const checkoutSchema = z.object({
  fullName: requiredText("Full name"),
  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .email("Enter a valid email address"),
  phone: requiredText("Phone number"),
  streetAddress: requiredText("Street address"),
  apartment: z.string().optional(),
  city: requiredText("City"),
  postalCode: requiredText("Postal code"),
  country: requiredText("Country"),
});

type CheckoutFormValues = z.infer<typeof checkoutSchema>;

const createOrderNumber = () =>
  `SH-${Date.now().toString().slice(-8)}`;

export default function CheckoutPage() {
  const [submitted, setSubmitted] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderNumber, setOrderNumber] = useState("");
  const items = useCartStore((state) => state.items);
  const clearCart = useCartStore((state) => state.clearCart);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
  });

  const subtotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const shipping = 0;
  const total = subtotal + shipping;

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#faf8f5] px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">

          {/* Page Heading */}
          <div className="mb-10">
            <h1 className="text-3xl font-bold text-[#292522]">
              Checkout
            </h1>

            <p className="mt-2 text-gray-600">
              Complete your details to place your order.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[2fr_1fr]">

            {/* Customer Information */}
            <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">

              <h2 className="mb-6 text-xl font-bold text-[#292522]">
                Customer Information
              </h2>

              <form
                className="space-y-5"
                noValidate
                onSubmit={handleSubmit(() => {
                  const newOrderNumber = createOrderNumber();

                  setOrderNumber(newOrderNumber);
                  setSubmitted(true);
                  setOrderPlaced(true);
                  clearCart();
                })}
                onChange={() => setSubmitted(false)}
              >

                {/* Full Name */}
                <div>
                  <label htmlFor="fullName" className="mb-2 block text-sm font-medium text-gray-700">
                    Full Name
                  </label>

                  <input
                    id="fullName"
                    type="text"
                    placeholder="Enter your full name"
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-[#b7795b]"
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? "fullName-error" : undefined}
                    {...register("fullName")}
                  />
                  {errors.fullName && (
                    <p id="fullName-error" role="alert" className="mt-1 text-sm text-red-600">
                      {errors.fullName.message}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-medium text-gray-700">
                    Email Address
                  </label>

                  <input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-[#b7795b]"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    {...register("email")}
                  />
                  {errors.email && (
                    <p id="email-error" role="alert" className="mt-1 text-sm text-red-600">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                {/* Phone */}
                <div>
                  <label htmlFor="phone" className="mb-2 block text-sm font-medium text-gray-700">
                    Phone Number
                  </label>

                  <input
                    id="phone"
                    type="tel"
                    placeholder="Enter your phone number"
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-[#b7795b]"
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? "phone-error" : undefined}
                    {...register("phone")}
                  />
                  {errors.phone && (
                    <p id="phone-error" role="alert" className="mt-1 text-sm text-red-600">
                      {errors.phone.message}
                    </p>
                  )}
                </div>


                {/* Shipping Address */}
                <div className="border-t border-gray-200 pt-6">
                  <h2 className="mb-6 text-xl font-bold text-[#292522]">
                    Shipping Address
                  </h2>

                  <div className="space-y-5">
                    {/* Street Address */}
                    <div>
                      <label htmlFor="streetAddress" className="mb-2 block text-sm font-medium text-gray-700">
                        Street Address
                      </label>

                      <input
                        id="streetAddress"
                        type="text"
                        placeholder="Enter your street address"
                        className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-[#b7795b]"
                        aria-invalid={Boolean(errors.streetAddress)}
                        aria-describedby={errors.streetAddress ? "streetAddress-error" : undefined}
                        {...register("streetAddress")}
                      />
                      {errors.streetAddress && (
                        <p id="streetAddress-error" role="alert" className="mt-1 text-sm text-red-600">
                          {errors.streetAddress.message}
                        </p>
                      )}
                    </div>

                    {/* Apartment */}
                    <div>
                      <label htmlFor="apartment" className="mb-2 block text-sm font-medium text-gray-700">
                        Apartment / Suite (Optional)
                      </label>

                      <input
                        id="apartment"
                        type="text"
                        placeholder="Apartment, suite, etc."
                        className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-[#b7795b]"
                        {...register("apartment")}
                      />
                    </div>

                    {/* City and Postal Code */}
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="city" className="mb-2 block text-sm font-medium text-gray-700">
                          City
                        </label>

                        <input
                          id="city"
                          type="text"
                          placeholder="Enter city"
                          className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-[#b7795b]"
                          aria-invalid={Boolean(errors.city)}
                          aria-describedby={errors.city ? "city-error" : undefined}
                          {...register("city")}
                        />
                        {errors.city && (
                          <p id="city-error" role="alert" className="mt-1 text-sm text-red-600">
                            {errors.city.message}
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="postalCode" className="mb-2 block text-sm font-medium text-gray-700">
                          Postal Code
                        </label>

                        <input
                          id="postalCode"
                          type="text"
                          placeholder="Enter postal code"
                          className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-[#b7795b]"
                          aria-invalid={Boolean(errors.postalCode)}
                          aria-describedby={errors.postalCode ? "postalCode-error" : undefined}
                          {...register("postalCode")}
                        />
                        {errors.postalCode && (
                          <p id="postalCode-error" role="alert" className="mt-1 text-sm text-red-600">
                            {errors.postalCode.message}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Country */}
                    <div>
                      <label htmlFor="country" className="mb-2 block text-sm font-medium text-gray-700">
                        Country
                      </label>

                      <input
                        id="country"
                        type="text"
                        placeholder="Enter country"
                        className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-[#b7795b]"
                        aria-invalid={Boolean(errors.country)}
                        aria-describedby={errors.country ? "country-error" : undefined}
                        {...register("country")}
                      />
                      {errors.country && (
                        <p id="country-error" role="alert" className="mt-1 text-sm text-red-600">
                          {errors.country.message}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {submitted && (
                  <p role="status" className="text-sm text-green-700">
                    All required details are valid.
                  </p>
                )}

                <button
                  type="submit"
                  disabled={items.length === 0}
                  className="w-full rounded-lg bg-[#b7795b] px-6 py-4 font-semibold text-white transition hover:bg-[#986347] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
                >
                  Place Order
                </button>

              </form>

              {orderPlaced && (
                <div className="mt-6 rounded-lg border border-green-200 bg-green-50 p-4">
                  <h3 className="font-semibold text-green-800">
                    Order placed successfully!
                  </h3>
                  <p className="mt-1 text-sm text-green-700">
                    Thank you for shopping with ShopEase.
                  </p>

                  <p className="mt-3 text-sm font-semibold text-green-800">
                    Order Number: {orderNumber}
                  </p>
                </div>
              )}
            </section>

            {/* Order Summary */}
            <aside className="h-fit rounded-2xl border border-gray-100 bg-white p-6 shadow-sm lg:sticky lg:top-6">
              <h2 className="text-xl font-bold text-[#292522]">
                Order Summary
              </h2>

              <div className="mt-6 space-y-4">
                {items.length === 0 ? (
                  <p className="text-sm text-gray-500">
                    Your cart is empty. Please add products before checkout.
                  </p>
                ) : (
                  items.map((item) => (
                    <div key={item.id} className="flex items-center gap-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-16 w-16 rounded-lg object-cover"
                      />

                      <div className="min-w-0 flex-1">
                        <h3 className="font-semibold text-[#292522]">
                          {item.name}
                        </h3>
                        <p className="text-sm text-gray-500">
                          Quantity: {item.quantity}
                        </p>
                      </div>

                      <p className="font-semibold text-[#292522]">
                        €{(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  ))
                )}
              </div>

              <div className="my-6 border-t border-gray-200" />

              <div className="space-y-3">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>€{subtotal.toFixed(2)}</span>
                </div>

                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span>Free</span>
                </div>

                <div className="flex justify-between border-t border-gray-200 pt-4 text-lg font-bold text-[#292522]">
                  <span>Total</span>
                  <span>€{total.toFixed(2)}</span>
                </div>
              </div>
            </aside>

          </div>
        </div>
      </main>
    </>
  );
}
