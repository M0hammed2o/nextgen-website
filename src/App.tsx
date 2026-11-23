import { lazy, Suspense } from "react";
import { BrowserRouter, HashRouter, Navigate, Route, Routes } from "react-router-dom";
import Index from "./pages/Index";

const Solutions = lazy(() => import("./pages/Solutions"));
const SolutionDetail = lazy(() => import("./pages/SolutionDetail"));
const OurWork = lazy(() => import("./pages/OurWork"));
const About = lazy(() => import("./pages/About"));
const Innovation = lazy(() => import("./pages/Innovation"));
const Founder = lazy(() => import("./pages/Founder"));
const GenBridge = lazy(() => import("./pages/GenBridge"));
const Pricing = lazy(() => import("./pages/Pricing"));
const Contact = lazy(() => import("./pages/Contact"));
const Privacy = lazy(() => import("./pages/Privacy"));
const Terms = lazy(() => import("./pages/Terms"));
const DataDeletion = lazy(() => import("./pages/DataDeletion"));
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
      <Route path="/our-work" element={<OurWork />} />
      <Route path="/about" element={<About />} />
      <Route path="/innovation" element={<Innovation />} />
      <Route path="/founder" element={<Founder />} />
      <Route path="/genbridge" element={<GenBridge />} />
      <Route path="/pricing" element={<Pricing />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/privacy" element={<Privacy />} />
      <Route path="/terms" element={<Terms />} />
      <Route path="/data-deletion" element={<DataDeletion />} />
      <Route path="/payment/success" element={<PaymentSuccess />} />
      <Route path="/payment/cancelled" element={<PaymentCancelled />} />
      {/* Legacy URLs (also 301-redirected by the Worker in production) */}
      <Route path="/industries" element={<Navigate to="/solutions" replace />} />
      <Route path="/how-it-works" element={<Navigate to="/about#approach" replace />} />
      <Route path="/solutions/property-management" element={<Navigate to="/solutions/proplyst" replace />} />
      <Route path="/solutions/fleet-management" element={<Navigate to="/solutions/fleet-governance" replace />} />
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
