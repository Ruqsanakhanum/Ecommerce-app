"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import Navbar from "@/components/layout/Navbar";
import { createClient } from "../../utils/supabase/client";

const profileSchema = z.object({
  fullName: z.string().trim().min(1, "Your name is required").max(100),
  phone: z
    .string()
    .trim()
    .max(30, "Phone number must be 30 characters or fewer")
    .refine(
      (value) => value === "" || /^[+0-9().\-\s]+$/.test(value),
      "Enter a valid phone number"
    ),
  addressLine1: z.string().trim().max(120),
  addressLine2: z.string().trim().max(120),
  city: z.string().trim().max(80),
  region: z.string().trim().max(80),
  postalCode: z.string().trim().max(20),
  country: z.string().trim().max(80),
});

type ProfileFormValues = z.infer<typeof profileSchema>;

const profileFields: {
  name: keyof ProfileFormValues;
  label: string;
  autoComplete: string;
  type?: string;
}[] = [
  { name: "fullName", label: "Full name", autoComplete: "name" },
  { name: "phone", label: "Phone number", autoComplete: "tel", type: "tel" },
  {
    name: "addressLine1",
    label: "Address line 1",
    autoComplete: "address-line1",
  },
  {
    name: "addressLine2",
    label: "Address line 2",
    autoComplete: "address-line2",
  },
  { name: "city", label: "City", autoComplete: "address-level2" },
  { name: "region", label: "State / region", autoComplete: "address-level1" },
  { name: "postalCode", label: "Postal code", autoComplete: "postal-code" },
  { name: "country", label: "Country", autoComplete: "country-name" },
];

function metadataValue(value: unknown) {
  return typeof value === "string" ? value : "";
}

export default function AccountPage() {
  const [supabase] = useState(createClient);
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [message, setMessage] = useState("");
  const router = useRouter();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      fullName: "",
      phone: "",
      addressLine1: "",
      addressLine2: "",
      city: "",
      region: "",
      postalCode: "",
      country: "",
    },
  });

  useEffect(() => {
    let isMounted = true;

    const loadProfile = async () => {
      try {
        const {
          data: { session },
          error,
        } = await supabase.auth.getSession();

        if (error) {
          if (isMounted) setMessage("Unable to load your account details.");
          return;
        }

        if (!session) {
          router.replace("/login");
          return;
        }

        if (!isMounted) return;

        const { user } = session;
        setEmail(user.email ?? "");
        reset({
          fullName: metadataValue(user.user_metadata.full_name),
          phone: metadataValue(user.user_metadata.phone),
          addressLine1: metadataValue(user.user_metadata.address_line1),
          addressLine2: metadataValue(user.user_metadata.address_line2),
          city: metadataValue(user.user_metadata.city),
          region: metadataValue(user.user_metadata.region),
          postalCode: metadataValue(user.user_metadata.postal_code),
          country: metadataValue(user.user_metadata.country),
        });
      } catch {
        if (isMounted) setMessage("Unable to load your account details.");
      } finally {
        if (isMounted) setIsLoading(false);
      }
    };

    void loadProfile();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session) router.replace("/login");
    });

    return () => {
      isMounted = false;
      subscription.unsubscribe();
    };
  }, [reset, router, supabase]);

  const onSubmit = async (values: ProfileFormValues) => {
    setMessage("");
    setIsSaving(true);

    try {
      const { error } = await supabase.auth.updateUser({
        data: {
          full_name: values.fullName,
          phone: values.phone,
          address_line1: values.addressLine1,
          address_line2: values.addressLine2,
          city: values.city,
          region: values.region,
          postal_code: values.postalCode,
          country: values.country,
        },
      });

      if (error) {
        setMessage(error.message);
        return;
      }

      setMessage("Profile updated successfully!");
    } catch {
      setMessage("Unable to save your account details. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleSignOut = async () => {
    setMessage("");
    setIsSigningOut(true);

    try {
      const { error } = await supabase.auth.signOut();

      if (error) {
        setMessage("Unable to sign out. Please try again.");
        return;
      }

      router.replace("/login");
    } catch {
      setMessage("Unable to sign out. Please try again.");
    } finally {
      setIsSigningOut(false);
    }
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#faf8f5] px-4 py-12 sm:px-6 lg:px-8">
        <section className="mx-auto w-full max-w-4xl">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-3 text-sm font-semibold tracking-[0.2em] text-[#b7795b]">
                YOUR SHOP EASE ACCOUNT
              </p>
              <h1 className="text-3xl font-bold text-[#292522]">My Account</h1>
              <p className="mt-2 text-gray-600">
                Keep your contact and delivery information up to date.
              </p>
            </div>
            <button
              type="button"
              onClick={handleSignOut}
              disabled={isSigningOut}
              className="inline-flex items-center gap-2 rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
            >
              <LogOut size={17} />
              {isSigningOut ? "Signing out..." : "Sign out"}
            </button>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
            {isLoading ? (
              <p className="text-gray-600">Loading your account details...</p>
            ) : (
              <>
                <form
                  className="space-y-6"
                  noValidate
                  onSubmit={handleSubmit(onSubmit)}
                >
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="account-email"
                        className="mb-2 block text-sm font-medium text-gray-700"
                      >
                        Email address
                      </label>
                      <input
                        id="account-email"
                        type="email"
                        value={email}
                        readOnly
                        className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 text-gray-600"
                      />
                      <p className="mt-1 text-xs text-gray-500">
                        Your email is used to sign in and cannot be changed here.
                      </p>
                    </div>

                    {profileFields.map((field) => {
                      const error = errors[field.name];

                      return (
                        <div key={field.name}>
                          <label
                            htmlFor={field.name}
                            className="mb-2 block text-sm font-medium text-gray-700"
                          >
                            {field.label}
                            {field.name === "fullName" && (
                              <span className="text-red-600"> *</span>
                            )}
                          </label>
                          <input
                            id={field.name}
                            type={field.type ?? "text"}
                            autoComplete={field.autoComplete}
                            aria-invalid={Boolean(error)}
                            aria-describedby={
                              error ? `${field.name}-error` : undefined
                            }
                            className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-[#b7795b]"
                            {...register(field.name)}
                          />
                          {error?.message && (
                            <p
                              id={`${field.name}-error`}
                              role="alert"
                              className="mt-1 text-sm text-red-600"
                            >
                              {error.message}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  <div className="border-t border-gray-100 pt-5">
                    <div className="flex justify-end">
                      <button
                        type="submit"
                        disabled={isSaving}
                        className="rounded-lg bg-[#b7795b] px-6 py-3 font-semibold text-white transition hover:bg-[#986347] disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {isSaving ? "Saving..." : "Save Changes"}
                      </button>
                    </div>
                    {message && (
                      <p
                        role="status"
                        className={`mt-3 text-center text-sm ${
                          message.includes("successfully")
                            ? "text-green-600"
                            : "text-red-600"
                        }`}
                      >
                        {message}
                      </p>
                    )}
                  </div>
                </form>
              </>
            )}
          </div>
        </section>
      </main>
    </>
  );
}
