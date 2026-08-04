import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { PageHero, SiteLayout } from "@/components/layout/SiteLayout";
import { successStoriesQuery } from "@/lib/queries";

export const Route = createFileRoute("/success-stories")({
  head: () => ({
    meta: [
      { title: "Success Stories — Tamkeen Graduates" },
      { name: "description", content: "How Tamkeen graduates moved into digital careers and freelance income." },
      { property: "og:title", content: "Success Stories — Tamkeen Graduates" },
      { property: "og:description", content: "Real graduates, real monthly income, verified by our alumni team." },
    ],
  }),
  component: SuccessStories,
});

function SuccessStories() {
  const { data } = useQuery(successStoriesQuery());
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Impact"
        title="Graduates who changed their income"
        subtitle="Each story below was verified by the Tamkeen alumni team."
      />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {(data ?? []).map((s) => (
            <article key={s.id} className="hover-lift rounded-2xl border border-border bg-card p-6 shadow-soft">
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-full gradient-brand text-base font-bold text-primary-foreground">
                  {s.name.charAt(0)}
                </span>
                <div>
                  <h2 className="text-sm font-semibold text-foreground">{s.name}</h2>
                  <p className="text-xs text-muted-foreground">
                    {s.course} · {s.city}
                  </p>
                </div>
              </div>
              <p className="mt-4 text-sm text-muted-foreground">{s.story}</p>
              <div className="mt-5 rounded-xl bg-accent px-4 py-3 text-sm font-semibold text-accent-foreground">
                Now earning {s.monthly_earning} / month
              </div>
            </article>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}