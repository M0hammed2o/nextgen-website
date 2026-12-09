import { useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { illustrations, type Illustration, type IllustrationEvent } from "@/content/illustrations";
import type { IllustrationId } from "@/content/types";
import { cn } from "@/lib/utils";

const STEP_MS = 1500;

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

/**
 * Interactive, conceptual "how it works" demonstration. Plays once when scrolled into view,
 * can be paused and replayed, and shows everything at once with reduced motion.
 * Always labelled as illustrative sample data.
 */
export const FlowIllustration = ({ id, className, dark = true }: { id: IllustrationId; className?: string; dark?: boolean }) => {
  const data = illustrations[id];
  const total = data.events.length;
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(1);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);

  // Start when visible (or immediately show everything with reduced motion / no observer)
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined" || prefersReducedMotion()) {
      setShown(total);
      setStarted(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          setPlaying(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [total]);

  useEffect(() => {
    if (!playing) return;
    if (shown >= total) {
      setPlaying(false);
      return;
    }
    const t = window.setTimeout(() => setShown((n) => n + 1), STEP_MS);
    return () => window.clearTimeout(t);
  }, [playing, shown, total]);

  const visible = data.events.slice(0, started ? shown : total);
  const stage = visible.length ? visible[visible.length - 1].stage : 0;
  const finished = shown >= total;

  return (
    <figure
      ref={ref}
      className={cn(
        "overflow-hidden rounded-2xl border",
        dark ? "dark-surface border-white/10" : "border-border bg-card",
        className,
      )}
    >
      <div className={cn("flex items-center justify-between gap-3 border-b px-4 py-2.5", dark ? "border-white/10" : "border-border")}>
        <span className={cn("font-mono text-[10.5px] uppercase tracking-[0.12em]", dark ? "text-neutral" : "text-muted-foreground")}>
          Illustrative · sample data
        </span>
        <div className="flex items-center gap-1">
          <IconButton
            dark={dark}
            label={playing ? "Pause demonstration" : finished ? "Replay demonstration" : "Play demonstration"}
            onClick={() => {
              if (finished) {
                setShown(1);
                setPlaying(true);
              } else setPlaying((p) => !p);
            }}
          >
            {playing ? <Pause className="h-3.5 w-3.5" /> : finished ? <RotateCcw className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          </IconButton>
        </div>
      </div>

      <StageTrack stages={data.stages} current={stage} dark={dark} />

      {data.meters && <MeterBalance meters={data.meters} dark={dark} />}
      {data.tank && <TankStages current={stage} dark={dark} />}

      <ol className={cn("space-y-2.5 px-4 pb-5 pt-1 sm:px-5", data.variant === "chat" && "min-h-[300px]")}>
        {visible.map((e, i) =>
          data.variant === "chat" && (e.kind === "in" || e.kind === "out") ? (
            <ChatBubble key={i} e={e} dark={dark} />
          ) : (
            <EventRow key={i} e={e} dark={dark} />
          ),
        )}
      </ol>
      <figcaption className={cn("border-t px-4 py-3 text-[13px] leading-relaxed sm:px-5", dark ? "border-white/10 text-neutral" : "border-border text-muted-foreground")}>
        <span className="font-medium">{data.title}.</span> {data.caption}
      </figcaption>
    </figure>
  );
};

const IconButton = ({ children, label, onClick, dark }: { children: React.ReactNode; label: string; onClick: () => void; dark: boolean }) => (
  <button
    type="button"
    onClick={onClick}
    aria-label={label}
    title={label}
    className={cn(
      "inline-flex h-11 w-11 items-center justify-center rounded-md transition-colors",
      dark ? "text-[#E2E6E4] hover:bg-white/10" : "text-foreground hover:bg-secondary",
    )}
  >
    {children}
  </button>
);

const StageTrack = ({ stages, current, dark }: { stages: string[]; current: number; dark: boolean }) => (
  <ol className="grid gap-1 px-4 pb-3 pt-4 sm:px-5" style={{ gridTemplateColumns: `repeat(${stages.length}, minmax(0, 1fr))` }} aria-label="Stages">
    {stages.map((s, i) => {
      const state = i < current ? "done" : i === current ? "current" : "todo";
      return (
        <li key={s} className="min-w-0" aria-current={state === "current" ? "step" : undefined}>
          <span
            className={cn(
              "block h-1 rounded-full transition-colors duration-500",
              state === "todo" ? (dark ? "bg-white/10" : "bg-border") : "bg-[#10B981]",
              state === "current" && "opacity-70",
            )}
          />
          <span
            className={cn(
              "mt-2 block truncate text-[11px] font-medium",
              state === "todo" ? (dark ? "text-[#8D9692]" : "text-muted-foreground") : dark ? "text-white" : "text-foreground",
            )}
          >
            {s}
          </span>
        </li>
      );
    })}
  </ol>
);

const kindDot: Record<IllustrationEvent["kind"], string> = {
  in: "bg-[#7C93B3]",
  out: "bg-[#10B981]",
  system: "bg-[#A7B0AC]",
  alert: "bg-[#D69E2E]",
  done: "bg-[#10B981]",
};

const EventRow = ({ e, dark }: { e: IllustrationEvent; dark: boolean }) => (
  <li
    className={cn(
      "flow-in flex gap-3 rounded-lg border px-3.5 py-2.5",
      dark ? "border-white/10 bg-white/[0.03]" : "border-border bg-background",
      e.kind === "alert" && (dark ? "border-[#D69E2E]/35" : "border-[#B7791F]/35"),
    )}
  >
    <span className={cn("mt-1.5 h-2 w-2 shrink-0 rounded-full", kindDot[e.kind])} aria-hidden="true" />
    <span className="min-w-0">
      <span className={cn("block font-mono text-[10.5px] uppercase tracking-[0.08em]", dark ? "text-neutral" : "text-muted-foreground")}>{e.actor}</span>
      <span className={cn("mt-0.5 block text-[13.5px] leading-snug", dark ? "text-[#EEF1EF]" : "text-foreground")}>{e.text}</span>
    </span>
  </li>
);

const ChatBubble = ({ e, dark }: { e: IllustrationEvent; dark: boolean }) => {
  const incoming = e.kind === "in";
  return (
    <li className={cn("flow-in flex", incoming ? "justify-start" : "justify-end")}>
      <span
        className={cn(
          "max-w-[85%] rounded-2xl px-3.5 py-2 text-[13.5px] leading-snug",
          incoming
            ? dark
              ? "rounded-bl-md bg-white/[0.08] text-[#EEF1EF]"
              : "rounded-bl-md bg-secondary text-foreground"
            : "rounded-br-md bg-[#CFF3E3] text-[#0B3B2C]",
        )}
      >
        <span className={cn("block text-[10.5px] font-medium", incoming ? (dark ? "text-neutral" : "text-muted-foreground") : "text-[#1F5F48]")}>{e.actor}</span>
        {e.text}
      </span>
    </li>
  );
};

const MeterBalance = ({ meters, dark }: { meters: NonNullable<Illustration["meters"]>; dark: boolean }) => {
  const unitsTotal = meters.units.reduce((a, u) => a + u.kl, 0);
  const residual = meters.main - unitsTotal;
  const max = meters.main;
  const bar = (kl: number) => `${Math.max(4, (kl / max) * 100)}%`;
  return (
    <div className="px-4 pb-4 sm:px-5" aria-label={`Sample readings: main meter ${meters.main} kilolitres, units ${unitsTotal}, estimated residual ${residual}`}>
      <div className={cn("rounded-lg border p-3.5", dark ? "border-white/10 bg-white/[0.03]" : "border-border bg-background")}>
        <dl className="grid grid-cols-3 gap-2 text-center">
          {[
            ["Main meter", `${meters.main} kL`],
            ["Unit meters", `${unitsTotal} kL`],
            ["Residual (est.)", `${residual} kL`],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className={cn("text-[10.5px]", dark ? "text-neutral" : "text-muted-foreground")}>{k}</dt>
              <dd className={cn("mt-0.5 font-mono text-[15px] font-medium", dark ? "text-white" : "text-foreground")}>{v}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-3 flex h-16 items-end gap-1.5" aria-hidden="true">
          {meters.units.map((u) => (
            <span key={u.label} className="flex-1 rounded-t bg-[#7C93B3]/70" style={{ height: bar(u.kl) }} title={`${u.label}: ${u.kl} kL`} />
          ))}
          <span className="flex-1 rounded-t bg-[#D69E2E]/80" style={{ height: bar(residual) }} title={`Residual: ${residual} kL`} />
        </div>
        <p className={cn("mt-2 text-[11px]", dark ? "text-neutral" : "text-muted-foreground")}>Blue: unit meters · Amber: estimated residual</p>
      </div>
    </div>
  );
};

const TankStages = ({ current, dark }: { current: number; dark: boolean }) => {
  // Five stages drawn as a simple tank elevation; completed parts are filled.
  const filled = (n: number) => (current >= n ? "#10B981" : dark ? "rgba(255,255,255,0.10)" : "#DDE2DF");
  const shellCourses = current >= 3 ? 6 : current >= 2 ? 3 : 0;
  return (
    <div className="px-4 pb-4 sm:px-5" aria-hidden="true">
      <svg viewBox="0 0 320 120" className={cn("w-full rounded-lg border", dark ? "border-white/10 bg-white/[0.03]" : "border-border bg-background")}>
        <rect x="40" y="100" width="240" height="8" rx="2" fill={filled(0)} />
        {Array.from({ length: 6 }).map((_, i) => (
          <rect key={i} x="70" y={88 - i * 11} width="180" height="9" rx="1" fill={i < shellCourses ? "#10B981" : dark ? "rgba(255,255,255,0.07)" : "#E7EBE8"} opacity={i < shellCourses ? 0.55 + i * 0.07 : 1} />
        ))}
        <path d={`M70 ${current >= 2 ? 22 : 86} Q160 ${current >= 2 ? 4 : 70} 250 ${current >= 2 ? 22 : 86}`} fill="none" stroke={filled(1)} strokeWidth="4" />
        {current >= 4 && <circle cx="268" cy="20" r="7" fill="#D69E2E" />}
      </svg>
    </div>
  );
};
