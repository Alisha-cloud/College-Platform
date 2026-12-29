import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Briefcase,
  Building2,
  CheckCircle2,
  Clock,
  Compass,
  IndianRupee,
  MapPin,
  MessageSquare,
  Star,
  TrendingUp,
  Trophy,
} from "lucide-react";

import { prisma } from "@/lib/prisma";
import { Navbar } from "@/components/navbar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { College } from "@/types/college";

interface CourseItem {
  id: string;
  name: string;
  duration: string;
  collegeId: string;
}

interface PlacementItem {
  id: string;
  averageSalary: number;
  highestSalary: number;
  recruiters: string;
  collegeId: string;
}

interface ReviewItem {
  id: string;
  content: string;
  rating: number;
  collegeId: string;
}

interface CollegeDetails extends College {
  courses: CourseItem[];
  placements: PlacementItem | null;
  reviews: ReviewItem[];
}

type RelatedCollege = Pick<
  College,
  "id" | "name" | "location" | "rating" | "fees" | "imageUrl"
>;

const MAX_RELATED_COLLEGES = 3;

interface Props {
  params: Promise<{
    id: string;
  }>;
}

const inrCurrencyFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

function formatPackage(value?: number | null): string | null {
  if (typeof value !== "number" || !Number.isFinite(value) || value <= 0) {
    return null;
  }

  // Values >= 10,000 are treated as raw INR amounts; smaller values are LPA
  // (matching prisma/seed.ts and src/app/compare/page.tsx).
  if (value >= 10000) {
    return inrCurrencyFormatter.format(value);
  }

  return `₹${value.toLocaleString("en-IN", {
    maximumFractionDigits: 2,
  })} LPA`;
}

function parseListText(value?: string | null): string[] {
  if (!value) {
    return [];
  }

  return value
    .split(/[\n,]+/)
    .map((item) => item.trim())
    .filter(Boolean);
}

export default async function CollegeDetailPage({ params }: Props) {
  const { id } = await params;

  const college: CollegeDetails | null = await prisma.college.findUnique({
    where: {
      id,
    },
    include: {
      courses: {
        orderBy: {
          name: "asc",
        },
      },
      placements: true,
      reviews: {
        orderBy: {
          rating: "desc",
        },
      },
    },
  });

  if (!college) {
    return notFound();
  }

  const relatedSelect = {
    id: true,
    name: true,
    location: true,
    rating: true,
    fees: true,
    imageUrl: true,
  } as const;

  const relatedOrderBy = [
    { rating: "desc" as const },
    { name: "asc" as const },
    { id: "asc" as const },
  ];

  // Prioritize colleges in the same location, excluding the current college.
  const sameLocationColleges: RelatedCollege[] = await prisma.college.findMany({
    where: {
      id: {
        not: college.id,
      },
      location: college.location,
    },
    select: relatedSelect,
    orderBy: relatedOrderBy,
    take: MAX_RELATED_COLLEGES,
  });

  const remainingSlots = MAX_RELATED_COLLEGES - sameLocationColleges.length;

  // Fill any remaining slots with other colleges, excluding current & already selected IDs.
  const fallbackColleges: RelatedCollege[] =
    remainingSlots > 0
      ? await prisma.college.findMany({
          where: {
            id: {
              notIn: [
                college.id,
                ...sameLocationColleges.map((item) => item.id),
              ],
            },
          },
          select: relatedSelect,
          orderBy: relatedOrderBy,
          take: remainingSlots,
        })
      : [];

  const relatedColleges: RelatedCollege[] = [
    ...sameLocationColleges,
    ...fallbackColleges,
  ];

  // Single source of truth: prefer the dedicated Placement relation and fall
  // back to summary package fields stored directly on College.
  const averagePackageLabel =
    formatPackage(college.placements?.averageSalary) ??
    formatPackage(college.averagePackage);
  const highestPackageLabel =
    formatPackage(college.placements?.highestSalary) ??
    formatPackage(college.highestPackage);
  const recruiters = parseListText(college.placements?.recruiters);
  const hasPlacementData = Boolean(
    averagePackageLabel || highestPackageLabel || recruiters.length > 0
  );

  const pros = parseListText(college.pros);
  const cons = parseListText(college.cons);

  const averageReviewRating =
    college.reviews.length > 0
      ? college.reviews.reduce((sum, review) => sum + review.rating, 0) /
        college.reviews.length
      : null;

  return (
    <main className="min-h-screen bg-background p-4 sm:p-6">
      <div className="mx-auto max-w-6xl">
        <Navbar />

        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-2 rounded-xl border bg-card px-4 py-2 text-sm font-medium text-foreground transition hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Colleges
        </Link>

        {/* College Overview Header */}
        <header className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <img
              src={college.imageUrl || "/placeholder.jpg"}
              alt={college.name}
              className="h-64 w-full rounded-3xl border object-cover shadow-md sm:h-[340px]"
            />
          </div>

          <div className="flex flex-col justify-center">
            <div className="mb-4 flex flex-wrap items-center gap-2.5">
              <Badge
                variant="outline"
                className="rounded-full border border-green-200 bg-green-100 px-3.5 py-1.5 text-sm font-semibold normal-case tracking-normal text-green-800 dark:border-green-900 dark:bg-green-950/60 dark:text-green-300"
              >
                <Star className="h-4 w-4 fill-current" aria-hidden="true" />
                {college.rating}
              </Badge>

              <Badge
                variant="outline"
                className="rounded-full border bg-muted px-3.5 py-1.5 text-sm font-medium normal-case tracking-normal text-foreground"
              >
                <MapPin className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                {college.location}
              </Badge>

              {college.ranking != null && (
                <Badge
                  variant="outline"
                  className="rounded-full border border-amber-200 bg-amber-100 px-3.5 py-1.5 text-sm font-semibold normal-case tracking-normal text-amber-800 dark:border-amber-900 dark:bg-amber-950/60 dark:text-amber-300"
                >
                  <Trophy className="h-4 w-4" aria-hidden="true" />
                  Rank #{college.ranking}
                </Badge>
              )}
            </div>

            <h1 className="text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
              {college.name}
            </h1>

            <p className="mt-5 text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
              {college.description}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                className="rounded-2xl bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:text-base"
              >
                Apply Now
              </button>

              <button
                type="button"
                className="rounded-2xl border bg-card px-6 py-3.5 text-sm font-semibold text-foreground transition hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:text-base"
              >
                Download Brochure
              </button>
            </div>
          </div>
        </header>

        {/* Key Snapshot */}
        <section
          aria-label="College key facts"
          className={`mt-10 grid gap-4 sm:grid-cols-2 ${
            college.ranking != null ? "lg:grid-cols-4" : "lg:grid-cols-3"
          }`}
        >
          <Card className="rounded-3xl border bg-card py-6 shadow-sm ring-0">
            <CardContent className="px-6">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <IndianRupee className="h-4 w-4" aria-hidden="true" />
                Total Fees
              </div>
              <p className="mt-2 text-2xl font-bold sm:text-3xl">
                {inrCurrencyFormatter.format(college.fees)}
              </p>
            </CardContent>
          </Card>

          <Card className="rounded-3xl border bg-card py-6 shadow-sm ring-0">
            <CardContent className="px-6">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Star className="h-4 w-4" aria-hidden="true" />
                Overall Rating
              </div>
              <p className="mt-2 text-2xl font-bold sm:text-3xl">
                {college.rating} / 5
              </p>
            </CardContent>
          </Card>

          <Card className="rounded-3xl border bg-card py-6 shadow-sm ring-0">
            <CardContent className="px-6">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                Location
              </div>
              <p className="mt-2 text-2xl font-bold sm:text-3xl">
                {college.location}
              </p>
            </CardContent>
          </Card>

          {college.ranking != null && (
            <Card className="rounded-3xl border bg-card py-6 shadow-sm ring-0">
              <CardContent className="px-6">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Trophy className="h-4 w-4" aria-hidden="true" />
                  Ranking
                </div>
                <p className="mt-2 text-2xl font-bold sm:text-3xl">
                  #{college.ranking}
                </p>
              </CardContent>
            </Card>
          )}
        </section>

        {/* Placement Insights */}
        <section
          aria-labelledby="placement-insights-heading"
          className="mt-12"
        >
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-muted text-foreground">
              <Briefcase className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2
                id="placement-insights-heading"
                className="text-2xl font-bold sm:text-3xl"
              >
                Placement Insights
              </h2>
              <p className="text-sm text-muted-foreground">
                Salary packages and top hiring partners
              </p>
            </div>
          </div>

          {!hasPlacementData ? (
            <Card className="rounded-3xl border bg-card py-12 text-center shadow-sm ring-0">
              <CardContent className="flex flex-col items-center px-6">
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-muted text-muted-foreground">
                  <Briefcase className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold">
                  Placement details unavailable
                </h3>
                <p className="mt-1 max-w-md text-sm text-muted-foreground">
                  Placement statistics and recruiter information haven&apos;t been added for this college yet.
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-5">
              {(averagePackageLabel || highestPackageLabel) && (
                <div className="grid gap-5 sm:grid-cols-2">
                  <Card className="rounded-3xl border bg-card py-6 shadow-sm ring-0">
                    <CardContent className="px-6">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <TrendingUp className="h-4 w-4" aria-hidden="true" />
                        Average Package
                      </div>
                      <p className="mt-2 text-2xl font-bold sm:text-3xl">
                        {averagePackageLabel ?? "Not available"}
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="rounded-3xl border bg-card py-6 shadow-sm ring-0">
                    <CardContent className="px-6">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Trophy className="h-4 w-4" aria-hidden="true" />
                        Highest Package
                      </div>
                      <p className="mt-2 text-2xl font-bold sm:text-3xl">
                        {highestPackageLabel ?? "Not available"}
                      </p>
                    </CardContent>
                  </Card>
                </div>
              )}

              <Card className="rounded-3xl border bg-card py-6 shadow-sm ring-0">
                <CardContent className="px-6">
                  <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                    <Building2 className="h-4 w-4" aria-hidden="true" />
                    Recruiters
                  </div>

                  {recruiters.length > 0 ? (
                    <ul className="mt-4 flex flex-wrap gap-2.5">
                      {recruiters.map((recruiter) => (
                        <li key={recruiter}>
                          <Badge
                            variant="outline"
                            className="rounded-full border bg-muted px-3.5 py-1.5 text-sm font-medium normal-case tracking-normal text-foreground"
                          >
                            {recruiter}
                          </Badge>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-2 text-sm text-muted-foreground">
                      Recruiter details haven&apos;t been added for this college yet.
                    </p>
                  )}
                </CardContent>
              </Card>
            </div>
          )}
        </section>

        {/* Courses Offered */}
        <section aria-labelledby="courses-offered-heading" className="mt-12">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-muted text-foreground">
                <BookOpen className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h2
                  id="courses-offered-heading"
                  className="text-2xl font-bold sm:text-3xl"
                >
                  Courses Offered
                </h2>
                <p className="text-sm text-muted-foreground">
                  Programs available at {college.name}
                </p>
              </div>
            </div>

            {college.courses.length > 0 && (
              <Badge
                variant="outline"
                className="rounded-full border bg-muted px-3.5 py-1 text-sm font-medium normal-case tracking-normal text-foreground"
              >
                {college.courses.length}{" "}
                {college.courses.length === 1 ? "course" : "courses"}
              </Badge>
            )}
          </div>

          {college.courses.length === 0 ? (
            <Card className="rounded-3xl border bg-card py-12 text-center shadow-sm ring-0">
              <CardContent className="flex flex-col items-center px-6">
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-muted text-muted-foreground">
                  <BookOpen className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold">No courses listed yet</h3>
                <p className="mt-1 max-w-md text-sm text-muted-foreground">
                  Course information for this college hasn&apos;t been added yet.
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {college.courses.map((course) => (
                <Card
                  key={course.id}
                  className="rounded-3xl border bg-card py-5 shadow-sm ring-0"
                >
                  <CardContent className="px-6">
                    <h3 className="text-lg font-semibold leading-snug">
                      {course.name}
                    </h3>
                    <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-muted-foreground">
                      <Clock className="h-4 w-4" aria-hidden="true" />
                      {course.duration}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </section>

        {/* Pros and Cons */}
        <section aria-labelledby="pros-cons-heading" className="mt-12">
          <h2 id="pros-cons-heading" className="mb-5 text-2xl font-bold sm:text-3xl">
            Strengths &amp; Considerations
          </h2>

          <div className="grid gap-6 md:grid-cols-2">
            <Card className="rounded-3xl border border-green-200 bg-green-50/70 py-6 shadow-sm ring-0 dark:border-green-900/60 dark:bg-green-950/30">
              <CardContent className="px-6">
                <div className="flex items-center gap-2.5 text-green-800 dark:text-green-300">
                  <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                  <h3 className="text-xl font-semibold">Pros</h3>
                </div>

                {pros.length > 0 ? (
                  <ul className="mt-4 space-y-2.5 text-sm leading-6 text-green-900 dark:text-green-100 sm:text-base">
                    {pros.map((pro, index) => (
                      <li key={`${pro}-${index}`} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="mt-1 h-4 w-4 shrink-0 text-green-700 dark:text-green-400"
                          aria-hidden="true"
                        />
                        <span>{pro}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-4 text-sm text-green-900/80 dark:text-green-200/80">
                    No strengths have been listed for this college yet.
                  </p>
                )}
              </CardContent>
            </Card>

            <Card className="rounded-3xl border border-red-200 bg-red-50/70 py-6 shadow-sm ring-0 dark:border-red-900/60 dark:bg-red-950/30">
              <CardContent className="px-6">
                <div className="flex items-center gap-2.5 text-red-800 dark:text-red-300">
                  <AlertCircle className="h-5 w-5" aria-hidden="true" />
                  <h3 className="text-xl font-semibold">Cons</h3>
                </div>

                {cons.length > 0 ? (
                  <ul className="mt-4 space-y-2.5 text-sm leading-6 text-red-900 dark:text-red-100 sm:text-base">
                    {cons.map((con, index) => (
                      <li key={`${con}-${index}`} className="flex items-start gap-2.5">
                        <AlertCircle
                          className="mt-1 h-4 w-4 shrink-0 text-red-700 dark:text-red-400"
                          aria-hidden="true"
                        />
                        <span>{con}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-4 text-sm text-red-900/80 dark:text-red-200/80">
                    No drawbacks have been listed for this college yet.
                  </p>
                )}
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Student Reviews */}
        <section aria-labelledby="student-reviews-heading" className="mt-12">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-muted text-foreground">
                <MessageSquare className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h2
                  id="student-reviews-heading"
                  className="text-2xl font-bold sm:text-3xl"
                >
                  Student Reviews
                </h2>
                <p className="text-sm text-muted-foreground">
                  Feedback submitted for {college.name}
                </p>
              </div>
            </div>

            {college.reviews.length > 0 && averageReviewRating !== null && (
              <Badge
                variant="outline"
                className="rounded-full border bg-muted px-3.5 py-1 text-sm font-medium normal-case tracking-normal text-foreground"
              >
                <Star className="h-3.5 w-3.5 fill-current text-amber-500" aria-hidden="true" />
                {averageReviewRating.toFixed(1)} avg ({college.reviews.length}{" "}
                {college.reviews.length === 1 ? "review" : "reviews"})
              </Badge>
            )}
          </div>

          {college.reviews.length === 0 ? (
            <Card className="rounded-3xl border bg-card py-12 text-center shadow-sm ring-0">
              <CardContent className="flex flex-col items-center px-6">
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-muted text-muted-foreground">
                  <MessageSquare className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold">No student reviews yet</h3>
                <p className="mt-1 max-w-md text-sm text-muted-foreground">
                  Student reviews haven&apos;t been added for this college yet.
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {college.reviews.map((review) => {
                const filledStars = Math.min(5, Math.max(0, Math.round(review.rating)));

                return (
                  <article key={review.id}>
                    <Card className="h-full rounded-3xl border bg-card py-6 shadow-sm ring-0">
                      <CardContent className="px-6">
                        <div className="flex items-center justify-between gap-2">
                          <div
                            className="flex items-center gap-1"
                            aria-label={`${review.rating} out of 5 stars`}
                          >
                            {[1, 2, 3, 4, 5].map((starNumber) => (
                              <Star
                                key={starNumber}
                                className={`h-4 w-4 ${
                                  starNumber <= filledStars
                                    ? "fill-amber-500 text-amber-500"
                                    : "text-muted-foreground/40"
                                }`}
                                aria-hidden="true"
                              />
                            ))}
                          </div>

                          <span className="text-sm font-semibold text-foreground">
                            {review.rating} / 5
                          </span>
                        </div>

                        <p className="mt-4 text-sm leading-6 text-muted-foreground sm:text-base">
                          {review.content}
                        </p>
                      </CardContent>
                    </Card>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* Related Colleges */}
        <section
          aria-labelledby="related-colleges-heading"
          className="mt-12 pb-6"
        >
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-muted text-foreground">
              <Compass className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2
                id="related-colleges-heading"
                className="text-2xl font-bold sm:text-3xl"
              >
                Related Colleges
              </h2>
              <p className="text-sm text-muted-foreground">
                Other colleges to explore based on location and rating
              </p>
            </div>
          </div>

          {relatedColleges.length === 0 ? (
            <Card className="rounded-3xl border bg-card py-12 text-center shadow-sm ring-0">
              <CardContent className="flex flex-col items-center px-6">
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-muted text-muted-foreground">
                  <Compass className="h-6 w-6" aria-hidden="true" />
                </div>
                <p className="text-base font-medium text-muted-foreground">
                  No related colleges available yet.
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedColleges.map((relatedCollege) => (
                <Card
                  key={relatedCollege.id}
                  className="flex h-full flex-col gap-0 overflow-hidden rounded-3xl border bg-card py-0 shadow-sm ring-0 transition hover:-translate-y-0.5 hover:shadow-lg"
                >
                  <img
                    src={relatedCollege.imageUrl || "/placeholder.jpg"}
                    alt={relatedCollege.name}
                    className="h-44 w-full object-cover"
                  />

                  <CardContent className="flex flex-1 flex-col p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Badge
                        variant="outline"
                        className="rounded-full border border-green-200 bg-green-100 px-3 py-1 text-xs font-semibold normal-case tracking-normal text-green-800 dark:border-green-900 dark:bg-green-950/60 dark:text-green-300"
                      >
                        <Star
                          className="h-3.5 w-3.5 fill-current"
                          aria-hidden="true"
                        />
                        {relatedCollege.rating}
                      </Badge>

                      <span className="inline-flex items-center gap-1 text-sm text-muted-foreground">
                        <MapPin className="h-4 w-4" aria-hidden="true" />
                        {relatedCollege.location}
                      </span>
                    </div>

                    <h3 className="mt-3 text-xl font-semibold leading-snug">
                      {relatedCollege.name}
                    </h3>

                    <div className="mt-auto pt-5">
                      <p className="text-xs text-muted-foreground">
                        Total Fees
                      </p>
                      <p className="text-lg font-bold">
                        {inrCurrencyFormatter.format(relatedCollege.fees)}
                      </p>

                      <Link
                        href={`/college/${relatedCollege.id}`}
                        aria-label={`View College: ${relatedCollege.name}`}
                        className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        View College
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
