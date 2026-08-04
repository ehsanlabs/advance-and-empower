import { useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { Facebook, Linkedin, Mail, MapPin, Phone, Youtube } from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { LogoLockup } from "@/components/brand/Logo";
import { supabase } from "@/integrations/supabase/client";
import { useI18n } from "@/lib/i18n";

const emailSchema = z.string().trim().email().max(255);

const columns = [
  {
    title: "Programme",
    links: [
      { to: "/courses", label: "All courses" },
      { to: "/freelancing", label: "Freelancing track" },
      { to: "/instructors", label: "Instructors" },
      { to: "/resources", label: "Free resources" },
    ],
  },
  {
    title: "Organisation",
    links: [
      { to: "/about", label: "About Tamkeen" },
      { to: "/success-stories", label: "Success stories" },
      { to: "/careers", label: "Careers" },
      { to: "/gallery", label: "Gallery" },
    ],
  },
  {
    title: "Support",
    links: [
      { to: "/contact", label: "Contact us" },
      { to: "/verify", label: "Verify a certificate" },
      { to: "/blog", label: "News & blog" },
      { to: "/auth", label: "Student sign in" },
    ],
  },
] as const;

export function Footer() {
  const { t } = useI18n();
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);

  async function subscribe(e: FormEvent) {
    e.preventDefault();
    const parsed = emailSchema.safeParse(email);
    if (!parsed.success) {
      toast.error("Please enter a valid email address.");
      return;
    }
    setBusy(true);
    const { error } = await supabase
      .from("newsletter_subscribers")
      .insert({ email: parsed.data.toLowerCase() });
    setBusy(false);
    if (error && !error.message.includes("duplicate")) {
      toast.error("Could not subscribe right now. Please try again.");
      return;
    }
    setEmail("");
    toast.success("You're on the list. Cohort announcements are on the way.");
  }

  return (
    <footer className="mt-24 border-t border-border bg-secondary/40">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_2fr]">
          <div>
            <LogoLockup />
            <p className="mt-4 max-w-sm text-sm text-muted-foreground">
              Tamkeen is a fully funded advanced bootcampus and freelance training project,
              equipping young people with market-ready digital skills.
            </p>
            <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary" /> Arfa Software Technology Park, Lahore
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary" /> +92 42 111 000 100
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary" /> info@tamkeen.gov.pk
              </li>
            </ul>
            <div className="mt-5 flex gap-2">
              {[Facebook, Linkedin, Youtube].map((Icon, i) => (
                <span
                  key={i}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background text-muted-foreground"
                >
                  <Icon className="h-4 w-4" />
                </span>
              ))}
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-3">
            {columns.map((col) => (
              <div key={col.title}>
                <h3 className="text-sm font-semibold uppercase tracking-[0.1em] text-foreground">
                  {col.title}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.to}>
                      <Link
                        to={link.to}
                        className="text-sm text-muted-foreground transition-colors hover:text-primary"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 rounded-2xl border border-border bg-card p-6 shadow-soft sm:flex sm:items-center sm:justify-between sm:gap-6">
          <div>
            <h3 className="text-lg font-semibold text-foreground">{t("footer.newsletter")}</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              One email per cohort. No spam, unsubscribe any time.
            </p>
          </div>
          <form onSubmit={subscribe} className="mt-4 flex gap-2 sm:mt-0 sm:w-96">
            <Input
              type="email"
              required
              maxLength={255}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t("common.email")}
              aria-label={t("common.email")}
            />
            <Button type="submit" disabled={busy}>
              {t("footer.subscribe")}
            </Button>
          </form>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Tamkeen Bootcampus &amp; Freelance Training Project.{" "}
            {t("footer.rights")}
          </p>
          <p>Delivered in partnership with the Punjab Information Technology Board.</p>
        </div>
      </div>
    </footer>
  );
}