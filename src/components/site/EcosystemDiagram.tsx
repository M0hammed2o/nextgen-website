import { Cctv, ClipboardCheck, Droplets, MessageCircle, MonitorSmartphone, Truck, UtensilsCrossed, Building2, HardHat, Users } from "lucide-react";
import { cn } from "@/lib/utils";

const inputs = [
  { label: "WhatsApp", icon: MessageCircle },
  { label: "POS & tablets", icon: MonitorSmartphone },
  { label: "Cameras", icon: Cctv },
  { label: "Smart meters", icon: Droplets },
];

const layer = ["AI agents", "Automation", "Computer vision", "Integrations", "Audit trails"];

const outputs = [
  { label: "Orders & kitchen", icon: UtensilsCrossed },
  { label: "Tenants & units", icon: Building2 },
  { label: "Procurement", icon: ClipboardCheck },
  { label: "Sites & progress", icon: HardHat },
  { label: "Fleet", icon: Truck },
  { label: "Workforce", icon: Users },
];

/**
 * Conceptual architecture diagram for the homepage hero: channels feed an intelligence layer that
 * produces structured operational records. Decorative motion only; respects reduced motion.
 */
export const EcosystemDiagram = ({ className }: { className?: string }) => (
  <figure className={cn("dark-surface relative overflow-hidden rounded-2xl border border-white/10", className)}>
    <div className="grid-hairline-dark pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
    <div className="relative px-5 pb-6 pt-5 sm:px-7 sm:pb-7">
      <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-neutral">Conceptual architecture</p>

      <Row label="Where information arrives">
        {inputs.map((n) => (
          <Node key={n.label} {...n} />
        ))}
      </Row>

      <Connector />

      <div className="rounded-xl border border-[#10B981]/35 bg-[#10B981]/[0.07] p-4">
        <p className="text-[13px] font-semibold text-white">NextGen intelligence layer</p>
        <ul className="mt-3 flex flex-wrap gap-1.5">
          {layer.map((l) => (
            <li key={l} className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[12px] text-[#DDE3E0]">
              {l}
            </li>
          ))}
        </ul>
      </div>

      <Connector />

      <Row label="Structured operational records" wide>
        {outputs.map((n) => (
          <Node key={n.label} {...n} small />
        ))}
      </Row>
    </div>
    <figcaption className="sr-only">
      Diagram: messages, point-of-sale tablets, cameras and smart meters feed a NextGen intelligence layer of AI agents, automation,
      computer vision, integrations and audit trails, which produces structured records for orders, tenants, procurement, sites, fleet and
      workforce.
    </figcaption>
  </figure>
);

const Row = ({ label, children, wide }: { label: string; children: React.ReactNode; wide?: boolean }) => (
  <div className="mt-4">
    <p className="mb-2 text-[11px] text-neutral">{label}</p>
    <ul className={cn("grid grid-cols-2 gap-2", wide && "sm:grid-cols-3")}>{children}</ul>
  </div>
);

const Node = ({ label, icon: Icon, small }: { label: string; icon: React.ComponentType<{ className?: string }>; small?: boolean }) => (
  <li className={cn("flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.035] px-2.5", small ? "py-2" : "py-2.5")}>
    <Icon className="h-4 w-4 shrink-0 text-[#10B981]" aria-hidden="true" />
    <span className="truncate text-[12.5px] text-[#E6EAE8]">{label}</span>
  </li>
);

const Connector = () => (
  <div className="relative mx-auto h-7 w-px bg-white/15" aria-hidden="true">
    <span className="eco-pulse absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#10B981]" />
  </div>
);
