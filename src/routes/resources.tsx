import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Download, FileText } from "lucide-react";
import { PageHero, SiteLayout } from "@/components/layout/SiteLayout";
import { Badge } from "@/components/ui/badge";
import { resourcesQuery } from "@/lib/queries";

export const Route = createFileRoute("/resources")({
  head: () => ({
    meta: [
      { title: "Free Resources & Templates — Tamkeen" },
      { name: "description", content: "Download proposal templates, contracts, checklists and cheatsheets used in Tamkeen training." },
      { property: "og:title", content: "Free Resources & Templates — Tamkeen" },
      { property: "og:description", content: "Templates, checklists and guides used across Tamkeen programmes." },
    ],
  }),
  component: ResourcesPage,
});

function ResourcesPage() {
  const { data } = useQuery(resourcesQuery());
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Resource centre"
        title="Templates and guides, free to use"
        subtitle="The same material our mentors share inside the programme."
      />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {(data ?? []).map((r) => (
            <div key={r.id} className="hover-lift flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-soft">
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                  <FileText className="h-5 w-5" />
                </span>
                <Badge variant="secondary">{r.category}</Badge>
              </div>
              <h2 className="mt-4 font-semibold text-foreground">{r.title}</h2>
              <p className="mt-2 flex-1 text-sm text-muted-foreground">{r.description}</p>
              <div className="mt-4 flex items-center justify-between border-t border-border pt-4 text-xs text-muted-foreground">
                <span>{r.file_size}</span>
                <span className="inline-flex items-center gap-1 font-medium text-primary">
                  <Download className="h-4 w-4" /> Available in portal
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}