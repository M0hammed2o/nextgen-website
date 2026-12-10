import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { recordFirstTouch } from "./lib/referral";

recordFirstTouch();

const root = document.getElementById("root")!;

const path = window.location.pathname.replace(/\/+$/, "") || "/";

// Prerendered pages (src/entry-server.tsx) are hydrated only when the markup belongs to this URL.
// SPA fallbacks (unknown URLs served index.html) and dev builds render from scratch instead.
if (root.dataset.prerendered === path && import.meta.env.VITE_HASH_ROUTER !== "1") {
  hydrateRoot(root, <App />);
} else {
  root.innerHTML = "";
  createRoot(root).render(<App />);
}
