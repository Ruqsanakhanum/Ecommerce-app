"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Eye, EyeOff, KeyRound } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { createPasswordRecoveryClient } from "../../utils/supabase/client";

const resetPasswordSchema = z
  .object({
    password: z
      .string()
      .min(8, "Password must contain at least 8 characters"),
    confirmPassword: z.string().min(1, "Please confirm your password"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type ResetPasswordFormValues = z.infer<typeof resetPasswordSchema>;

type Feedback = {
  type: "success" | "error";
  text: string;
};

export default function ResetPasswordPage() {
  const [supabase] = useState(createPasswordRecoveryClient);
  const recoveryVerification = useRef<Promise<boolean> | null>(null);
  const [hasSession, setHasSession] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [message, setMessage] = useState<Feedback | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetPasswordFormValues>({
    resolver: zodResolver(resetPasswordSchema),
  });

  useEffect(() => {
    let isMounted = true;

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (!isMounted) return;

      if (
        event === "PASSWORD_RECOVERY" ||
        event === "SIGNED_IN" ||
        session
      ) {
        setHasSession(true);
        setIsLoading(false);
      }
    });

    if (!recoveryVerification.current) {
      recoveryVerification.current = (async () => {
        const params = new URLSearchParams(window.location.search);
        const code = params.get("code");

        if (code) {
          const { error } = await supabase.auth.exchangeCodeForSession(code);

          if (error) throw error;

          window.history.replaceState(
            {},
            document.title,
            window.location.pathname
          );
        }

        const {
          data: { session },
          error,
        } = await supabase.auth.getSession();

        if (error) throw error;

        return Boolean(session);
      })();
    }

    recoveryVerification.current
      .then((sessionIsValid) => {
        if (isMounted) setHasSession(sessionIsValid);
      })
      .catch(() => {
        if (isMounted) {
          setMessage({
            type: "error",
            text: "Unable to verify this reset link. Request a new one and try again.",
          });
        }
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
      subscription.unsubscribe();
    };
  }, [supabase]);

  const onSubmit = async ({ password }: ResetPasswordFormValues) => {
    setMessage(null);
    setIsSaving(true);

    try {
      const { error } = await supabase.auth.updateUser({ password });

      if (error) {
        setMessage({ type: "error", text: error.message });
        return;
      }

      setIsComplete(true);
      setMessage({
        type: "success",
        text: "Your password has been updated successfully.",
      });
    } catch {
      setMessage({
        type: "error",
        text: "Unable to update your password. Please try again.",
      });
    } finally {
      setIsSaving(false);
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
            <KeyRound size={26} className="text-[#b7795b]" />
          </div>
          <h1 className="mt-4 text-2xl font-bold text-[#292522]">
            Reset your password
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Choose a new password for your ShopEase account.
          </p>
        </div>

        {isLoading ? (
          <p className="text-center text-sm text-gray-600">
            Verifying your reset link...
          </p>
        ) : isComplete ? (
          <div className="space-y-5">
            {message && (
              <p role="status" className="text-center text-sm text-green-600">
                {message.text}
              </p>
            )}
            <Link
              href="/login"
              className="block w-full rounded-lg bg-[#b7795b] px-6 py-3.5 text-center font-semibold text-white transition hover:bg-[#986347]"
            >
              Go to login
            </Link>
          </div>
        ) : hasSession ? (
          <form
            className="space-y-5"
            noValidate
            onSubmit={handleSubmit(onSubmit)}
          >
            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                New password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  aria-invalid={Boolean(errors.password)}
                  aria-describedby={
                    errors.password ? "password-error" : undefined
                  }
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 pr-12 outline-none transition focus:border-[#b7795b]"
                  {...register("password")}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((show) => !show)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
              {errors.password && (
                <p
                  id="password-error"
                  role="alert"
                  className="mt-1 text-sm text-red-600"
                >
                  {errors.password.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="confirmPassword"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Confirm new password
              </label>
              <div className="relative">
                <input
                  id="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  autoComplete="new-password"
                  aria-invalid={Boolean(errors.confirmPassword)}
                  aria-describedby={
                    errors.confirmPassword
                      ? "confirmPassword-error"
                      : undefined
                  }
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 pr-12 outline-none transition focus:border-[#b7795b]"
                  {...register("confirmPassword")}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword((show) => !show)}
                  aria-label={
                    showConfirmPassword ? "Hide password" : "Show password"
                  }
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
                >
                  {showConfirmPassword ? (
                    <EyeOff size={20} />
                  ) : (
                    <Eye size={20} />
                  )}
                </button>
              </div>
              {errors.confirmPassword && (
                <p
                  id="confirmPassword-error"
                  role="alert"
                  className="mt-1 text-sm text-red-600"
                >
                  {errors.confirmPassword.message}
                </p>
              )}
            </div>

            {message && (
              <p
                role="alert"
                className="text-center text-sm text-red-600"
              >
                {message.text}
              </p>
            )}

            <button
              type="submit"
              disabled={isSaving}
              className="w-full rounded-lg bg-[#b7795b] px-6 py-3.5 font-semibold text-white transition hover:bg-[#986347] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSaving ? "Updating..." : "Update password"}
            </button>
          </form>
        ) : (
          <div className="space-y-5">
            <p className="text-center text-sm text-red-600" role="alert">
              {message?.text ??
                "This password reset link is invalid or has expired."}
            </p>
            <Link
              href="/forgot-password"
              className="block w-full rounded-lg bg-[#b7795b] px-6 py-3.5 text-center font-semibold text-white transition hover:bg-[#986347]"
            >
              Request a new reset link
            </Link>
          </div>
        )}

        <p className="mt-6 text-center text-sm text-gray-600">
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
