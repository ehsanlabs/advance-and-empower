import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { BadgeCheck, XCircle } from "lucide-react";
import { PageHero, SiteLayout } from "@/components/layout/SiteLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/verify")({
  head: () => ({
    meta: [
      { title: "Verify a Certificate — Tamkeen" },
      { name: "description", content: "Employers can instantly verify any Tamkeen certificate using its public code." },
      { property: "og:title", content: "Verify a Certificate — Tamkeen" },
      { property: "og:description", content: "Instantly confirm the authenticity of a Tamkeen certificate." },
    ],
  }),
  component: VerifyPage,
});

type Result = { recipient_name: string; course_title: string; issued_at: string } | null;

function VerifyPage() {
  const [state, setState] = useState<"idle" | "busy" | "found" | "missing">("idle");
  const [result, setResult] = useState<Result>(null);

  async function check(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const code = String(new FormData(e.currentTarget).get("code") ?? "").trim();
    if (!code) return;
    setState("busy");
    const { data } = await supabase
      .from("certificates")
      .select("recipient_name, course_title, issued_at")
      .eq("code", code)
      .maybeSingle();
    if (data) {
      setResult(data);
      setState("found");
    } else {
      setResult(null);
      setState("missing");
    }
  }

  return (
    <SiteLayout>
      <PageHero
        eyebrow="Verification"
        title="Verify a Tamkeen certificate"
        subtitle="Enter the code printed on the certificate to confirm it is genuine."
      />
      <section className="mx-auto max-w-xl px-4 py-16 sm:px-6">
        <form onSubmit={check} className="flex gap-2">
          <Input name="code" maxLength={64} placeholder="e.g. TMK-2026-0A1B2C" aria-label="Certificate code" />
          <Button type="submit" disabled={state === "busy"}>
            Verify
          </Button>
        </form>

        {state === "found" && result ? (
          <div className="mt-8 rounded-2xl border border-border bg-accent p-6 text-accent-foreground shadow-soft">
            <BadgeCheck className="h-8 w-8" />
            <h2 className="mt-3 text-lg font-semibold">Certificate is valid</h2>
            <p className="mt-2 text-sm">
              Issued to <strong>{result.recipient_name}</strong> for{" "}
              <strong>{result.course_title}</strong> on{" "}
              {new Date(result.issued_at).toLocaleDateString("en-GB")}.
            </p>
          </div>
        ) : null}

        {state === "missing" ? (
          <div className="mt-8 rounded-2xl border border-border bg-card p-6 shadow-soft">
            <XCircle className="h-8 w-8 text-destructive" />
            <h2 className="mt-3 text-lg font-semibold text-foreground">No matching certificate</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Check the code and try again, or contact our support team.
            </p>
          </div>
        ) : null}
      </section>
    </SiteLayout>
  );
}