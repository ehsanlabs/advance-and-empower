import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, BadgeCheck } from "lucide-react";
import freelancingImage from "@/assets/freelancing.jpg";
import { PageHero, SiteLayout } from "@/components/layout/SiteLayout";
import { SectionHeading } from "@/components/site/SectionHeading";
import { CourseCard, type CourseCardData } from "@/components/site/CourseCard";
import { Button } from "@/components/ui/button";
import { coursesQuery } from "@/lib/queries";

export const Route = createFileRoute("/freelancing")({
  head: () => ({
    meta: [
      { title: "Freelancing Training — Tamkeen" },
      {
        name: "description",
        content:
          "Learn to win international clients: profiles, proposals, pricing, contracts and payments — free with Tamkeen's freelancing track.",
      },
      { property: "og:title", content: "Freelancing Training — Tamkeen" },
      {
        property: "og:description",
        content: "Profiles, proposals, pricing and payments — everything needed to earn as a freelancer.",
      },
    ],
  }),
  component: FreelancingPage,
});

const steps = [
  { n: "01", title: "Pick a sellable skill", body: "Choose a track with real market demand and complete it to portfolio standard." },
  { n: "02", title: "Build your profile", body: "Set up Upwork, Fiverr and LinkedIn profiles that speak to a specific client problem." },
  { n: "03", title: "Win the first contract", body: "Send structured proposals using our templates and mentor review before you submit." },
  { n: "04", title: "Price and deliver", body: "Scope work properly, use contracts, and deliver on time to earn repeat business." },
  { n: "05", title: "Get paid across borders", body: "Set up compliant international payment channels and manage your tax obligations." },
  { n: "06", title: "Scale to retainers", body: "Move from one-off gigs to monthly retainers and productised service packages." },
];

function FreelancingPage() {
  const { data } = useQuery(coursesQuery());
  const freelanceCourses = ((data ?? []) as CourseCardData[]).filter(
    (c) => c.category === "Freelancing",
  );

  return (
    <SiteLayout>
      <PageHero
        eyebrow="Freelancing"
        title="Earn in dollars, from anywhere in Pakistan"
        subtitle="A structured route from skill to first client to sustainable freelance income."
      />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="overflow-hidden rounded-3xl border border-border shadow-card">
            <img
              src={freelancingImage}
              alt="A Tamkeen graduate working with international clients"
              loading="lazy"
              width={1024}
              height={768}
              className="h-full w-full object-cover"
            />
          </div>
          <div>
            <SectionHeading
              align="start"
              eyebrow="Why freelancing"
              title="The fastest route from skill to income"
              subtitle="Freelance platforms let a trained person start earning without relocating, without a degree and without waiting for a hiring cycle."
            />
            <ul className="mt-6 space-y-3">
              {[
                "Start earning while you are still training",
                "Work with clients in the US, UK and Gulf",
                "Templates for proposals, contracts and invoices",
                "Mentorship from freelancers earning six figures",
              ].map((i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-foreground">
                  <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  {i}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-secondary/40 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="The roadmap" title="Six steps to your first client" />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {steps.map((s) => (
              <div key={s.n} className="hover-lift rounded-2xl border border-border bg-card p-6 shadow-soft">
                <span className="font-display text-3xl font-bold text-primary/30">{s.n}</span>
                <h3 className="mt-2 font-semibold text-foreground">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Tracks" title="Freelancing programmes" />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {freelanceCourses.map((c) => (
            <CourseCard key={c.slug} course={c} />
          ))}
        </div>
        <div className="mt-10 text-center">
          <Button asChild size="lg">
            <Link to="/courses">
              See all tracks <ArrowRight className="ms-1 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </SiteLayout>
  );
}