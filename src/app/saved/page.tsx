import { prisma } from "@/lib/prisma";

import { getServerSession } from "next-auth";

import { authOptions } from "@/lib/auth";

import { redirect } from "next/navigation";

import { Navbar } from "@/components/navbar";

import { CollegeCard } from "@/components/college/college-card";

import { College } from "@/types/college";

interface SavedCollegeWithCollege {
  id: string;
  userId: string;
  collegeId: string;
  college: College;
}

export default async function SavedPage() {
  const session =
    await getServerSession(authOptions);

  if (!session?.user?.email) {
    redirect("/login");
  }

  const user = await prisma.user.findUnique({
    where: {
      email: session.user.email,
    },
  });

  if (!user) {
    redirect("/login");
  }

  const savedColleges: SavedCollegeWithCollege[] =
    await prisma.savedCollege.findMany({
      where: {
        userId: user.id,
      },

      include: {
        college: true,
      },
    });

  return (
    <main className="min-h-screen bg-background p-6">
      <div className="mx-auto max-w-7xl">
        <Navbar />

        <div className="mt-10">
          <h1 className="text-5xl font-bold">
            Saved Colleges
          </h1>

          <p className="mt-2 text-muted-foreground">
            Your favorite colleges
          </p>
        </div>

        {savedColleges.length === 0 ? (
          <div className="mt-10 rounded-3xl border p-16 text-center text-lg">
            No saved colleges yet ❤️
          </div>
        ) : (
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {savedColleges.map((item) => (
              <CollegeCard
                key={item.id}
                college={item.college}
              />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}