import pitbAsset from "@/assets/pitb-logo.jpg.asset.json";

export function Logo({ className = "h-12 w-auto" }: { className?: string }) {
  return <img src="/favicon.png" alt="Tamkeen" className={className} width={64} height={64} />;
}

export function PitbLogo({ className = "h-11 w-auto" }: { className?: string }) {
  return (
    <img
      src={pitbAsset.url}
      alt="Punjab Information Technology Board"
      className={`${className} mix-blend-multiply dark:mix-blend-normal dark:rounded-md dark:bg-white dark:p-0.5`}
      loading="lazy"
    />
  );
}

export function LogoLockup({ compact = false }: { compact?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <Logo className={compact ? "h-10 w-auto" : "h-12 w-auto"} />
      <span className="flex flex-col leading-none">
        <span className="font-display text-xl font-bold tracking-tight text-foreground">Tamkeen</span>
        <span className="hidden text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground sm:block">
          Bootcampus &amp; Freelance Training
        </span>
      </span>
    </span>
  );
}