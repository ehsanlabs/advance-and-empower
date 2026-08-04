import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { Button } from "@/components/ui/button";
import { blogPostQuery } from "@/lib/queries";

export const Route = createFileRoute("/blog/$slug")({
  head: () => ({
    meta: [
      { title: "Article — Tamkeen" },
      { name: "description", content: "Read the latest from the Tamkeen newsroom." },
      { property: "og:title", content: "Article — Tamkeen" },
      { property: "og:description", content: "Read the latest from the Tamkeen newsroom." },
    ],
  }),
  component: BlogPost,
});

function BlogPost() {
  const { slug } = Route.useParams();
  const { data } = useQuery(blogPostQuery(slug));

  return (
    <SiteLayout>
      <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        {data ? (
          <>
            <span className="text-xs font-semibold uppercase tracking-[0.1em] text-primary">
              {data.category}
            </span>
            <h1 className="mt-3 text-4xl font-bold text-foreground">{data.title}</h1>
            <p className="mt-3 text-sm text-muted-foreground">
              {data.author} · {new Date(data.published_at).toLocaleDateString("en-GB")}
            </p>
            <div className="mt-8 space-y-5 text-base leading-relaxed text-muted-foreground">
              {data.content.split("\n\n").map((p: string, i: number) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </>
        ) : (
          <p className="text-muted-foreground">Loading article…</p>
        )}
        <Button asChild variant="outline" className="mt-10">
          <Link to="/blog">Back to all articles</Link>
        </Button>
      </article>
    </SiteLayout>
  );
}