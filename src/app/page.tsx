"use client";

import { useEffect, useState } from "react";

import Link from "next/link";

import { RotateCcw, SearchX, X } from "lucide-react";

import { College } from "@/types/college";

import { CollegeCard } from "@/components/college/college-card";

import { useCompareStore } from "@/store/compare-store";

import { Navbar } from "@/components/navbar";

export default function HomePage() {
  const [colleges, setColleges] = useState<College[]>([]);

  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");

  const selected = useCompareStore(
    (state) => state.selected
  );

  const [location, setLocation] =
  useState("");

const [minRating, setMinRating] =
  useState("");

const [maxFees, setMaxFees] =
  useState("");

  useEffect(() => {
    async function fetchColleges() {
      try {
        const res = await fetch("/api/colleges");

        const data = await res.json();

        setColleges(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    fetchColleges();
  }, []);

  const normalizedSearch = search.trim().toLowerCase();

  const hasActiveFilters =
    search !== "" ||
    location !== "" ||
    minRating !== "" ||
    maxFees !== "";

  function clearFilters() {
    setSearch("");
    setLocation("");
    setMinRating("");
    setMaxFees("");
  }

  const filteredColleges = colleges.filter(
  (college) => {
    const matchesSearch =
      normalizedSearch === "" ||
      college.name
        .toLowerCase()
        .includes(normalizedSearch);

    const matchesLocation =
      location === "" ||
      college.location === location;

    const matchesRating =
      minRating === "" ||
      college.rating >= Number(minRating);

    const matchesFees =
      maxFees === "" ||
      college.fees <= Number(maxFees);

    return (
      matchesSearch &&
      matchesLocation &&
      matchesRating &&
      matchesFees
    );
  }
);

  if (loading) {
    return (
      <div className="p-10 text-center">
        Loading colleges...
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-background p-6">
      <div className="mx-auto max-w-7xl">
        <Navbar />
        <div className="mb-8">
          <h1 className="text-4xl font-bold">
            Discover Colleges
          </h1>

          <p className="mt-2 text-muted-foreground">
            Explore top colleges across India
          </p>

          <div className="mt-6">
            <input
              type="text"
              aria-label="Search colleges"
              placeholder="Search colleges..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              className="w-full rounded-xl border p-3 outline-none focus:ring-2"
            />
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
  <select
    aria-label="Filter by location"
    value={location}
    onChange={(e) =>
      setLocation(e.target.value)
    }
    className="rounded-xl border p-3"
  >
    <option value="">
      All Locations
    </option>

    <option value="Mumbai">
      Mumbai
    </option>

    <option value="Rajasthan">
      Rajasthan
    </option>
  </select>

  <select
    aria-label="Filter by minimum rating"
    value={minRating}
    onChange={(e) =>
      setMinRating(e.target.value)
    }
    className="rounded-xl border p-3"
  >
    <option value="">
      Minimum Rating
    </option>

    <option value="4">
      4+
    </option>

    <option value="4.5">
      4.5+
    </option>

    <option value="4.8">
      4.8+
    </option>
  </select>

  <select
    aria-label="Filter by maximum fees"
    value={maxFees}
    onChange={(e) =>
      setMaxFees(e.target.value)
    }
    className="rounded-xl border p-3"
  >
    <option value="">
      Maximum Fees
    </option>

    <option value="100000">
      Under ₹1L
    </option>

    <option value="300000">
      Under ₹3L
    </option>

    <option value="500000">
      Under ₹5L
    </option>
  </select>
</div>
          {hasActiveFilters && (
            <div className="mt-4 flex justify-stretch sm:justify-end">
              <button
                type="button"
                onClick={clearFilters}
                aria-label="Clear filters"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border bg-card px-4 py-2.5 text-sm font-medium text-foreground shadow-sm transition hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:w-auto"
              >
                <X className="h-4 w-4" aria-hidden="true" />
                Clear Filters
              </button>
            </div>
          )}
        </div>

        

        {filteredColleges.length === 0 ? (
          <section
            aria-live="polite"
            className="flex flex-col items-center justify-center rounded-3xl border bg-card px-6 py-16 text-center shadow-sm"
          >
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-muted text-muted-foreground">
              <SearchX className="h-7 w-7" aria-hidden="true" />
            </div>

            <h2 className="text-2xl font-semibold">
              No colleges found
            </h2>

            <p className="mt-2 max-w-md text-sm text-muted-foreground sm:text-base">
              We couldn&apos;t find any colleges matching your search criteria. Try adjusting your filters.
            </p>

            <button
              type="button"
              onClick={clearFilters}
              aria-label="Clear filters"
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Clear Filters
            </button>
          </section>
        ) : (
          <div className="grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredColleges.map((college) => (
              <CollegeCard
                key={college.id}
                college={college}
              />
            ))}
          </div>
        )}
      </div>

      {selected.length >= 2 && (
        <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2">
          <Link
            href={`/compare?ids=${selected.join(",")}`}
            className="rounded-full bg-black px-8 py-4 text-lg font-semibold text-white shadow-2xl transition hover:scale-105"
          >
            Compare {selected.length} Colleges
          </Link>
        </div>
      )}
    </main>
  );
}