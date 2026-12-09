import { getSolution } from "@/content/solutions";
import { StatusBadge } from "./StatusBadge";

/** Loaded lazily on the homepage so the full catalogue isn't in the main bundle. */
const PosHighlights = () => {
  const pos = getSolution("restaurant-pos");
  const features = (pos?.groups ?? []).flatMap((g) => g.features).filter((f) => f.status).slice(0, 5);
  return (
    <ul className="mt-6 divide-y divide-border border-y border-border text-[15px]">
      {features.map((f) => (
        <li key={f.name} className="flex items-center justify-between gap-4 py-3">
          {f.name}
          <StatusBadge status={f.status} />
        </li>
      ))}
    </ul>
  );
};

export default PosHighlights;
