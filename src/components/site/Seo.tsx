import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { site } from "@/content/site";

interface SeoProps {
  title: string;
  description: string;
  /** Set true for pages that should not be indexed */
  noindex?: boolean;
}

const setMeta = (selector: string, attr: "name" | "property", key: string, content: string) => {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
};

/** Keeps title/description/canonical/OG tags in sync on client-side navigation. */
export const Seo = ({ title, description, noindex }: SeoProps) => {
  const { pathname } = useLocation();
  useEffect(() => {
    const fullTitle = title.includes(site.name) ? title : `${title} | ${site.name}`;
    document.title = fullTitle;
    const url = `${site.url}${pathname === "/" ? "/" : pathname.replace(/\/$/, "")}`;
    setMeta('meta[name="description"]', "name", "description", description);
    setMeta('meta[property="og:title"]', "property", "og:title", fullTitle);
    setMeta('meta[property="og:description"]', "property", "og:description", description);
    setMeta('meta[property="og:url"]', "property", "og:url", url);
    setMeta('meta[name="robots"]', "name", "robots", noindex ? "noindex, nofollow" : "index, follow");
    let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = document.createElement("link");
      link.rel = "canonical";
      document.head.appendChild(link);
    }
    link.href = url;
  }, [title, description, noindex, pathname]);
  return null;
};
