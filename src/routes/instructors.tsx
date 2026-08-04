import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { PageHero, SiteLayout } from "@/components/layout/SiteLayout";
import { Badge } from "@/components/ui/badge";
import { instructorsQuery } from "@/lib/queries";

export const Route = createFileRoute("/instructors")({
  head: () => ({
    meta: [
      { title: "Instructors & Mentors — Tamkeen" },
      {
        name: "description",
        content:
          "Meet the working professionals who lead Tamkeen's training tracks in development, design, marketing, data and freelancing.",
      },
      { property: "og:title", content: "Instructors & Mentors — Tamkeen" },
      { property: "og:description", content: "The practitioners who teach and mentor every Tamkeen cohort." },
    ],
  }),
  component: InstructorsPage,
});

function InstructorsPage() {
  const { data } = useQuery(instructorsQuery());
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Faculty"
        title="Taught by people who still do the work"
        subtitle="Every Tamkeen mentor is an active practitioner with a track record in their field."
      />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {(data ?? []).map((i) => (
            <article key={i.id} className="hover-lift rounded-2xl border border-border bg-card p-6 shadow-soft">
              <div className="flex items-center gap-4">
                <span className="flex h-14 w-14 items-center justify-center rounded-full gradient-brand text-lg font-bold text-primary-foreground">
                  {i.name.charAt(0)}
                </span>
                <div>
                  <h2 className="font-semibold text-foreground">{i.name}</h2>
                  <p className="text-xs text-muted-foreground">{i.title}</p>
                </div>
              </div>
              <p className="mt-4 text-sm text-muted-foreground">{i.bio}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {(i.expertise ?? []).map((e: string) => (
                  <Badge key={e} variant="secondary">
                    {e}
                  </Badge>
                ))}
              </div>
              <p className="mt-4 border-t border-border pt-4 text-xs font-medium text-primary">
                {i.years_experience} years of industry experience
              </p>
            </article>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}