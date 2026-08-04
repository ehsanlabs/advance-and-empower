import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { BadgeCheck, Clock, Star, Users } from "lucide-react";
import { toast } from "sonner";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { courseImage } from "@/lib/course-images";
import { courseQuery } from "@/lib/queries";
import { useAuth } from "@/lib/auth";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/courses/$slug")({
  head: () => ({
    meta: [
      { title: "Course details — Tamkeen" },
      {
        name: "description",
        content: "Curriculum, outcomes, mentor and enrolment details for this Tamkeen track.",
      },
      { property: "og:title", content: "Course details — Tamkeen" },
      {
        property: "og:description",
        content: "Curriculum, outcomes and enrolment details for this fully funded track.",
      },
    ],
  }),
  component: CourseDetail,
});

function CourseDetail() {
  const { slug } = Route.useParams();
  const { data, isLoading } = useQuery(courseQuery(slug));
  const { user } = useAuth();

  async function enroll() {
    if (!user || !data) return;
    const { error } = await supabase
      .from("enrollments")
      .insert({ user_id: user.id, course_id: data.id });
    if (error) {
      toast.error(
        error.message.includes("duplicate")
          ? "You are already enrolled in this course."
          : "Enrolment failed. Please try again.",
      );
      return;
    }
    toast.success("You're enrolled. See it in your dashboard.");
  }

  if (isLoading) {
    return (
      <SiteLayout>
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <Skeleton className="h-96 w-full rounded-3xl" />
        </div>
      </SiteLayout>
    );
  }

  if (!data) {
    return (
      <SiteLayout>
        <div className="mx-auto max-w-3xl px-4 py-24 text-center">
          <h1 className="text-2xl font-bold text-foreground">Course not found</h1>
          <Button asChild className="mt-6">
            <Link to="/courses">Back to courses</Link>
          </Button>
        </div>
      </SiteLayout>
    );
  }

  const lessons = [...(data.lessons ?? [])].sort((a, b) => a.position - b.position);

  return (
    <SiteLayout>
      <section className="gradient-soft border-b border-border">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <span className="inline-flex items-center rounded-full bg-accent px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-accent-foreground">
              {data.category}
            </span>
            <h1 className="mt-4 text-4xl font-bold text-foreground sm:text-5xl">{data.title}</h1>
            <p className="mt-4 text-lg text-muted-foreground">{data.short_description}</p>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-primary" /> {data.duration_weeks} weeks ·{" "}
                {data.hours_per_week} hrs/week
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Users className="h-4 w-4 text-primary" /> {data.seats} seats
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Star className="h-4 w-4 text-primary" /> {Number(data.rating).toFixed(1)} rating
              </span>
              <span className="inline-flex items-center gap-1.5">
                <BadgeCheck className="h-4 w-4 text-primary" /> {data.level}
              </span>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              {user ? (
                <Button size="lg" className="shadow-glow" onClick={enroll}>
                  Enrol for free
                </Button>
              ) : (
                <Button asChild size="lg" className="shadow-glow">
                  <Link to="/auth">Sign in to enrol</Link>
                </Button>
              )}
              <Button asChild size="lg" variant="outline">
                <Link to="/contact">Ask a question</Link>
              </Button>
            </div>
          </div>
          <div className="overflow-hidden rounded-3xl border border-border shadow-card">
            <img
              src={courseImage(data.image_url)}
              alt=""
              width={768}
              height={512}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-3 lg:px-8">
        <div className="lg:col-span-2">
          <h2 className="text-2xl font-bold text-foreground">About this programme</h2>
          <div className="mt-4 space-y-4 text-muted-foreground">
            {data.description.split("\n\n").map((para: string, i: number) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          <h2 className="mt-12 text-2xl font-bold text-foreground">What you will be able to do</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {(data.outcomes ?? []).map((o: string) => (
              <li
                key={o}
                className="flex items-start gap-2.5 rounded-xl border border-border bg-card p-4 text-sm text-foreground shadow-soft"
              >
                <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                {o}
              </li>
            ))}
          </ul>

          <h2 className="mt-12 text-2xl font-bold text-foreground">Curriculum</h2>
          <ol className="mt-4 space-y-3">
            {lessons.map((l) => (
              <li
                key={l.id}
                className="flex items-start gap-4 rounded-xl border border-border bg-card p-5 shadow-soft"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent text-sm font-bold text-accent-foreground">
                  {l.position}
                </span>
                <span>
                  <span className="block font-semibold text-foreground">{l.title}</span>
                  <span className="mt-1 block text-sm text-muted-foreground">{l.summary}</span>
                  <span className="mt-1 block text-xs text-muted-foreground">
                    {l.duration_minutes} minutes
                  </span>
                </span>
              </li>
            ))}
          </ol>
        </div>

        <aside className="space-y-6">
          {data.instructors ? (
            <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
              <h3 className="text-sm font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                Your instructor
              </h3>
              <div className="mt-4 flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-full gradient-brand text-base font-bold text-primary-foreground">
                  {data.instructors.name.charAt(0)}
                </span>
                <span>
                  <span className="block font-semibold text-foreground">
                    {data.instructors.name}
                  </span>
                  <span className="block text-xs text-muted-foreground">
                    {data.instructors.title}
                  </span>
                </span>
              </div>
              <p className="mt-4 text-sm text-muted-foreground">{data.instructors.bio}</p>
            </div>
          ) : null}
          <div className="rounded-2xl border border-border bg-accent p-6">
            <h3 className="font-semibold text-accent-foreground">Programme fee</h3>
            <p className="mt-2 font-display text-3xl font-bold text-accent-foreground">Free</p>
            <p className="mt-2 text-sm text-accent-foreground/80">
              Fully funded, including mentorship and certification.
            </p>
          </div>
        </aside>
      </section>
    </SiteLayout>
  );
}