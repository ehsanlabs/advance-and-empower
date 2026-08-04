import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { PageHero, SiteLayout } from "@/components/layout/SiteLayout";
import { galleryQuery } from "@/lib/queries";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Campus Gallery — Tamkeen" },
      { name: "description", content: "Photos from Tamkeen cohorts, labs, demo days and graduation ceremonies." },
      { property: "og:title", content: "Campus Gallery — Tamkeen" },
      { property: "og:description", content: "Moments from Tamkeen labs, demo days and graduations." },
    ],
  }),
  component: GalleryPage,
});

function GalleryPage() {
  const { data } = useQuery(galleryQuery());
  const items = data ?? [];
  return (
    <SiteLayout>
      <PageHero eyebrow="Gallery" title="Life at Tamkeen" />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        {items.length === 0 ? (
          <p className="text-center text-muted-foreground">
            Photos from the current cohort will appear here soon.
          </p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((g) => (
              <figure key={g.id} className="overflow-hidden rounded-2xl border border-border shadow-soft">
                <img src={g.image_url} alt={g.title} loading="lazy" className="h-56 w-full object-cover" />
                <figcaption className="bg-card p-4 text-sm font-medium text-foreground">
                  {g.title}
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </section>
    </SiteLayout>
  );
}