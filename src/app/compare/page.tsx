import { prisma } from "@/lib/prisma";

import { Navbar } from "@/components/navbar";

import { College } from "@/types/college";

interface Props {
  searchParams: Promise<{
    ids?: string;
  }>;
}

export default async function ComparePage({
  searchParams,
}: Props) {
  const params = await searchParams;

  const ids =
    params.ids?.split(",") || [];

  const colleges: College[] =
    await prisma.college.findMany({
      where: {
        id: {
          in: ids,
        },
      },
    });

  return (
    <main className="min-h-screen bg-background p-6">
      <div className="mx-auto max-w-7xl">
        <Navbar />

        <div className="mb-10 mt-8">
          <h1 className="text-5xl font-bold">
            Compare Colleges
          </h1>

          <p className="mt-2 text-muted-foreground">
            Compare colleges side by side
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {colleges.map((college) => (
            <div
              key={college.id}
              className="rounded-3xl border bg-card p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
            >
              <img
                src={
                  college.imageUrl ||
                  "/placeholder.jpg"
                }
                alt={college.name}
                className="h-48 w-full rounded-2xl object-cover"
              />

              <div className="mt-5">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold">
                    {college.name}
                  </h2>

                  <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-700">
                    ⭐ {college.rating}
                  </span>
                </div>

                <p className="mt-2 text-muted-foreground">
                  📍 {college.location}
                </p>
              </div>

              <div className="mt-6 grid gap-4">
                <div className="rounded-2xl bg-muted p-4">
                  <p className="text-sm text-muted-foreground">
                    Fees
                  </p>

                  <h3 className="mt-1 text-2xl font-bold">
                    ₹{" "}
                    {college.fees.toLocaleString(
                      "en-IN"
                    )}
                  </h3>
                </div>

                <div className="rounded-2xl bg-muted p-4">
                  <p className="text-sm text-muted-foreground">
                    Average Package
                  </p>

                  <h3 className="mt-1 text-2xl font-bold">
                    ₹{" "}
                    {
                      college.averagePackage
                    }{" "}
                    LPA
                  </h3>
                </div>

                <div className="rounded-2xl bg-muted p-4">
                  <p className="text-sm text-muted-foreground">
                    Highest Package
                  </p>

                  <h3 className="mt-1 text-2xl font-bold">
                    ₹{" "}
                    {
                      college.highestPackage
                    }{" "}
                    LPA
                  </h3>
                </div>

                <div className="rounded-2xl bg-muted p-4">
                  <p className="text-sm text-muted-foreground">
                    Ranking
                  </p>

                  <h3 className="mt-1 text-2xl font-bold">
                    #{college.ranking}
                  </h3>
                </div>
              </div>

              <div className="mt-6">
                <div className="rounded-2xl border border-green-200 bg-green-50 p-4">
                  <p className="font-semibold text-green-700">
                    Pros
                  </p>

                  <p className="mt-2 text-sm text-green-800">
                    {college.pros}
                  </p>
                </div>

                <div className="mt-4 rounded-2xl border border-red-200 bg-red-50 p-4">
                  <p className="font-semibold text-red-700">
                    Cons
                  </p>

                  <p className="mt-2 text-sm text-red-800">
                    {college.cons}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}