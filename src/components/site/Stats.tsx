import { useI18n } from "@/lib/i18n";

export function Stats() {
  const { t } = useI18n();
  const stats = [
    { value: "42,000+", label: t("stat.learners") },
    { value: "12", label: t("stat.courses") },
    { value: "78%", label: t("stat.placement") },
    { value: "PKR 1.4B", label: t("stat.earned") },
  ];
  return (
    <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border shadow-soft lg:grid-cols-4">
      {stats.map((s) => (
        <div key={s.label} className="bg-card px-5 py-6 text-center">
          <div className="font-display text-2xl font-bold text-primary sm:text-3xl">{s.value}</div>
          <div className="mt-1 text-xs font-medium uppercase tracking-[0.1em] text-muted-foreground">
            {s.label}
          </div>
        </div>
      ))}
    </div>
  );
}