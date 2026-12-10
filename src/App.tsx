import { lazy, Suspense } from "react";
import { BrowserRouter, HashRouter, Navigate, Route, Routes } from "react-router-dom";
import Index from "./pages/Index";
import { legalIndex } from "./content/generated/index-data";
import { spaRedirects } from "./content/redirects";

const Solutions = lazy(() => import("./pages/Solutions"));
const SolutionDetail = lazy(() => import("./pages/SolutionDetail"));
const Services = lazy(() => import("./pages/Services"));
const ServiceDetail = lazy(() => import("./pages/ServiceDetail"));
const OurWork = lazy(() => import("./pages/OurWork"));
const About = lazy(() => import("./pages/About"));
const Founder = lazy(() => import("./pages/Founder"));
const GenBridge = lazy(() => import("./pages/GenBridge"));
const Research = lazy(() => import("./pages/Research"));
const Partnerships = lazy(() => import("./pages/Partnerships"));
const IndustryDetail = lazy(() => import("./pages/IndustryDetail"));
const Trust = lazy(() => import("./pages/Trust"));
const Insights = lazy(() => import("./pages/Insights"));
const InsightDetail = lazy(() => import("./pages/InsightDetail"));
const Faq = lazy(() => import("./pages/Faq"));
const Support = lazy(() => import("./pages/Support"));
const Pricing = lazy(() => import("./pages/Pricing"));
const Contact = lazy(() => import("./pages/Contact"));
const LegalPage = lazy(() => import("./pages/LegalPage"));
const PaymentSuccess = lazy(() => import("./pages/PaymentSuccess"));
const PaymentCancelled = lazy(() => import("./pages/PaymentCancelled"));
const NotFound = lazy(() => import("./pages/NotFound"));

/** Static preview builds (no server rewrites) use hash routing. */
const Router = import.meta.env.VITE_HASH_ROUTER === "1" ? HashRouter : BrowserRouter;

export const AppRoutes = () => (
  <Suspense fallback={<div className="min-h-screen" aria-busy="true" />}>
    <Routes>
      <Route path="/" element={<Index />} />
      <Route path="/solutions" element={<Solutions />} />
      <Route path="/solutions/:slug" element={<SolutionDetail />} />
      <Route path="/services" element={<Services />} />
      <Route path="/services/:slug" element={<ServiceDetail />} />
      <Route path="/our-work" element={<OurWork />} />
      <Route path="/about" element={<About />} />
      <Route path="/founder" element={<Founder />} />
      <Route path="/genbridge" element={<GenBridge />} />
      <Route path="/research" element={<Research />} />
      <Route path="/partnerships" element={<Partnerships />} />
      <Route path="/industries/:slug" element={<IndustryDetail />} />
      <Route path="/trust" element={<Trust />} />
      <Route path="/insights" element={<Insights />} />
      <Route path="/insights/:slug" element={<InsightDetail />} />
      <Route path="/faq" element={<Faq />} />
      <Route path="/support" element={<Support />} />
      <Route path="/pricing" element={<Pricing />} />
      <Route path="/contact" element={<Contact />} />
      {/* /privacy, /terms, /data-deletion, /cookies, /acceptable-use, /responsible-ai — same data as the static HTML pages */}
      {legalIndex.map((d) => (
        <Route key={d.path} path={d.path} element={<LegalPage path={d.path} />} />
      ))}
      <Route path="/payment/success" element={<PaymentSuccess />} />
      <Route path="/payment/cancelled" element={<PaymentCancelled />} />
      {/* Legacy URLs (also 301-redirected by the Worker in production) */}
      {Object.entries(spaRedirects).map(([from, to]) => (
        <Route key={from} path={from} element={<Navigate to={to} replace />} />
      ))}
      <Route path="*" element={<NotFound />} />
    </Routes>
  </Suspense>
);

const App = () => (
  <Router>
    <AppRoutes />
  </Router>
);

export default App;
