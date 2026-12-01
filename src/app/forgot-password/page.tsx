"use client";

import Link from "next/link";
import { useState } from "react";
import { Mail } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { createClient } from "../../utils/supabase/client";

const forgotPasswordSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .email("Enter a valid email address"),
});

type ForgotPasswordFormValues = z.infer<typeof forgotPasswordSchema>;

type Feedback = {
  type: "success" | "error";
  text: string;
};

export default function ForgotPasswordPage() {
  const [message, setMessage] = useState<Feedback | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const supabase = createClient();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  const onSubmit = async ({ email }: ForgotPasswordFormValues) => {
    setMessage(null);
    setIsLoading(true);

    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/reset-password`,
      });

      if (error) {
        const isRedirectError = /redirect|not allowed/i.test(error.message);
        setMessage({
          type: "error",
          text: isRedirectError
            ? `Supabase does not allow this reset link URL. Add ${window.location.origin}/reset-password under Authentication → URL Configuration → Redirect URLs in your Supabase project, then request a new link.`
            : error.message,
        });
        return;
      }

      setMessage({
        type: "success",
        text: "If an account exists for that email, a password reset link will be sent.",
      });
    } catch {
      setMessage({
        type: "error",
        text: "Unable to request a password reset. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#faf8f5] px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-gray-100 bg-white p-8 shadow-sm">
        <div className="mb-8 text-center">
          <Link href="/" className="text-3xl font-bold text-[#292522]">
            Shop<span className="text-[#b7795b]">Ease.</span>
          </Link>
          <div className="mx-auto mt-6 flex h-14 w-14 items-center justify-center rounded-full bg-[#f7eee9]">
            <Mail size={26} className="text-[#b7795b]" />
          </div>
          <h1 className="mt-4 text-2xl font-bold text-[#292522]">
            Forgot your password?
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Enter your email and we&apos;ll send you a link to reset it.
          </p>
        </div>

        <form
          className="space-y-5"
          noValidate
          onSubmit={handleSubmit(onSubmit)}
        >
          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Email address
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="Enter your email"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "email-error" : undefined}
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-[#b7795b]"
              {...register("email")}
            />
            {errors.email && (
              <p
                id="email-error"
                role="alert"
                className="mt-1 text-sm text-red-600"
              >
                {errors.email.message}
              </p>
            )}
          </div>

          {message && (
            <p
              role={message.type === "error" ? "alert" : "status"}
              className={`text-center text-sm ${
                message.type === "success" ? "text-green-600" : "text-red-600"
              }`}
            >
              {message.text}
            </p>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full rounded-lg bg-[#b7795b] px-6 py-3.5 font-semibold text-white transition hover:bg-[#986347] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isLoading ? "Sending..." : "Send reset link"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-600">
          Remembered your password?{" "}
          <Link
            href="/login"
            className="font-semibold text-[#b7795b] hover:underline"
          >
            Back to login
          </Link>
        </p>
      </div>
    </main>
  );
}
