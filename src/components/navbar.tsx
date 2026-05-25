"use client";

import Link from "next/link";

import { useSavedStore } from "@/store/saved-store";

export function Navbar() {
  const saved = useSavedStore(
    (state) => state.saved
  );

  return (
    <nav className="mb-10 flex items-center justify-between">
      <Link
        href="/"
        className="text-3xl font-bold"
      >
        CollegeFinder
      </Link>

      <div className="flex items-center gap-4">
        <Link
          href="/"
          className="text-sm font-medium"
        >
          Home
        </Link>

        <Link
          href="/saved"
          className="rounded-full bg-black px-4 py-2 text-sm font-medium text-white"
        >
          Saved ({saved.length})
        </Link>
      </div>
    </nav>
  );
}