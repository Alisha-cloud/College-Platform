"use client";

import { Navbar } from "@/components/navbar";

import { useSavedStore } from "@/store/saved-store";

import { CollegeCard } from "@/components/college/college-card";

import { College } from "@/types/college";

import { useEffect, useState } from "react";

export default function SavedPage() {
  const saved = useSavedStore(
    (state) => state.saved
  );

  const [colleges, setColleges] = useState<
    College[]
  >([]);

  useEffect(() => {
    async function fetchColleges() {
      const res = await fetch("/api/colleges");

      const data = await res.json();

      setColleges(
        data.filter((college: College) =>
          saved.includes(college.id)
        )
      );
    }

    fetchColleges();
  }, [saved]);

  return (
    <main className="min-h-screen p-6">
      <div className="mx-auto max-w-7xl">
        <Navbar />

        <div className="mb-8">
          <h1 className="text-5xl font-bold">
            Saved Colleges
          </h1>

          <p className="mt-2 text-muted-foreground">
            Your favorite colleges
          </p>
        </div>

        {colleges.length === 0 ? (
          <div className="rounded-2xl border p-10 text-center">
            No saved colleges yet ❤️
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {colleges.map((college) => (
              <CollegeCard
                key={college.id}
                college={college}
              />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}