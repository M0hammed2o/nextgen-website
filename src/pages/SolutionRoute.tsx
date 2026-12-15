import { lazy } from "react";
import { Navigate, useParams } from "react-router-dom";
import { catalogueFileBySlug } from "@/content/generated/index-data";

/**
 * /solutions/:slug — loads only the catalogue group the product belongs to (generated mapping),
 * instead of the whole catalogue, then renders SolutionDetail.
 */
const page = (load: () => Promise<{ solutions: import("@/content/types").Solution[] }>) =>
  lazy(() =>
    Promise.all([load(), import("./SolutionDetail")]).then(([c, d]) => ({
      default: () => <d.default solutions={c.solutions} />,
    })),
  );

const groups = {
  hospitality: page(() => import("@/content/catalogue/hospitality").then((m) => ({ solutions: m.hospitalitySolutions }))),
  operations: page(() => import("@/content/catalogue/operations").then((m) => ({ solutions: m.operationsSolutions }))),
  property: page(() => import("@/content/catalogue/property").then((m) => ({ solutions: m.propertySolutions }))),
  construction: page(() => import("@/content/catalogue/construction").then((m) => ({ solutions: m.constructionSolutions }))),
  fleet: page(() => import("@/content/catalogue/fleet").then((m) => ({ solutions: m.fleetSolutions }))),
  "ai-security": page(() => import("@/content/catalogue/ai-security").then((m) => ({ solutions: m.aiSecuritySolutions }))),
} as const;

const SolutionRoute = () => {
  const { slug = "" } = useParams();
  const key = catalogueFileBySlug[slug] as keyof typeof groups | undefined;
  if (!key) return <Navigate to="/solutions" replace />;
  const Page = groups[key];
  return <Page />;
};

export default SolutionRoute;
