import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronDown, Languages, Menu, Moon, Sun } from "lucide-react";
import { LogoLockup, PitbLogo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useI18n } from "@/lib/i18n";
import { useTheme } from "@/lib/theme";
import { useAuth } from "@/lib/auth";
import { cn } from "@/lib/utils";

const primaryNav = [
  { to: "/", key: "nav.home" },
  { to: "/about", key: "nav.about" },
  { to: "/courses", key: "nav.courses" },
  { to: "/freelancing", key: "nav.freelancing" },
  { to: "/instructors", key: "nav.instructors" },
] as const;

const moreNav = [
  { to: "/success-stories", key: "nav.success" },
  { to: "/resources", key: "nav.resources" },
  { to: "/blog", key: "nav.blog" },
  { to: "/careers", key: "nav.careers" },
  { to: "/gallery", key: "nav.gallery" },
  { to: "/verify", key: "nav.verify" },
] as const;

export function Header() {
  const { t, lang, setLang } = useI18n();
  const { theme, toggle } = useTheme();
  const { session, isAdmin } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        scrolled ? "glass-card shadow-soft" : "bg-background",
      )}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <Link to="/" className="flex shrink-0 items-center gap-3">
          <LogoLockup />
          <span className="mx-1 hidden h-12 w-px bg-border sm:block" />
          <span className="hidden shrink-0 items-center sm:flex" title="A Punjab Information Technology Board initiative">
            <PitbLogo className="h-16 w-auto" />
          </span>
        </Link>

        <nav className="mx-auto hidden items-center gap-1 lg:flex">
          {primaryNav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              activeProps={{ className: "bg-accent text-accent-foreground" }}
              className="rounded-full px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {t(item.key)}
            </Link>
          ))}
          <DropdownMenu>
            <DropdownMenuTrigger className="inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
              {t("nav.more")} <ChevronDown className="h-4 w-4" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-56">
              {moreNav.map((item) => (
                <DropdownMenuItem key={item.to} asChild>
                  <Link to={item.to}>{t(item.key)}</Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          <Link
            to="/contact"
            activeProps={{ className: "bg-accent text-accent-foreground" }}
            className="rounded-full px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            {t("nav.contact")}
          </Link>
        </nav>

        <div className="ms-auto flex items-center gap-2 lg:ms-0">
          <Button
            variant="ghost"
            size="icon"
            aria-label="Toggle language"
            onClick={() => setLang(lang === "en" ? "ur" : "en")}
          >
            <Languages className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon" aria-label="Toggle dark mode" onClick={toggle}>
            {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </Button>
          {session ? (
            <>
              {isAdmin ? (
                <Button asChild variant="outline" className="hidden sm:inline-flex">
                  <Link to="/admin">Admin</Link>
                </Button>
              ) : null}
              <Button asChild className="hidden sm:inline-flex">
                <Link to="/dashboard">{t("cta.dashboard")}</Link>
              </Button>
            </>
          ) : (
            <>
              <Button asChild variant="ghost" className="hidden sm:inline-flex">
                <Link to="/auth">{t("cta.signin")}</Link>
              </Button>
              <Button asChild className="hidden shadow-glow sm:inline-flex">
                <Link to="/courses">{t("cta.apply")}</Link>
              </Button>
            </>
          )}

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="lg:hidden" aria-label="Open menu">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80">
              <div className="mt-8 flex flex-col gap-1">
                {[...primaryNav, ...moreNav, { to: "/contact", key: "nav.contact" } as const].map(
                  (item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setOpen(false)}
                      className="rounded-lg px-3 py-2.5 text-base font-medium text-foreground hover:bg-muted"
                    >
                      {t(item.key)}
                    </Link>
                  ),
                )}
                <div className="mt-4 flex flex-col gap-2">
                  <Button asChild onClick={() => setOpen(false)}>
                    <Link to={session ? "/dashboard" : "/auth"}>
                      {session ? t("cta.dashboard") : t("cta.signin")}
                    </Link>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}