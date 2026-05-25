"use client";

import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";

import {
  signOut,
  useSession,
} from "next-auth/react";

export function Navbar() {
  const { data: session } =
    useSession();

  return (
    <nav className="mb-8 flex items-center justify-between rounded-2xl border bg-card px-6 py-4 shadow-sm">
      <Link
        href="/"
        className="text-2xl font-bold"
      >
        CollegeHub
      </Link>

      <div className="flex items-center gap-4">
        <ThemeToggle />
        {session?.user ? (
          <>
            <p className="text-sm text-muted-foreground">
              {session.user.email}
            </p>
            <Link
  href="/saved"
  className="rounded-xl border px-4 py-2 text-sm font-medium transition hover:bg-muted"
>
  Saved
</Link>
            <button
              onClick={() =>
                signOut()
              }
              className="rounded-xl bg-black px-4 py-2 text-white"
            >
              Logout
            </button>
            
          </>
        ) : (
          <>
            <Link
              href="/login"
              className="rounded-xl border px-4 py-2"
            >
              Login
            </Link>

            <Link
              href="/signup"
              className="rounded-xl bg-black px-4 py-2 text-white"
            >
              Signup
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}