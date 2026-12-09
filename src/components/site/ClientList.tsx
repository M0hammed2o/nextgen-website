import { Link } from "react-router-dom";
import { clientsFor } from "@/content/clients";
import { cn } from "@/lib/utils";

/** Businesses using a product, from the central client register (text only, no logos). */
export const ClientList = ({ product, className }: { product: string; className?: string }) => {
  const list = clientsFor(product);
  if (!list.length) return null;
  const named = list.filter((c) => c.named && c.permissions.name === "approved");
  const groups = list.filter((c) => !c.named);
  return (
    <div className={cn("text-sm", className)}>
      <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">Used by</p>
      {named.length > 0 && (
        <ul className="mt-3 flex flex-wrap gap-2">
          {named.map((c) => (
            <li key={c.id}>
              <Link to={`/our-work#${c.id}`} className="inline-flex min-h-[36px] items-center rounded-md border border-border bg-background px-3 font-medium text-foreground hover:border-foreground/30">
                {c.name}
              </Link>
            </li>
          ))}
        </ul>
      )}
      {groups.map((g) => (
        <p key={g.id} className="mt-3 leading-relaxed text-muted-foreground">
          {g.publicDescription}
        </p>
      ))}
    </div>
  );
};
