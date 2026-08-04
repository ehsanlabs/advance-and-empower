import { createFileRoute } from "@tanstack/react-router";
import { Building2, Compass, HeartHandshake, Target } from "lucide-react";
import aboutImage from "@/assets/about-campus.jpg";
import { PageHero, SiteLayout } from "@/components/layout/SiteLayout";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Stats } from "@/components/site/Stats";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Tamkeen — Our mission and campus" },
      {
        name: "description",
        content:
          "Tamkeen is a fully funded advanced bootcampus and freelance training project building market-ready digital skills across Pakistan.",
      },
      { property: "og:title", content: "About Tamkeen — Our mission and campus" },
      {
        property: "og:description",
        content: "How Tamkeen trains young people for digital careers and freelance income.",
      },
    ],
  }),
  component: AboutPage,
});

const values = [
  { icon: Target, title: "Outcome over attendance", body: "Success is measured by employment and earnings, not hours logged." },
  { icon: HeartHandshake, title: "Access for everyone", body: "No fee, no entry test for beginner tracks, and lab access for those without equipment." },
  { icon: Compass, title: "Industry alignment", body: "Curricula are reviewed each cohort with hiring partners and active freelancers." },
  { icon: Building2, title: "Public accountability", body: "Programme outcomes are published and every certificate is publicly verifiable." },
];

function AboutPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="About us"
        title="Building a generation that earns from skill"
        subtitle="Tamkeen exists to remove cost, access and quality as barriers to a digital career."
      />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="overflow-hidden rounded-3xl border border-border shadow-card">
            <img
              src={aboutImage}
              alt="The Tamkeen training campus"
              loading="lazy"
              width={1024}
              height={768}
              className="h-full w-full object-cover"
            />
          </div>
          <div>
            <SectionHeading align="start" eyebrow="Our story" title="From a single lab to a national programme" />
            <div className="mt-5 space-y-4 text-muted-foreground">
              <p>
                Tamkeen began as one training lab with forty seats and a simple question: what
                would it take for a motivated young person with no money and no network to earn a
                living from digital work within a year?
              </p>
              <p>
                The answer turned out to be less about lectures and more about structure — live
                cohorts, working mentors, real briefs, and honest feedback. That model now runs
                across twelve tracks and thousands of learners each cohort.
              </p>
              <p>
                Everything remains fully funded. Learners pay nothing, and graduates leave with a
                portfolio, a verifiable certificate and a route to income.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16">
          <Stats />
        </div>

        <div className="mt-20">
          <SectionHeading eyebrow="Our values" title="What guides the programme" />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <div key={v.title} className="hover-lift rounded-2xl border border-border bg-card p-6 shadow-soft">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                  <v.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-semibold text-foreground">{v.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}