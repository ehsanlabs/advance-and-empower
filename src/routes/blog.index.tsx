import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { PageHero, SiteLayout } from "@/components/layout/SiteLayout";
import { blogQuery } from "@/lib/queries";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: [
      { title: "News & Blog — Tamkeen" },
      { name: "description", content: "Programme announcements, guides and graduate stories from Tamkeen." },
      { property: "og:title", content: "News & Blog — Tamkeen" },
      { property: "og:description", content: "Announcements, guides and graduate stories from Tamkeen." },
    ],
  }),
  component: BlogIndex,
});

function BlogIndex() {
  const { data } = useQuery(blogQuery());
  return (
    <SiteLayout>
      <PageHero eyebrow="Newsroom" title="News, guides and announcements" />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {(data ?? []).map((p) => (
            <Link
              key={p.id}
              to="/blog/$slug"
              params={{ slug: p.slug }}
              className="hover-lift rounded-2xl border border-border bg-card p-6 shadow-soft"
            >
              <span className="text-xs font-semibold uppercase tracking-[0.1em] text-primary">
                {p.category}
              </span>
              <h2 className="mt-3 text-lg font-semibold text-foreground">{p.title}</h2>
              <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">{p.excerpt}</p>
              <span className="mt-4 block text-xs text-muted-foreground">
                {p.author} · {new Date(p.published_at).toLocaleDateString("en-GB")}
              </span>
            </Link>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}