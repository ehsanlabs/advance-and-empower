import { useEffect, useState, type FormEvent } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { z } from "zod";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Sign in — Tamkeen Student Portal" },
      { name: "description", content: "Sign in or create your Tamkeen account to track courses, assignments and certificates." },
      { property: "og:title", content: "Sign in — Tamkeen Student Portal" },
      { property: "og:description", content: "Access your Tamkeen learning dashboard." },
    ],
  }),
  component: AuthPage,
});

const creds = z.object({
  email: z.string().trim().email("Enter a valid email").max(255),
  password: z.string().min(8, "Password must be at least 8 characters").max(72),
});

function AuthPage() {
  const navigate = useNavigate();
  const { session } = useAuth();
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (session) void navigate({ to: "/dashboard", replace: true });
  }, [session, navigate]);

  async function handle(e: FormEvent<HTMLFormElement>, mode: "in" | "up") {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const parsed = creds.safeParse({ email: fd.get("email"), password: fd.get("password") });
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Check your details.");
      return;
    }
    setBusy(true);
    if (mode === "in") {
      const { error } = await supabase.auth.signInWithPassword(parsed.data);
      setBusy(false);
      if (error) {
        toast.error(error.message);
        return;
      }
      toast.success("Welcome back.");
    } else {
      const { data, error } = await supabase.auth.signUp({
        ...parsed.data,
        options: {
          emailRedirectTo: window.location.origin,
          data: { full_name: String(fd.get("full_name") ?? "").slice(0, 100) },
        },
      });
      setBusy(false);
      if (error) {
        toast.error(error.message);
        return;
      }
      if (!data.session) toast.success("Check your email to confirm your account.");
    }
  }

  return (
    <SiteLayout>
      <section className="mx-auto max-w-md px-4 py-20 sm:px-6">
        <h1 className="text-center text-3xl font-bold text-foreground">Tamkeen student portal</h1>
        <p className="mt-2 text-center text-sm text-muted-foreground">
          Track your courses, assignments and certificates.
        </p>
        <Tabs defaultValue="signin" className="mt-8">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="signin">Sign in</TabsTrigger>
            <TabsTrigger value="signup">Create account</TabsTrigger>
          </TabsList>
          <TabsContent value="signin">
            <form
              onSubmit={(e) => handle(e, "in")}
              className="mt-6 space-y-4 rounded-2xl border border-border bg-card p-6 shadow-soft"
            >
              <div>
                <Label htmlFor="si-email">Email</Label>
                <Input id="si-email" name="email" type="email" required className="mt-1.5" />
              </div>
              <div>
                <Label htmlFor="si-pass">Password</Label>
                <Input id="si-pass" name="password" type="password" required className="mt-1.5" />
              </div>
              <Button type="submit" className="w-full" disabled={busy}>
                Sign in
              </Button>
            </form>
          </TabsContent>
          <TabsContent value="signup">
            <form
              onSubmit={(e) => handle(e, "up")}
              className="mt-6 space-y-4 rounded-2xl border border-border bg-card p-6 shadow-soft"
            >
              <div>
                <Label htmlFor="su-name">Full name</Label>
                <Input id="su-name" name="full_name" maxLength={100} required className="mt-1.5" />
              </div>
              <div>
                <Label htmlFor="su-email">Email</Label>
                <Input id="su-email" name="email" type="email" required className="mt-1.5" />
              </div>
              <div>
                <Label htmlFor="su-pass">Password</Label>
                <Input id="su-pass" name="password" type="password" required className="mt-1.5" />
              </div>
              <Button type="submit" className="w-full" disabled={busy}>
                Create account
              </Button>
            </form>
          </TabsContent>
        </Tabs>
      </section>
    </SiteLayout>
  );
}