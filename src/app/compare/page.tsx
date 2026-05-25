import { prisma } from "@/lib/prisma";

interface Props {
  searchParams: Promise<{
    ids?: string;
  }>;
}

export default async function ComparePage({
  searchParams,
}: Props) {
  const params = await searchParams;

  const ids = params.ids?.split(",") || [];

  const colleges = await prisma.college.findMany({
    where: {
      id: {
        in: ids,
      },
    },
  });

  return (
    <main className="min-h-screen p-6">
      <div className="mx-auto max-w-6xl">
        <h1 className="mb-8 text-5xl font-bold">
          Compare Colleges
        </h1>

        <div className="overflow-x-auto rounded-2xl border">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-muted">
                <th className="border p-4 text-left">
                  Feature
                </th>

                {colleges.map((college) => (
                  <th
                    key={college.id}
                    className="border p-4 text-left"
                  >
                    {college.name}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              <tr>
                <td className="border p-4 font-semibold">
                  Location
                </td>

                {colleges.map((college) => (
                  <td
                    key={college.id}
                    className="border p-4"
                  >
                    {college.location}
                  </td>
                ))}
              </tr>

              <tr>
                <td className="border p-4 font-semibold">
                  Fees
                </td>

                {colleges.map((college) => (
                  <td
                    key={college.id}
                    className="border p-4"
                  >
                    ₹{" "}
                    {college.fees.toLocaleString()}
                  </td>
                ))}
              </tr>

              <tr>
                <td className="border p-4 font-semibold">
                  Rating
                </td>

                {colleges.map((college) => (
                  <td
                    key={college.id}
                    className="border p-4"
                  >
                    ⭐ {college.rating}
                  </td>
                ))}
              </tr>

              <tr>
                <td className="border p-4 font-semibold">
                  Description
                </td>

                {colleges.map((college) => (
                  <td
                    key={college.id}
                    className="border p-4"
                  >
                    {college.description}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}