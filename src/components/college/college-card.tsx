"use client";

import Link from "next/link";

import { College } from "@/types/college";

import { Card, CardContent } from "@/components/ui/card";

import { useCompareStore } from "@/store/compare-store";

import { useSavedStore } from "@/store/saved-store";

interface Props {
  college: College;
}

export function CollegeCard({ college }: Props) {
  const selected = useCompareStore(
    (state) => state.selected
  );

  const addCollege = useCompareStore(
    (state) => state.addCollege
  );

  const removeCollege = useCompareStore(
    (state) => state.removeCollege
  );

  const isSelected = selected.includes(college.id);

  const saved = useSavedStore(
  (state) => state.saved
);

const toggleSaved = useSavedStore(
  (state) => state.toggleSaved
);

const isSaved = saved.includes(college.id);

  return (
    <div className="flex h-full flex-col">
      <Link
        href={`/college/${college.id}`}
        className="flex-1"
      >
        <Card className="flex h-full flex-col overflow-hidden rounded-2xl transition hover:scale-[1.01] hover:shadow-xl">
          <img
            src={college.imageUrl || "/placeholder.jpg"}
            alt={college.name}
            className="h-48 w-full object-cover"
          />

          <CardContent className="flex flex-1 flex-col p-5">
           <div className="flex items-center justify-between">
  <h2 className="text-xl font-semibold">
    {college.name}
  </h2>

  <div className="flex items-center gap-2">
    <button
      onClick={(e) => {
        e.preventDefault();
        toggleSaved(college.id);
      }}
      className={`rounded-full px-3 py-1 text-sm font-medium transition ${
        isSaved
          ? "bg-pink-500 text-white"
          : "bg-gray-200"
      }`}
    >
      {isSaved ? "♥" : "♡"}
    </button>

    <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-700">
      ⭐ {college.rating}
    </span>
  </div>
</div>
            <p className="mt-3 text-sm text-muted-foreground">
              📍 {college.location}
            </p>

            <p className="mt-3 line-clamp-2 text-sm text-muted-foreground">
              {college.description}
            </p>

            <div className="mt-auto pt-6">
              <p className="text-lg font-bold">
                ₹ {college.fees.toLocaleString()}
              </p>

              <p className="text-sm text-muted-foreground">
                Total Fees
              </p>
            </div>
          </CardContent>
        </Card>
      </Link>

      <button
        onClick={() => {
          if (isSelected) {
            removeCollege(college.id);
          } else {
            addCollege(college.id);
          }
        }}
        className={`mt-3 w-full rounded-xl px-4 py-3 font-medium transition ${
          isSelected
            ? "bg-red-500 text-white"
            : "bg-black text-white"
        }`}
      >
        {isSelected
          ? "Remove from Compare"
          : "Add to Compare"}
      </button>
    </div>
  );
}