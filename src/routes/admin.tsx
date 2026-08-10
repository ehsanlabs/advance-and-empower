import { useMemo, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  BookOpen,
  GraduationCap,
  Inbox,
  Mail,
  ShieldCheck,
  Users,
} from "lucide-react";
import { toast } from "sonner";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth";

export const Route = createFileRoute("/admin")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Admin Control Panel — Tamkeen" },
      {
        name: "description",
        content:
          "Tamkeen admin console for monitoring courses, learners, enrolments, certificates and enquiries.",
      },
      { property: "og:title", content: "Admin Control Panel — Tamkeen" },
      {
        property: "og:description",
        content: "Monitor courses, learners, enrolments and enquiries across the Tamkeen portal.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AdminPage,
});

const fmt = (d: string | null) => (d ? new Date(d).toLocaleDateString("en-GB") : "—");

function useAdminData(enabled: boolean) {
  const courses = useQuery({
    queryKey: ["admin", "courses"],
    enabled,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("courses")
        .select("id, title, category, level, fee, seats, is_published, is_featured, rating, created_at")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });

  const profiles = useQuery({
    queryKey: ["admin", "profiles"],
    enabled,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("profiles")
        .select("id, full_name, email, phone, city, created_at")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });

  const roles = useQuery({
    queryKey: ["admin", "roles"],
    enabled,
    queryFn: async () => {
      const { data, error } = await supabase.from("user_roles").select("user_id, role");
      if (error) throw error;
      return data;
    },
  });

  const enrollments = useQuery({
    queryKey: ["admin", "enrollments"],
    enabled,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("enrollments")
        .select("id, user_id, status, progress, enrolled_at, courses(title)")
        .order("enrolled_at", { ascending: false })
        .limit(200);
      if (error) throw error;
      return data;
    },
  });

  const messages = useQuery({
    queryKey: ["admin", "messages"],
    enabled,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("contact_messages")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });

  const subscribers = useQuery({
    queryKey: ["admin", "subscribers"],
    enabled,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("newsletter_subscribers")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });

  const applications = useQuery({
    queryKey: ["admin", "applications"],
    enabled,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("job_applications")
        .select("id, full_name, email, phone, created_at, jobs(title)")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });

  const certificates = useQuery({
    queryKey: ["admin", "certificates"],
    enabled,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("certificates")
        .select("id, code, recipient_name, course_title, issued_at")
        .order("issued_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });

  return { courses, profiles, roles, enrollments, messages, subscribers, applications, certificates };
}

function StatCard({
  icon: Icon,
  label,
  value,
  hint,
}: {
  icon: typeof Users;
  label: string;
  value: number | string;
  hint?: string;
}) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground">
          {label}
        </span>
        <Icon className="h-4 w-4 text-primary" />
      </div>
      <p className="mt-3 text-3xl font-bold text-foreground">{value}</p>
      {hint ? <p className="mt-1 text-xs text-muted-foreground">{hint}</p> : null}
    </div>
  );
}

function AdminPage() {
  const { user, loading, isAdmin, roles: myRoles } = useAuth();
  const navigate = useNavigate();
  const qc = useQueryClient();
  const [userSearch, setUserSearch] = useState("");
  const rolesLoaded = myRoles.length > 0;

  const data = useAdminData(Boolean(user) && isAdmin);

  const togglePublish = useMutation({
    mutationFn: async ({ id, field, value }: { id: string; field: "is_published" | "is_featured"; value: boolean }) => {
      const patch = field === "is_published" ? { is_published: value } : { is_featured: value };
      const { error } = await supabase.from("courses").update(patch).eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ["admin", "courses"] });
      toast.success("Course updated");
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const markHandled = useMutation({
    mutationFn: async ({ id, value }: { id: string; value: boolean }) => {
      const { error } = await supabase.from("contact_messages").update({ is_handled: value }).eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ["admin", "messages"] });
      toast.success("Enquiry updated");
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const roleByUser = useMemo(() => {
    const map = new Map<string, string[]>();
    for (const r of data.roles.data ?? []) {
      map.set(r.user_id, [...(map.get(r.user_id) ?? []), r.role]);
    }
    return map;
  }, [data.roles.data]);

  const profileById = useMemo(() => {
    const map = new Map<string, { full_name: string; email: string | null }>();
    for (const p of data.profiles.data ?? []) map.set(p.id, { full_name: p.full_name, email: p.email });
    return map;
  }, [data.profiles.data]);

  const filteredProfiles = useMemo(() => {
    const q = userSearch.trim().toLowerCase();
    const list = data.profiles.data ?? [];
    if (!q) return list;
    return list.filter(
      (p) =>
        p.full_name.toLowerCase().includes(q) ||
        (p.email ?? "").toLowerCase().includes(q) ||
        (p.city ?? "").toLowerCase().includes(q),
    );
  }, [data.profiles.data, userSearch]);

  if (loading || (user && !rolesLoaded && !isAdmin && data.courses.isLoading)) {
    return (
      <SiteLayout>
        <div className="mx-auto max-w-3xl px-4 py-24 text-center text-muted-foreground">
          Checking your access…
        </div>
      </SiteLayout>
    );
  }

  if (!user) {
    void navigate({ to: "/auth", replace: true });
    return null;
  }

  if (!isAdmin) {
    return (
      <SiteLayout>
        <div className="mx-auto max-w-2xl px-4 py-24 text-center">
          <ShieldCheck className="mx-auto h-10 w-10 text-muted-foreground" />
          <h1 className="mt-4 text-2xl font-bold text-foreground">Admin access required</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            This console is restricted to Tamkeen administrators.
          </p>
          <Button asChild className="mt-6">
            <Link to="/dashboard">Back to my dashboard</Link>
          </Button>
        </div>
      </SiteLayout>
    );
  }

  const courses = data.courses.data ?? [];
  const enrollments = data.enrollments.data ?? [];
  const messages = data.messages.data ?? [];

  return (
    <SiteLayout>
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
              Control panel
            </p>
            <h1 className="mt-1 text-3xl font-bold text-foreground">Admin monitoring</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Signed in as {user.email} · administrator
            </p>
          </div>
          <Button asChild variant="outline">
            <Link to="/dashboard">My dashboard</Link>
          </Button>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            icon={BookOpen}
            label="Courses"
            value={courses.length}
            hint={`${courses.filter((c) => c.is_published).length} published`}
          />
          <StatCard
            icon={Users}
            label="Registered users"
            value={(data.profiles.data ?? []).length}
            hint={`${roleByUser.size} with roles assigned`}
          />
          <StatCard
            icon={GraduationCap}
            label="Enrolments"
            value={enrollments.length}
            hint={`${enrollments.filter((e) => e.status === "completed").length} completed`}
          />
          <StatCard
            icon={Inbox}
            label="Open enquiries"
            value={messages.filter((m) => !m.is_handled).length}
            hint={`${messages.length} total received`}
          />
        </div>

        <Tabs defaultValue="courses" className="mt-10">
          <TabsList className="flex h-auto flex-wrap justify-start gap-1">
            <TabsTrigger value="courses">Courses</TabsTrigger>
            <TabsTrigger value="users">Users &amp; logins</TabsTrigger>
            <TabsTrigger value="enrollments">Enrolments</TabsTrigger>
            <TabsTrigger value="messages">Enquiries</TabsTrigger>
            <TabsTrigger value="certificates">Certificates</TabsTrigger>
            <TabsTrigger value="leads">Leads</TabsTrigger>
          </TabsList>

          <TabsContent value="courses" className="mt-6">
            <div className="overflow-x-auto rounded-2xl border border-border bg-card shadow-soft">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Title</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Level</TableHead>
                    <TableHead className="text-end">Seats</TableHead>
                    <TableHead className="text-end">Fee</TableHead>
                    <TableHead>Published</TableHead>
                    <TableHead>Featured</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {courses.map((c) => (
                    <TableRow key={c.id}>
                      <TableCell className="font-medium text-foreground">{c.title}</TableCell>
                      <TableCell className="text-muted-foreground">{c.category}</TableCell>
                      <TableCell className="text-muted-foreground">{c.level}</TableCell>
                      <TableCell className="text-end">{c.seats}</TableCell>
                      <TableCell className="text-end">
                        {c.fee === 0 ? "Free" : `PKR ${c.fee.toLocaleString()}`}
                      </TableCell>
                      <TableCell>
                        <Switch
                          checked={c.is_published}
                          onCheckedChange={(v) =>
                            togglePublish.mutate({ id: c.id, field: "is_published", value: v })
                          }
                        />
                      </TableCell>
                      <TableCell>
                        <Switch
                          checked={c.is_featured}
                          onCheckedChange={(v) =>
                            togglePublish.mutate({ id: c.id, field: "is_featured", value: v })
                          }
                        />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </TabsContent>

          <TabsContent value="users" className="mt-6">
            <Input
              value={userSearch}
              onChange={(e) => setUserSearch(e.target.value)}
              placeholder="Search by name, email or city"
              className="mb-4 max-w-sm"
            />
            <div className="overflow-x-auto rounded-2xl border border-border bg-card shadow-soft">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Phone</TableHead>
                    <TableHead>City</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Registered</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredProfiles.map((p) => (
                    <TableRow key={p.id}>
                      <TableCell className="font-medium text-foreground">{p.full_name || "—"}</TableCell>
                      <TableCell className="text-muted-foreground">{p.email ?? "—"}</TableCell>
                      <TableCell className="text-muted-foreground">{p.phone ?? "—"}</TableCell>
                      <TableCell className="text-muted-foreground">{p.city ?? "—"}</TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1">
                          {(roleByUser.get(p.id) ?? ["student"]).map((r) => (
                            <Badge key={r} variant={r === "admin" ? "default" : "secondary"}>
                              {r}
                            </Badge>
                          ))}
                        </div>
                      </TableCell>
                      <TableCell className="text-muted-foreground">{fmt(p.created_at)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </TabsContent>

          <TabsContent value="enrollments" className="mt-6">
            <div className="overflow-x-auto rounded-2xl border border-border bg-card shadow-soft">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Learner</TableHead>
                    <TableHead>Course</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-end">Progress</TableHead>
                    <TableHead>Enrolled</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {enrollments.map((e) => (
                    <TableRow key={e.id}>
                      <TableCell className="font-medium text-foreground">
                        {profileById.get(e.user_id)?.full_name ||
                          profileById.get(e.user_id)?.email ||
                          e.user_id.slice(0, 8)}
                      </TableCell>
                      <TableCell className="text-muted-foreground">{e.courses?.title ?? "—"}</TableCell>
                      <TableCell>
                        <Badge variant={e.status === "completed" ? "default" : "secondary"}>
                          {e.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-end">{e.progress}%</TableCell>
                      <TableCell className="text-muted-foreground">{fmt(e.enrolled_at)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </TabsContent>

          <TabsContent value="messages" className="mt-6">
            <div className="space-y-3">
              {messages.map((m) => (
                <div key={m.id} className="rounded-2xl border border-border bg-card p-5 shadow-soft">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="font-semibold text-foreground">{m.subject}</h3>
                      <p className="text-xs text-muted-foreground">
                        {m.name} · {m.email} · {fmt(m.created_at)}
                      </p>
                    </div>
                    <Button
                      size="sm"
                      variant={m.is_handled ? "outline" : "default"}
                      onClick={() => markHandled.mutate({ id: m.id, value: !m.is_handled })}
                    >
                      {m.is_handled ? "Reopen" : "Mark handled"}
                    </Button>
                  </div>
                  <p className="mt-3 text-sm text-muted-foreground">{m.message}</p>
                </div>
              ))}
              {messages.length === 0 ? (
                <p className="text-sm text-muted-foreground">No enquiries yet.</p>
              ) : null}
            </div>
          </TabsContent>

          <TabsContent value="certificates" className="mt-6">
            <div className="overflow-x-auto rounded-2xl border border-border bg-card shadow-soft">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Code</TableHead>
                    <TableHead>Recipient</TableHead>
                    <TableHead>Course</TableHead>
                    <TableHead>Issued</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {(data.certificates.data ?? []).map((c) => (
                    <TableRow key={c.id}>
                      <TableCell className="font-mono text-xs">{c.code}</TableCell>
                      <TableCell className="font-medium text-foreground">{c.recipient_name}</TableCell>
                      <TableCell className="text-muted-foreground">{c.course_title}</TableCell>
                      <TableCell className="text-muted-foreground">{fmt(c.issued_at)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </TabsContent>

          <TabsContent value="leads" className="mt-6 grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
              <h3 className="flex items-center gap-2 font-semibold text-foreground">
                <Mail className="h-4 w-4 text-primary" /> Newsletter subscribers (
                {(data.subscribers.data ?? []).length})
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                {(data.subscribers.data ?? []).map((s) => (
                  <li key={s.id} className="flex justify-between gap-3 border-b border-border pb-2">
                    <span>{s.email}</span>
                    <span className="shrink-0 text-xs">{fmt(s.created_at)}</span>
                  </li>
                ))}
                {(data.subscribers.data ?? []).length === 0 ? <li>No subscribers yet.</li> : null}
              </ul>
            </div>
            <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
              <h3 className="flex items-center gap-2 font-semibold text-foreground">
                <Users className="h-4 w-4 text-primary" /> Job applications (
                {(data.applications.data ?? []).length})
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                {(data.applications.data ?? []).map((a) => (
                  <li key={a.id} className="border-b border-border pb-2">
                    <span className="font-medium text-foreground">{a.full_name}</span> — {a.jobs?.title ?? "—"}
                    <div className="text-xs">
                      {a.email} · {fmt(a.created_at)}
                    </div>
                  </li>
                ))}
                {(data.applications.data ?? []).length === 0 ? <li>No applications yet.</li> : null}
              </ul>
            </div>
          </TabsContent>
        </Tabs>
      </section>
    </SiteLayout>
  );
}
