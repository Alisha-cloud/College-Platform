import { prisma } from "@/lib/prisma";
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
    <main className="min-h-screen p-6">
      <div className="mx-auto max-w-5xl">
        <img
  src={college.imageUrl || "/placeholder.jpg"}
  alt={college.name}
  className="h-[400px] w-full rounded-3xl object-cover"
/>

        <div className="mt-8 space-y-6">
          <div className="flex items-center justify-between">
            <h1 className="text-5xl font-bold">
              {college.name}
            </h1>

            <div className="rounded-full bg-green-100 px-4 py-2 font-semibold text-green-700">
              ⭐ {college.rating}
            </div>
          </div>

          <p className="text-lg text-muted-foreground">
            📍 {college.location}
          </p>

          <div className="rounded-2xl border p-6">
            <h2 className="mb-3 text-2xl font-semibold">
              About College
            </h2>

            <p className="leading-8 text-muted-foreground">
              {college.description}
            </p>
          </div>

          <div className="rounded-2xl border p-6">
            <h2 className="mb-3 text-2xl font-semibold">
              Fees
            </h2>

            <p className="text-3xl font-bold">
              ₹ {college.fees.toLocaleString()}
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}