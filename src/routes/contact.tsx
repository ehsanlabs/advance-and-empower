import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";
import { PageHero, SiteLayout } from "@/components/layout/SiteLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Tamkeen — Admissions & Support" },
      { name: "description", content: "Questions about admissions, cohorts or certification? Contact the Tamkeen team." },
      { property: "og:title", content: "Contact Tamkeen — Admissions & Support" },
      { property: "og:description", content: "Reach the Tamkeen admissions and support team." },
    ],
  }),
  component: ContactPage,
});

const schema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100),
  email: z.string().trim().email("Enter a valid email").max(255),
  subject: z.string().trim().max(150),
  message: z.string().trim().min(10, "Please add a little more detail").max(1500),
});

function ContactPage() {
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const parsed = schema.safeParse({
      name: fd.get("name"),
      email: fd.get("email"),
      subject: fd.get("subject") ?? "",
      message: fd.get("message"),
    });
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Please check the form.");
      return;
    }
    setBusy(true);
    const { error } = await supabase.from("contact_messages").insert(parsed.data);
    setBusy(false);
    if (error) {
      toast.error("Could not send your message. Please try again.");
      return;
    }
    e.currentTarget.reset();
    toast.success("Message sent. Our team replies within two working days.");
  }

  return (
    <SiteLayout>
      <PageHero eyebrow="Contact" title="Talk to the Tamkeen team" subtitle="Admissions, cohort schedules, certification and partnership enquiries." />
      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-3 lg:px-8">
        <div className="space-y-4">
          {[
            { icon: MapPin, label: "Campus", value: "Arfa Software Technology Park, Ferozepur Road, Lahore" },
            { icon: Phone, label: "Phone", value: "+92 42 111 000 100" },
            { icon: Mail, label: "Email", value: "info@tamkeen.gov.pk" },
          ].map((c) => (
            <div key={c.label} className="rounded-2xl border border-border bg-card p-5 shadow-soft">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                <c.icon className="h-5 w-5" />
              </span>
              <h2 className="mt-3 text-sm font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                {c.label}
              </h2>
              <p className="mt-1 text-sm text-foreground">{c.value}</p>
            </div>
          ))}
        </div>

        <form onSubmit={submit} className="rounded-2xl border border-border bg-card p-6 shadow-soft lg:col-span-2">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="name">Full name</Label>
              <Input id="name" name="name" maxLength={100} required className="mt-1.5" />
            </div>
            <div>
              <Label htmlFor="email">Email address</Label>
              <Input id="email" name="email" type="email" maxLength={255} required className="mt-1.5" />
            </div>
          </div>
          <div className="mt-4">
            <Label htmlFor="subject">Subject</Label>
            <Input id="subject" name="subject" maxLength={150} className="mt-1.5" />
          </div>
          <div className="mt-4">
            <Label htmlFor="message">Message</Label>
            <Textarea id="message" name="message" rows={6} maxLength={1500} required className="mt-1.5" />
          </div>
          <Button type="submit" size="lg" className="mt-6" disabled={busy}>
            {busy ? "Sending…" : "Send message"}
          </Button>
        </form>
      </section>
    </SiteLayout>
  );
}