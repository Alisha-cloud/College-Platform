import { prisma } from "@/lib/prisma";
import { Navbar } from "@/components/navbar";

import { notFound } from "next/navigation";

interface Props {
  params: Promise<{
    id: string;
  }>;
}

export default async function CollegeDetailPage({
  params,
}: Props) {
  const { id } = await params;

  const college = await prisma.college.findUnique({
    where: {
      id,
    },
  });

  if (!college) {
    return notFound();
  }
  

  return (
    <main className="min-h-screen bg-background p-6">
      <div className="mx-auto max-w-6xl">
        <Navbar />
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <img
              src={
                college.imageUrl ||
                "/placeholder.jpg"
              }
              alt={college.name}
              className="h-[320px] w-full rounded-3xl object-cover shadow-xl"
            />
          </div>

          <div className="flex flex-col justify-center">
            <div className="mb-4 flex items-center gap-3">
              <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700">
                ⭐ {college.rating}
              </span>

              <span className="rounded-full bg-gray-100 px-4 py-2 text-sm font-medium">
                📍 {college.location}
              </span>
            </div>

            <h1 className="text-5xl font-bold leading-tight">
              {college.name}
            </h1>

            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              {college.description}
            </p>

            <div className="mt-8 flex items-center gap-4">
              <button className="rounded-2xl bg-black px-6 py-4 font-semibold text-white transition hover:scale-105">
                Apply Now
              </button>

              <button className="rounded-2xl border px-6 py-4 font-semibold transition hover:bg-muted">
                Download Brochure
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <div className="rounded-3xl border bg-card p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
            <p className="text-sm text-muted-foreground">
              Total Fees
            </p>

            <h2 className="mt-2 text-3xl font-bold">
              ₹{" "}
              {college.fees.toLocaleString("en-IN")}
            </h2>
          </div>

          <div className="rounded-3xl border bg-card p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
            <p className="text-sm text-muted-foreground">
              Placement Rating
            </p>

            <h2 className="mt-2 text-3xl font-bold">
              {college.rating}/5
            </h2>
          </div>

          <div className="rounded-3xl border bg-card p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
            <p className="text-sm text-muted-foreground">
              Location
            </p>

            <h2 className="mt-2 text-3sxl font-bold">
              {college.location}
            </h2>
          </div>
        </div>

        <div className="mt-12 rounded-3xl border bg-card p-8 shadow-sm">
          <h2 className="text-3xl font-bold">
            About College
          </h2>

          <p className="mt-6 leading-8 text-muted-foreground">
            {college.description}
          </p>
        </div>
      </div>
    </main>
  );
}