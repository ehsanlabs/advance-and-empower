import { useEffect } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Award, BookOpen, Megaphone } from "lucide-react";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useAuth } from "@/lib/auth";
import { announcementsQuery, myCertificatesQuery, myEnrollmentsQuery } from "@/lib/queries";

export const Route = createFileRoute("/dashboard")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "My Dashboard — Tamkeen" },
      { name: "description", content: "Your Tamkeen courses, progress and certificates in one place." },
      { property: "og:title", content: "My Dashboard — Tamkeen" },
      { property: "og:description", content: "Track your Tamkeen learning progress." },
    ],
  }),
  component: Dashboard,
});

function Dashboard() {
  const { user, loading, signOut } = useAuth();
  const navigate = useNavigate();
  const enrollments = useQuery(myEnrollmentsQuery(user?.id));
  const certificates = useQuery(myCertificatesQuery(user?.id));
  const announcements = useQuery(announcementsQuery());

  useEffect(() => {
    if (!loading && !user) void navigate({ to: "/auth", replace: true });
  }, [loading, user, navigate]);

  if (!user) {
    return (
      <SiteLayout>
        <div className="mx-auto max-w-3xl px-4 py-24 text-center text-muted-foreground">
          Loading your dashboard…
        </div>
      </SiteLayout>
    );
  }

  return (
    <SiteLayout>
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">My learning</h1>
            <p className="mt-1 text-sm text-muted-foreground">{user.email}</p>
          </div>
          <Button
            variant="outline"
            onClick={async () => {
              await signOut();
              void navigate({ to: "/auth", replace: true });
            }}
          >
            Sign out
          </Button>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="flex items-center gap-2 text-lg font-semibold text-foreground">
              <BookOpen className="h-5 w-5 text-primary" /> Enrolled courses
            </h2>
            {(enrollments.data ?? []).length === 0 ? (
              <div className="mt-4 rounded-2xl border border-dashed border-border p-8 text-center">
                <p className="text-sm text-muted-foreground">You have not enrolled in a course yet.</p>
                <Button asChild className="mt-4">
                  <Link to="/courses">Browse courses</Link>
                </Button>
              </div>
            ) : (
              <div className="mt-4 space-y-4">
                {(enrollments.data ?? []).map((e) => (
                  <div key={e.id} className="rounded-2xl border border-border bg-card p-5 shadow-soft">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-semibold text-foreground">{e.courses?.title}</h3>
                      <span className="text-xs uppercase tracking-[0.1em] text-muted-foreground">
                        {e.status}
                      </span>
                    </div>
                    <Progress value={e.progress} className="mt-3" />
                    <p className="mt-2 text-xs text-muted-foreground">{e.progress}% complete</p>
                  </div>
                ))}
              </div>
            )}

            <h2 className="mt-10 flex items-center gap-2 text-lg font-semibold text-foreground">
              <Award className="h-5 w-5 text-primary" /> Certificates
            </h2>
            {(certificates.data ?? []).length === 0 ? (
              <p className="mt-3 text-sm text-muted-foreground">
                Complete a course to earn your first verifiable certificate.
              </p>
            ) : (
              <div className="mt-4 space-y-3">
                {(certificates.data ?? []).map((c) => (
                  <div key={c.id} className="rounded-2xl border border-border bg-card p-5 shadow-soft">
                    <h3 className="font-semibold text-foreground">{c.course_title}</h3>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Code {c.code} · issued {new Date(c.issued_at).toLocaleDateString("en-GB")}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <aside>
            <h2 className="flex items-center gap-2 text-lg font-semibold text-foreground">
              <Megaphone className="h-5 w-5 text-primary" /> Announcements
            </h2>
            <div className="mt-4 space-y-3">
              {(announcements.data ?? []).map((a) => (
                <div key={a.id} className="rounded-2xl border border-border bg-card p-5 shadow-soft">
                  <h3 className="text-sm font-semibold text-foreground">{a.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{a.body}</p>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </section>
    </SiteLayout>
  );
}