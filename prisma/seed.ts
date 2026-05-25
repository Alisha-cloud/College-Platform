import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.savedCollege.deleteMany();
  await prisma.college.deleteMany();

  await prisma.college.createMany({
    data: [
      {
        name: "IIT Bombay",
        location: "Mumbai",
        fees: 220000,
        rating: 4.9,

        description:
          "Top engineering institute known for placements and research.",

        imageUrl:
          "https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=1200&auto=format&fit=crop",

        averagePackage: 28,
        highestPackage: 65,
        ranking: 1,

        pros:
          "Excellent placements, strong alumni network, top faculty",

        cons:
          "Very competitive admission process",
      },

      {
        name: "VJTI Mumbai",
        location: "Mumbai",
        fees: 85000,
        rating: 4.6,

        description:
          "Government engineering college with strong academics.",

        imageUrl:
          "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?q=80&w=1200&auto=format&fit=crop",

        averagePackage: 12,
        highestPackage: 32,
        ranking: 8,

        pros:
          "Affordable fees, strong academics, Mumbai location",

        cons:
          "Smaller campus compared to IITs",
      },

      {
        name: "BITS Pilani",
        location: "Rajasthan",
        fees: 450000,
        rating: 4.8,

        description:
          "Premier private engineering institute in India.",

        imageUrl:
          "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=1200&auto=format&fit=crop",

        averagePackage: 22,
        highestPackage: 45,
        ranking: 3,

        pros:
          "Flexible curriculum, startup culture, modern campus",

        cons:
          "Higher tuition fees",
      },
    ],
  });

  console.log("Seeded successfully");
}

main()
  .catch((e) => {
    console.error(e);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });