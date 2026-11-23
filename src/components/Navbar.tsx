import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ChevronDown, Menu, X, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/brand/Logo";
import { SolutionIcon } from "@/components/site/SolutionIcon";
import { groupedSolutions } from "@/content/navigation";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

const links = [
  { label: "Our Work", to: "/our-work" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    "rounded-md px-3 py-2 text-[14px] font-medium transition-colors",
    isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground",
  );

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const menuRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<number>();
  const openedByHover = useRef(false);

  // Close menus on navigation
  useEffect(() => {
    setMobileOpen(false);
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen && !mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setMobileOpen(false);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (menuOpen && menuRef.current && !menuRef.current.contains(e.target as Node)) setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [menuOpen, mobileOpen]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const openMenu = () => {
    window.clearTimeout(closeTimer.current);
    openedByHover.current = true;
    setMenuOpen(true);
  };
  const scheduleClose = () => {
    closeTimer.current = window.setTimeout(() => {
      openedByHover.current = false;
      setMenuOpen(false);
    }, 150);
  };

  const solutionsActive = location.pathname.startsWith("/solutions");

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b bg-background/85 backdrop-blur-md transition-colors",
        scrolled || mobileOpen ? "border-border" : "border-transparent",
      )}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-charcoal focus:px-3 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <nav className="container-site flex h-16 items-center justify-between" aria-label="Main">
        <Link to="/" className="-ml-1 rounded-md p-1" aria-label={`${site.name} home`}>
          <Logo />
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>
          <div ref={menuRef} className="relative" onMouseEnter={openMenu} onMouseLeave={scheduleClose}>
            <button
              type="button"
              className={cn(
                "inline-flex items-center gap-1 rounded-md px-3 py-2 text-[14px] font-medium transition-colors",
                solutionsActive || menuOpen ? "text-foreground" : "text-muted-foreground hover:text-foreground",
              )}
              aria-expanded={menuOpen}
              aria-controls="solutions-menu"
              onClick={() => {
                // A mouse user's hover has already opened the menu — keep it open rather than toggling it shut.
                if (openedByHover.current) return setMenuOpen(true);
                setMenuOpen((v) => !v);
              }}
            >
              Solutions
              <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", menuOpen && "rotate-180")} aria-hidden="true" />
            </button>
            <div id="solutions-menu" hidden={!menuOpen} className="absolute left-1/2 top-full w-[820px] -translate-x-1/2 pt-3">
              <div className="rounded-2xl border border-border bg-card p-3 shadow-[0_24px_60px_-24px_rgba(32,36,38,0.28)]">
                <div className="grid grid-cols-3 gap-2">
                  {groupedSolutions.map((g) => (
                    <div key={g.id} className="rounded-xl p-2">
                      <p className="whitespace-nowrap px-2 pb-2 pt-1 font-mono text-[10.5px] font-medium uppercase tracking-[0.08em] text-muted-foreground">
                        {g.title}
                      </p>
                      <ul className="space-y-0.5">
                        {g.items.map((s) => (
                          <li key={s.slug}>
                            <Link
                              to={`/solutions/${s.slug}`}
                              className="group flex gap-3 rounded-lg p-2.5 transition-colors hover:bg-secondary focus-visible:bg-secondary"
                            >
                              <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-secondary text-charcoal group-hover:bg-card">
                                <SolutionIcon name={s.icon} className="h-4 w-4" />
                              </span>
                              <span>
                                <span className="block text-sm font-medium text-foreground">{s.shortName}</span>
                                <span className="mt-0.5 block text-[12.5px] leading-snug text-muted-foreground">{s.benefit}</span>
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <div className="mt-2 flex items-center justify-between rounded-xl bg-secondary px-4 py-3 text-sm">
                  <span className="text-muted-foreground">Not sure what fits? We also build custom systems.</span>
                  <span className="flex gap-5">
                    <Link to="/solutions" className="link-ink">
                      All solutions
                    </Link>
                    <Link to="/contact?topic=demo" className="link-ink">
                      Talk to us
                    </Link>
                  </span>
                </div>
              </div>
            </div>
          </div>
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} className={navLinkClass}>
              {l.label}
            </NavLink>
          ))}
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          <a
            href={site.appLoginUrl}
            className="rounded-md px-3 py-2 text-[14px] font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Login
          </a>
          <Button asChild size="sm">
            <Link to="/contact?topic=demo">Book a demo</Link>
          </Button>
        </div>

        <button
          type="button"
          className="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-md text-foreground lg:hidden"
          onClick={() => setMobileOpen((v) => !v)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </nav>

      {mobileOpen && (
        <div id="mobile-menu" className="h-[calc(100dvh-4rem)] overflow-y-auto border-t border-border bg-background lg:hidden">
          <div className="container-site flex flex-col py-4">
            <NavLink to="/" end className="border-b border-border py-3.5 text-base font-medium">
              Home
            </NavLink>
            {groupedSolutions.map((g) => (
              <div key={g.id} className="border-b border-border pb-3">
                <p className="eyebrow pb-1.5 pt-5">{g.title}</p>
                <ul>
                  {g.items.map((s) => (
                    <li key={s.slug}>
                      <Link to={`/solutions/${s.slug}`} className="flex min-h-[44px] items-center gap-3 text-[15px] text-foreground">
                        <SolutionIcon name={s.icon} className="h-4 w-4 text-muted-foreground" />
                        {s.shortName}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <Link to="/solutions" className="link-ink inline-block border-b border-border py-3.5 text-[15px]">
              All solutions
            </Link>
            {[...links, { label: "Research & Innovation", to: "/innovation" }].map((l) => (
              <NavLink key={l.to} to={l.to} className="border-b border-border py-3.5 text-base font-medium">
                {l.label}
              </NavLink>
            ))}
            <div className="mt-6 grid gap-3">
              <Button asChild size="lg">
                <Link to="/contact?topic=demo">Book a demo</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href={site.appLoginUrl}>
                  Login to dashboard <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
