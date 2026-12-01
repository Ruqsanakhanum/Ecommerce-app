"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { UserRound } from "lucide-react";
import { createClient } from "../../utils/supabase/client";
import type { User } from "@supabase/supabase-js";

export default function AccountMenu() {
  const [supabase] = useState(createClient);
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const router = useRouter();

  useEffect(() => {
    let isMounted = true;

    const getSession = async () => {
      try {
        const {
          data: { session },
          error,
        } = await supabase.auth.getSession();

        if (error) {
          if (isMounted) {
            setErrorMessage("Unable to check your sign-in. Refresh and try again.");
          }
          return;
        }

        if (isMounted) {
          setUser(session?.user ?? null);
          setErrorMessage("");
        }
      } catch {
        if (isMounted) {
          setErrorMessage("Unable to check your sign-in. Refresh and try again.");
        }
      } finally {
        if (isMounted) setIsLoading(false);
      }
    };

    void getSession();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      setErrorMessage("");
      setIsLoading(false);
    });

    return () => {
      isMounted = false;
      subscription.unsubscribe();
    };
  }, [supabase]);

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => router.push(user ? "/account" : "/login")}
        disabled={isLoading}
        aria-label="Account"
        title={user ? "My Account" : "Login"}
      >
        <UserRound size={21} />
      </button>
      {errorMessage && (
        <span
          role="alert"
          className="absolute right-0 top-full z-[60] mt-2 w-56 rounded-lg bg-white p-2 text-xs text-red-600 shadow-lg"
        >
          {errorMessage}
        </span>
      )}
    </div>
  );
}
