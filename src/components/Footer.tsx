import { Link } from "react-router-dom";
import { Logo } from "@/components/brand/Logo";
import { orderedSolutions } from "@/content/navigation";
import { site } from "@/content/site";

const company = [
  { label: "About", to: "/about" },
  { label: "Our Work", to: "/our-work" },
  { label: "GenBridge", to: "/genbridge" },
  { label: "Research & Innovation", to: "/innovation" },
  { label: "Pricing approach", to: "/pricing" },
  { label: "Contact", to: "/contact" },
];

const legal = [
  { label: "Privacy Policy", to: "/privacy" },
  { label: "Terms & Conditions", to: "/terms" },
  { label: "Data Deletion", to: "/data-deletion" },
];

const Footer = () => (
  <footer className="dark-surface border-t border-white/5 bg-charcoal-deep">
    <div className="container-site py-16">
      <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="max-w-xs space-y-5">
          <Logo tone="dark" />
          <p className="text-sm leading-relaxed text-neutral">
            Practical business software and automation, built in {site.city}, {site.country}.
          </p>
          <address className="space-y-1.5 text-sm not-italic">
            <a href={`mailto:${site.email}`} className="block text-[#E9ECEA] hover:text-white">
              {site.email}
            </a>
            <a href={site.phoneHref} className="block text-[#E9ECEA] hover:text-white">
              {site.phoneDisplay}
            </a>
          </address>
        </div>

        <FooterCol title="Solutions" items={orderedSolutions.map((s) => ({ label: s.shortName, to: `/solutions/${s.slug}` }))} />
        <FooterCol title="Company" items={company} />
        <div className="space-y-8">
          <FooterCol title="Legal" items={legal} />
          <div>
            <h2 className="mb-3 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-neutral">Customers</h2>
            <a href={site.appLoginUrl} className="text-sm text-[#E9ECEA] hover:text-white">
              Dashboard login
            </a>
          </div>
        </div>
      </div>

      <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-8 text-xs text-neutral md:flex-row md:items-center md:justify-between">
        <p>
          © {new Date().getFullYear()} {site.legalName}. All rights reserved.
        </p>
        <p>
          {site.city}, {site.country}
        </p>
      </div>
    </div>
  </footer>
);

const FooterCol = ({ title, items }: { title: string; items: { label: string; to: string }[] }) => (
  <nav aria-label={title}>
    <h2 className="mb-3 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-neutral">{title}</h2>
    <ul className="space-y-2.5">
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
