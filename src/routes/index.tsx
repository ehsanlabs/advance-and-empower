import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowRight,
  Award,
  BadgeCheck,
  BriefcaseBusiness,
  GraduationCap,
  Laptop,
  Quote,
  Sparkles,
  Star,
  Users,
} from "lucide-react";
import heroImage from "@/assets/hero-learning.jpg";
import freelancingImage from "@/assets/freelancing.jpg";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";
import { Stats } from "@/components/site/Stats";
import { CourseCard, type CourseCardData } from "@/components/site/CourseCard";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { blogQuery, coursesQuery, successStoriesQuery, testimonialsQuery } from "@/lib/queries";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Tamkeen — Advance Bootcampus & Freelance Training Project" },
      {
        name: "description",
        content:
          "Join Tamkeen's fully funded bootcamps in web development, design, marketing, data and freelancing. Learn from industry mentors and earn a verifiable certificate.",
      },
      { property: "og:title", content: "Tamkeen — Advance Bootcampus & Freelance Training" },
      {
        property: "og:description",
        content:
          "Fully funded bootcamps in development, design, marketing, data and freelancing — with mentorship, portfolio projects and certification.",
      },
    ],
  }),
  component: Index,
});

const pillars = [
  {
    icon: GraduationCap,
    title: "Taught by practitioners",
    body: "Every track is led by professionals who still ship work in the field, not career lecturers.",
  },
  {
    icon: Laptop,
    title: "Portfolio-first curriculum",
    body: "You finish with real projects and a capstone reviewed by industry mentors, not just notes.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Freelance and job ready",
    body: "Client acquisition, pricing and interview preparation are part of the programme, not extras.",
  },
  {
    icon: Award,
    title: "Verifiable certification",
    body: "Graduates receive a certificate any employer can verify instantly with a public code.",
  },
];

function Index() {
  const { t } = useI18n();
  const courses = useQuery(coursesQuery());
  const testimonials = useQuery(testimonialsQuery());
  const stories = useQuery(successStoriesQuery());
  const posts = useQuery(blogQuery());

  const featured = ((courses.data ?? []) as CourseCardData[]).slice(0, 6);

  return (
    <SiteLayout>
      {/* Hero */}
      <section className="gradient-soft relative overflow-hidden">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background/70 px-3.5 py-1.5 text-xs font-semibold text-foreground shadow-soft">
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              {t("hero.badge")}
            </span>
            <h1 className="mt-6 text-4xl font-bold leading-[1.08] text-foreground sm:text-5xl lg:text-6xl">
              {t("hero.title1")}{" "}
              <span className="text-gradient-brand">{t("hero.title2")}</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-muted-foreground">{t("hero.sub")}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="shadow-glow">
                <Link to="/courses">
                  {t("cta.explore")} <ArrowRight className="ms-1 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/freelancing">Start freelancing</Link>
              </Button>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <BadgeCheck className="h-4 w-4 text-primary" /> 100% fee-free
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Users className="h-4 w-4 text-primary" /> Live cohort mentorship
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Star className="h-4 w-4 text-primary" /> 4.8 average rating
              </span>
            </div>
          </div>

          <div className="relative">
            <div className="animate-float relative overflow-hidden rounded-3xl border border-border bg-card shadow-card">
              <img
                src={heroImage}
                alt="Students learning digital skills at a Tamkeen training campus"
                width={1024}
                height={768}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 flex items-end justify-start bg-gradient-to-t from-black/55 via-black/10 to-transparent p-8 sm:p-10">
                <span className="font-display text-4xl font-extrabold tracking-tight text-white drop-shadow-lg sm:text-5xl">
                  Tamkeen
                </span>
              </div>
            </div>
            <div className="glass-card absolute -bottom-6 start-4 hidden rounded-2xl px-5 py-4 shadow-card sm:block">
              <div className="text-xs font-medium uppercase tracking-[0.1em] text-muted-foreground">
                Next cohort
              </div>
              <div className="mt-1 font-display text-lg font-bold text-foreground">
                4,000+ funded seats
              </div>
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
          <Reveal>
            <Stats />
          </Reveal>
        </div>
      </section>

      {/* Pillars */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why Tamkeen"
          title="A training programme built around outcomes"
          subtitle="We measure success by what our graduates earn and build, not by attendance."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 80}>
              <div className="hover-lift h-full rounded-2xl border border-border bg-card p-6 shadow-soft">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                  <p.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-base font-semibold text-foreground">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Featured courses */}
      <section className="border-y border-border bg-secondary/40 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={t("section.featured")}
            title="Choose your track"
            subtitle={t("section.featuredSub")}
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((course, i) => (
              <Reveal key={course.slug} delay={i * 60}>
                <CourseCard course={course} />
              </Reveal>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Button asChild size="lg" variant="outline">
              <Link to="/courses">
                View all courses <ArrowRight className="ms-1 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Freelancing */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="overflow-hidden rounded-3xl border border-border shadow-card">
              <img
                src={freelancingImage}
                alt="A freelancer working with international clients from home"
                loading="lazy"
                width={1024}
                height={768}
                className="h-full w-full object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={100}>
            <SectionHeading
              align="start"
              eyebrow="Freelancing"
              title="Turn your skill into international income"
              subtitle="Tamkeen's freelancing track covers profile setup, niche selection, proposals, pricing, client communication and getting paid across borders."
            />
            <ul className="mt-6 space-y-3">
              {[
                "Win your first contract within the programme",
                "Templates for proposals, contracts and invoices",
                "Live mentorship from six-figure freelancers",
                "Guidance on international payment channels",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-foreground">
                  <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  {item}
                </li>
              ))}
            </ul>
            <Button asChild size="lg" className="mt-8">
              <Link to="/freelancing">
                Explore the freelancing track <ArrowRight className="ms-1 h-4 w-4" />
              </Link>
            </Button>
          </Reveal>
        </div>
      </section>

      {/* Testimonials */}
      <section className="border-y border-border bg-secondary/40 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Testimonials"
            title="What our graduates say"
            subtitle="Thousands of learners have changed their careers through Tamkeen."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {(testimonials.data ?? []).slice(0, 6).map((tm, i) => (
              <Reveal key={tm.id} delay={i * 60}>
                <figure className="hover-lift h-full rounded-2xl border border-border bg-card p-6 shadow-soft">
                  <Quote className="h-6 w-6 text-primary/40" />
                  <blockquote className="mt-3 text-sm leading-relaxed text-foreground">
                    {tm.quote}
                  </blockquote>
                  <figcaption className="mt-5 flex items-center gap-3 border-t border-border pt-4">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full gradient-brand text-sm font-bold text-primary-foreground">
                      {tm.name.charAt(0)}
                    </span>
                    <span>
                      <span className="block text-sm font-semibold text-foreground">{tm.name}</span>
                      <span className="block text-xs text-muted-foreground">{tm.role}</span>
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Success stories */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Impact"
          title="Graduates earning today"
          subtitle="Real learners, real monthly income, verified by our alumni team."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {(stories.data ?? []).slice(0, 3).map((s, i) => (
            <Reveal key={s.id} delay={i * 80}>
              <article className="hover-lift h-full rounded-2xl border border-border bg-card p-6 shadow-soft">
                <div className="flex items-center gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full gradient-brand text-base font-bold text-primary-foreground">
                    {s.name.charAt(0)}
                  </span>
                  <div>
                    <div className="text-sm font-semibold text-foreground">{s.name}</div>
                    <div className="text-xs text-muted-foreground">
                      {s.course} · {s.city}
                    </div>
                  </div>
                </div>
                <p className="mt-4 line-clamp-4 text-sm text-muted-foreground">{s.story}</p>
                <div className="mt-5 rounded-xl bg-accent px-4 py-3 text-sm font-semibold text-accent-foreground">
                  Now earning {s.monthly_earning} / month
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Button asChild variant="outline" size="lg">
            <Link to="/success-stories">Read all stories</Link>
          </Button>
        </div>
      </section>

      {/* News */}
      <section className="border-t border-border bg-secondary/40 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Newsroom" title="Latest from Tamkeen" />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {(posts.data ?? []).slice(0, 3).map((p, i) => (
              <Reveal key={p.id} delay={i * 70}>
                <Link
                  to="/blog/$slug"
                  params={{ slug: p.slug }}
                  className="hover-lift block h-full rounded-2xl border border-border bg-card p-6 shadow-soft"
                >
                  <span className="text-xs font-semibold uppercase tracking-[0.1em] text-primary">
                    {p.category}
                  </span>
                  <h3 className="mt-3 text-lg font-semibold text-foreground">{p.title}</h3>
                  <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">{p.excerpt}</p>
                  <span className="mt-4 block text-xs text-muted-foreground">
                    {new Date(p.published_at).toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="gradient-brand relative overflow-hidden rounded-3xl px-8 py-14 text-center shadow-glow sm:px-16">
          <h2 className="mx-auto max-w-2xl text-3xl font-bold text-primary-foreground sm:text-4xl">
            Your next skill is fully funded. Start this cohort.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-primary-foreground/85">
            Applications take five minutes. No fee, no prior experience required for beginner
            tracks.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button asChild size="lg" variant="secondary">
              <Link to="/courses">{t("cta.apply")}</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-primary-foreground/40 bg-transparent text-primary-foreground hover:bg-primary-foreground/10"
            >
              <Link to="/contact">Talk to an advisor</Link>
            </Button>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
