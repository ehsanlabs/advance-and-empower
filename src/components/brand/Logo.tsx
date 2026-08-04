import logo from "@/assets/tamkeen-logo.png";

export function Logo({ className = "h-10 w-auto" }: { className?: string }) {
  return <img src={logo} alt="Tamkeen" className={className} width={160} height={160} />;
}

export function LogoLockup({ compact = false }: { compact?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <Logo className={compact ? "h-8 w-auto" : "h-10 w-auto"} />
      <span className="flex flex-col leading-none">
        <span className="font-display text-lg font-bold tracking-tight text-foreground">Tamkeen</span>
        <span className="hidden text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground sm:block">
          Bootcampus &amp; Freelance Training
        </span>
      </span>
    </span>
  );
}