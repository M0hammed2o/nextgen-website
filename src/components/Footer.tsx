import { Link } from "react-router-dom";
import { Logo } from "@/components/brand/Logo";
import { companyLinks, industryPages, orderedServices, orderedSolutions } from "@/content/navigation";
import { legalIndex } from "@/content/generated/index-data";
import { platformUrls, site } from "@/content/site";

const external = [
  { label: "Restaurant POS login", href: site.appLoginUrl },
  { label: "Proplyst", href: platformUrls.proplyst },
  { label: "GenBridge", href: platformUrls.genbridge },
];

const Footer = () => (
  <footer className="dark-surface border-t border-white/5 bg-charcoal-deep">
    <div className="container-site py-16">
      <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.15fr_1.45fr_1fr_1fr_1fr] lg:gap-10">
        <div className="max-w-xs space-y-5">
          <Logo tone="dark" />
          <p className="text-sm leading-relaxed text-neutral">
            Intelligent software, artificial intelligence and automation for South African businesses. Built in {site.city}.
          </p>
          <address className="space-y-1.5 text-sm not-italic">
            <a href={`mailto:${site.email}`} className="block text-[#E9ECEA] hover:text-white">
              {site.email}
            </a>
            <a href={site.phoneHref} className="block text-[#E9ECEA] hover:text-white">
              {site.phoneDisplay}
            </a>
            <span className="block text-neutral">
              {site.city}, {site.region}, {site.country}
            </span>
          </address>
        </div>

        <FooterCol title="Solutions" items={orderedSolutions.map((s) => ({ label: s.shortName, to: `/solutions/${s.slug}` }))} twoCol />
        <div className="space-y-10">
          <FooterCol title="Services" items={orderedServices.map((s) => ({ label: s.shortName, to: `/services/${s.slug}` }))} />
          <FooterCol title="Industries" items={industryPages.map((p) => ({ label: p.name, to: `/industries/${p.slug}` }))} />
        </div>
        <FooterCol title="Company" items={[...companyLinks, { label: "Founder", to: "/founder" }, { label: "FAQ", to: "/faq" }, { label: "Support", to: "/support" }, { label: "Pricing approach", to: "/pricing" }]} />
        <div className="space-y-10">
          <FooterCol title="Legal" items={legalIndex.map((d) => ({ label: d.title, to: d.path }))} />
          <nav aria-label="Platforms">
            <h2 className="mb-3 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-neutral">Platforms</h2>
            <ul className="space-y-2.5">
              {external.map((e) => (
                <li key={e.href}>
                  <a href={e.href} target="_blank" rel="noopener noreferrer" className="text-sm text-[#E9ECEA] hover:text-white">
                    {e.label} <span aria-hidden="true">↗</span>
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-8 text-xs text-neutral md:flex-row md:items-center md:justify-between">
        <p>
          © {new Date().getFullYear()} {site.legalName}. All rights reserved.
        </p>
        <p>Proplyst, GenBridge Fleet Governance and GenBridge Construction are platforms of GENBRIDGE (Pty) Ltd.</p>
      </div>
    </div>
  </footer>
);

const FooterCol = ({ title, items, twoCol }: { title: string; items: { label: string; to: string }[]; twoCol?: boolean }) => (
  <nav aria-label={title}>
    <h2 className="mb-3 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-neutral">{title}</h2>
    <ul className={twoCol ? "grid grid-cols-2 gap-x-4 gap-y-2.5 sm:grid-cols-1 lg:grid-cols-2" : "space-y-2.5"}>
      {items.map((i) => (
        <li key={i.to}>
          <Link to={i.to} className="text-sm text-[#E9ECEA] transition-colors hover:text-white">
            {i.label}
          </Link>
        </li>
      ))}
    </ul>
  </nav>
);

export default Footer;
