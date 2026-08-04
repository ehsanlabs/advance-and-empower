import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Building2, MapPin } from "lucide-react";
import { PageHero, SiteLayout } from "@/components/layout/SiteLayout";
import { Badge } from "@/components/ui/badge";
import { jobsQuery } from "@/lib/queries";

export const Route = createFileRoute("/careers")({
  head: () => ({
    meta: [
      { title: "Careers & Job Board — Tamkeen" },
      { name: "description", content: "Open roles from Tamkeen hiring partners for graduates in tech, design, marketing and data." },
      { property: "og:title", content: "Careers & Job Board — Tamkeen" },
      { property: "og:description", content: "Roles from Tamkeen hiring partners, updated each cohort." },
    ],
  }),
  component: CareersPage,
});

function CareersPage() {
  const { data } = useQuery(jobsQuery());
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Job board"
        title="Roles from our hiring partners"
        subtitle="Positions shared with Tamkeen graduates first."
      />
      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="space-y-4">
          {(data ?? []).map((j) => (
            <article key={j.id} className="hover-lift rounded-2xl border border-border bg-card p-6 shadow-soft">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-lg font-semibold text-foreground">{j.title}</h2>
                <Badge variant="secondary">{j.job_type}</Badge>
              </div>
              <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <Building2 className="h-4 w-4" /> {j.company}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4" /> {j.location}
                </span>
              </div>
              <p className="mt-3 text-sm text-muted-foreground">{j.description}</p>
              {j.salary_range ? (
                <p className="mt-3 text-sm font-semibold text-primary">{j.salary_range}</p>
              ) : null}
            </article>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}