import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Search } from "lucide-react";
import { PageHero, SiteLayout } from "@/components/layout/SiteLayout";
import { CourseCard, type CourseCardData } from "@/components/site/CourseCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { coursesQuery } from "@/lib/queries";

export const Route = createFileRoute("/courses/")({
  head: () => ({
    meta: [
      { title: "Courses & Bootcamps — Tamkeen" },
      {
        name: "description",
        content:
          "Browse Tamkeen's fully funded training tracks in development, design, marketing, data, freelancing and e-commerce.",
      },
      { property: "og:title", content: "Courses & Bootcamps — Tamkeen" },
      {
        property: "og:description",
        content: "Fully funded training tracks with live mentorship and portfolio projects.",
      },
    ],
  }),
  component: CoursesPage,
});

const levels = ["All levels", "Beginner", "Intermediate", "Advanced"];

function CoursesPage() {
  const { data, isLoading } = useQuery(coursesQuery());
  const [q, setQ] = useState("");
  const [category, setCategory] = useState("All");
  const [level, setLevel] = useState("All levels");

  const courses = (data ?? []) as CourseCardData[];
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(courses.map((c) => c.category)))],
    [courses],
  );

  const filtered = courses.filter((c) => {
    const matchesQuery =
      !q.trim() ||
      c.title.toLowerCase().includes(q.toLowerCase()) ||
      c.short_description.toLowerCase().includes(q.toLowerCase());
    const matchesCategory = category === "All" || c.category === category;
    const matchesLevel = level === "All levels" || c.level === level;
    return matchesQuery && matchesCategory && matchesLevel;
  });

  return (
    <SiteLayout>
      <PageHero
        eyebrow="Programmes"
        title="Every Tamkeen track, completely free"
        subtitle="Twelve industry-designed programmes with live mentorship, portfolio projects and verifiable certification."
      />
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
          <div className="relative">
            <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              maxLength={100}
              placeholder="Search courses…"
              aria-label="Search courses"
              className="ps-9"
            />
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {categories.map((c) => (
              <Button
                key={c}
                size="sm"
                variant={category === c ? "default" : "outline"}
                onClick={() => setCategory(c)}
              >
                {c}
              </Button>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {levels.map((l) => (
              <Button
                key={l}
                size="sm"
                variant={level === l ? "secondary" : "ghost"}
                onClick={() => setLevel(l)}
              >
                {l}
              </Button>
            ))}
          </div>
        </div>

        {isLoading ? (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-80 rounded-2xl" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <p className="mt-16 text-center text-muted-foreground">
            No courses match those filters yet.
          </p>
        ) : (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((c) => (
              <CourseCard key={c.slug} course={c} />
            ))}
          </div>
        )}
      </section>
    </SiteLayout>
  );
}