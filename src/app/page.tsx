"use client";

import { useEffect, useState } from "react";

import Link from "next/link";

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

  const filteredColleges = colleges.filter(
  (college) => {
    const matchesSearch =
      college.name
        .toLowerCase()
        .includes(search.toLowerCase());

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
        </div>

        

        <div className="grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredColleges.map((college) => (
            <CollegeCard
              key={college.id}
              college={college}
            />
          ))}
        </div>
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