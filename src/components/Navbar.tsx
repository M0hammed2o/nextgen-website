import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/brand/Logo";
import { SolutionIcon } from "@/components/site/SolutionIcon";
import { companyLinks, groupedSolutions, industryPages, orderedServices } from "@/content/navigation";
import { clientPlatforms, platformUrls } from "@/content/site";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

type MenuId = "solutions" | "services" | "company" | "login";

const triggerClass = (active: boolean) =>
  cn(
    "inline-flex items-center gap-1 rounded-md px-3 py-2 text-[14px] font-medium transition-colors",
    active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
  );

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [open, setOpen] = useState<MenuId | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<number>();
  const openedByHover = useRef<MenuId | null>(null);

  useEffect(() => {
    setMobileOpen(false);
    setOpen(null);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open && !mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        const trigger = open ? document.getElementById(`${open}-trigger`) : null;
        setOpen(null);
        setMobileOpen(false);
        trigger?.focus();
      }
    };
    const onClick = (e: MouseEvent) => {
      if (open && navRef.current && !navRef.current.contains(e.target as Node)) setOpen(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open, mobileOpen]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const hoverOpen = (id: MenuId) => {
    window.clearTimeout(closeTimer.current);
    openedByHover.current = id;
    setOpen(id);
  };
  const scheduleClose = () => {
    closeTimer.current = window.setTimeout(() => {
      openedByHover.current = null;
      setOpen(null);
    }, 160);
  };
  const toggle = (id: MenuId) => {
    // A mouse user's hover already opened this menu — keep it open rather than toggling it shut.
    if (openedByHover.current === id) {
      openedByHover.current = null;
      return setOpen(id);
    }
    setOpen((v) => (v === id ? null : id));
  };

  const trigger = (id: MenuId, label: string, active?: boolean) => (
    <button
      id={`${id}-trigger`}
      type="button"
      className={triggerClass(Boolean(active) || open === id)}
      aria-expanded={open === id}
      aria-controls={`${id}-menu`}
      onClick={() => toggle(id)}
    >
      {label}
      <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", open === id && "rotate-180")} aria-hidden="true" />
    </button>
  );

  const panel = "absolute top-full pt-3";
  const card = "rounded-2xl border border-border bg-card p-3 shadow-[0_24px_60px_-24px_rgba(32,36,38,0.28)]";

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b bg-background/90 backdrop-blur-md transition-colors",
        scrolled || mobileOpen || open ? "border-border" : "border-transparent",
      )}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-charcoal focus:px-3 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <nav ref={navRef} className="container-site relative flex h-16 items-center justify-between" aria-label="Main">
        <Link to="/" className="-ml-1 rounded-md p-1" aria-label={`${site.name} home`}>
          <Logo />
        </Link>

        <div className="hidden items-center gap-0.5 lg:flex">
          {/* Solutions mega-menu */}
          <div onMouseEnter={() => hoverOpen("solutions")} onMouseLeave={scheduleClose}>
            {trigger("solutions", "Solutions", location.pathname.startsWith("/solutions"))}
            <div id="solutions-menu" hidden={open !== "solutions"} className={cn(panel, "left-0 right-0")}>
              <div className={card}>
                <div className="grid grid-cols-5 gap-1">
                  {groupedSolutions.map((g) => (
                    <div key={g.id} className="rounded-xl p-2">
                      <p className="px-2 pb-2 pt-1 font-mono text-[10.5px] font-medium uppercase leading-snug tracking-[0.08em] text-muted-foreground">{g.title}</p>
                      <ul className="space-y-0.5">
                        {g.items.map((s) => (
                          <li key={s.slug}>
                            <Link
                              to={`/solutions/${s.slug}`}
                              className="group flex items-start gap-2.5 rounded-lg p-2 transition-colors hover:bg-secondary focus-visible:bg-secondary"
                            >
                              <SolutionIcon name={s.icon} className="mt-0.5 h-4 w-4 shrink-0 text-emerald-ink" />
                              <span className="text-[13.5px] font-medium leading-snug text-foreground">{s.shortName}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-border px-4 py-3 text-[13px]">
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-muted-foreground">Industries</span>
                  {industryPages.map((p) => (
                    <Link key={p.slug} to={`/industries/${p.slug}`} className="text-foreground hover:text-emerald-ink">
                      {p.name}
                    </Link>
                  ))}
                </div>
                <div className="mt-1 flex items-center justify-between gap-4 rounded-xl bg-secondary px-4 py-3 text-sm">
                  <span className="text-muted-foreground">Every capability is labelled Live, In testing, In development, Roadmap or Research.</span>
                  <span className="flex shrink-0 gap-5">
                    <Link to="/solutions" className="link-ink">
                      All solutions
                    </Link>
                    <a href={platformUrls.proplyst} target="_blank" rel="noopener noreferrer" className="link-ink inline-flex items-center gap-1">
                      Visit Proplyst <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Services */}
          <div className="relative" onMouseEnter={() => hoverOpen("services")} onMouseLeave={scheduleClose}>
            {trigger("services", "Services", location.pathname.startsWith("/services"))}
            <div id="services-menu" hidden={open !== "services"} className={cn(panel, "left-1/2 w-[440px] -translate-x-1/2")}>
              <div className={card}>
                <ul className="space-y-0.5">
                  {orderedServices.map((s) => (
                    <li key={s.slug}>
                      <Link to={`/services/${s.slug}`} className="group flex gap-3 rounded-lg p-2.5 transition-colors hover:bg-secondary focus-visible:bg-secondary">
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
                <Link to="/services" className="link-ink mt-1 block rounded-lg px-2.5 py-2 text-sm">
                  All services
                </Link>
              </div>
            </div>
          </div>

          {/* Company */}
          <div className="relative" onMouseEnter={() => hoverOpen("company")} onMouseLeave={scheduleClose}>
            {trigger("company", "Company")}
            <div id="company-menu" hidden={open !== "company"} className={cn(panel, "left-1/2 w-[260px] -translate-x-1/2")}>
              <ul className={cn(card, "space-y-0.5")}>
                {companyLinks.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className="block rounded-lg px-3 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary focus-visible:bg-secondary">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <NavLink to="/our-work" className={({ isActive }) => triggerClass(isActive)}>
            Our work
          </NavLink>
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          <div className="relative" onMouseEnter={() => hoverOpen("login")} onMouseLeave={scheduleClose}>
            {trigger("login", "Client login")}
            <div id="login-menu" hidden={open !== "login"} className={cn(panel, "right-0 w-[320px]")}>
              <ul className={cn(card, "space-y-0.5")}>
                {clientPlatforms.map((p) => (
                  <li key={p.href}>
                    <a href={p.href} target="_blank" rel="noopener noreferrer" className="flex items-start justify-between gap-3 rounded-lg p-2.5 transition-colors hover:bg-secondary focus-visible:bg-secondary">
                      <span>
                        <span className="block text-sm font-medium text-foreground">{p.name}</span>
                        <span className="mt-0.5 block text-[12.5px] text-muted-foreground">{p.description}</span>
                      </span>
                      <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <Button asChild size="sm">
            <Link to="/contact?topic=general-consultation">Book a consultation</Link>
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
        <div id="mobile-menu" className="h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-t border-border bg-background lg:hidden">
          <div className="container-site flex flex-col pb-10 pt-2">
            {groupedSolutions.map((g) => (
              <details key={g.id} className="group border-b border-border">
                <summary className="flex min-h-[52px] cursor-pointer list-none items-center justify-between text-base font-medium [&::-webkit-details-marker]:hidden">
                  {g.title}
                  <ChevronDown className="h-4 w-4 text-muted-foreground transition-transform group-open:rotate-180" aria-hidden="true" />
                </summary>
                <ul className="pb-3">
                  {g.items.map((s) => (
                    <li key={s.slug}>
                      <Link to={`/solutions/${s.slug}`} className="flex min-h-[44px] items-center gap-3 pl-1 text-[15px] text-foreground">
                        <SolutionIcon name={s.icon} className="h-4 w-4 text-muted-foreground" />
                        {s.shortName}
                      </Link>
                    </li>
                  ))}
                </ul>
              </details>
            ))}
            <details className="group border-b border-border">
              <summary className="flex min-h-[52px] cursor-pointer list-none items-center justify-between text-base font-medium [&::-webkit-details-marker]:hidden">
                Services
                <ChevronDown className="h-4 w-4 text-muted-foreground transition-transform group-open:rotate-180" aria-hidden="true" />
              </summary>
              <ul className="pb-3">
                {orderedServices.map((s) => (
                  <li key={s.slug}>
                    <Link to={`/services/${s.slug}`} className="flex min-h-[44px] items-center gap-3 pl-1 text-[15px]">
                      <SolutionIcon name={s.icon} className="h-4 w-4 text-muted-foreground" />
                      {s.shortName}
                    </Link>
                  </li>
                ))}
              </ul>
            </details>
            <details className="group border-b border-border">
              <summary className="flex min-h-[52px] cursor-pointer list-none items-center justify-between text-base font-medium [&::-webkit-details-marker]:hidden">
                Industries
                <ChevronDown className="h-4 w-4 text-muted-foreground transition-transform group-open:rotate-180" aria-hidden="true" />
              </summary>
              <ul className="pb-3">
                {industryPages.map((p) => (
                  <li key={p.slug}>
                    <Link to={`/industries/${p.slug}`} className="flex min-h-[44px] items-center pl-1 text-[15px]">
                      {p.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </details>
            <ul className="grid grid-cols-2 gap-x-4 border-b border-border py-3">
              {[{ label: "All solutions", to: "/solutions" }, { label: "Our work", to: "/our-work" }, ...companyLinks.filter((l) => l.to !== "/our-work")].map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="flex min-h-[44px] items-center text-[15px]">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="eyebrow pb-1 pt-5">Client login</p>
            <ul>
              {clientPlatforms.map((p) => (
                <li key={p.href}>
                  <a href={p.href} target="_blank" rel="noopener noreferrer" className="flex min-h-[44px] items-center justify-between text-[15px]">
                    {p.name}
                    <ArrowUpRight className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
            <Button asChild size="lg" className="mt-6">
              <Link to="/contact?topic=general-consultation">Book a free consultation</Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
