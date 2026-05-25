"use client";

import Link from "next/link";

import { useState } from "react";

import { College } from "@/types/college";

import { Card, CardContent } from "@/components/ui/card";

import { useCompareStore } from "@/store/compare-store";

import { Heart } from "lucide-react";

import { useSession } from "next-auth/react";

import { useRouter } from "next/navigation";

import { toast } from "sonner";

interface Props {
  college: College;
}

export function CollegeCard({
  college,
}: Props) {
  const selected = useCompareStore(
    (state) => state.selected
  );

  const addCollege = useCompareStore(
    (state) => state.addCollege
  );

  const removeCollege = useCompareStore(
    (state) => state.removeCollege
  );

  const isSelected = selected.includes(
    college.id
  );

  const { data: session } =
    useSession();

  const router = useRouter();

  const [saved, setSaved] =
    useState(false);

  async function handleSave(
    e: React.MouseEvent
  ) {
    e.preventDefault();

    if (!session) {
      router.push("/login");
      return;
    }

    try {
      const res = await fetch(
        "/api/save-college",
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({
            collegeId: college.id,
          }),
        }
      );

      const data = await res.json();

setSaved(data.saved);

if (data.saved) {
  toast.success("College saved ❤️");
} else {
  toast.error("Removed from saved");
}

router.refresh();
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <div className="flex h-full flex-col">
      <Link
        href={`/college/${college.id}`}
        className="flex-1"
      >
        <Card className="flex h-full flex-col overflow-hidden rounded-2xl transition hover:scale-[1.01] hover:shadow-xl">
          <img
            src={
              college.imageUrl ||
              "/placeholder.jpg"
            }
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
                  onClick={handleSave}
                  className={`rounded-full p-2 transition-all duration-300 hover:scale-110 active:scale-95 ${
  saved
    ? "bg-red-500 text-white"
    : "bg-gray-100"
}`}
                >
                  <Heart className="h-5 w-5" />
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
                ₹{" "}
                {college.fees.toLocaleString("en-IN")}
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