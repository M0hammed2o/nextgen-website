/**
 * First-touch referral category for contact enquiries — no cookies, no third-party scripts.
 * Stored in sessionStorage for the current tab only and sent with the contact form so the
 * enquiry email shows e.g. "ChatGPT · landing /solutions/proplyst".
 */
const KEY = "ng_first_touch";

export const classifyReferrer = (referrer: string, search = ""): string => {
  const utm = new URLSearchParams(search).get("utm_source");
  if (utm) return `utm:${utm.slice(0, 40)}`;
  if (!referrer) return "Direct or unknown";
  let host = "";
  try {
    host = new URL(referrer).hostname.replace(/^www\./, "");
  } catch {
    return "Unknown";
  }
  if (/(^|\.)chatgpt\.com$|(^|\.)openai\.com$/.test(host)) return "ChatGPT";
  if (/perplexity\.ai$/.test(host)) return "Perplexity";
  if (/(^|\.)gemini\.google\.com$/.test(host)) return "Gemini";
  if (/copilot\.microsoft\.com$/.test(host)) return "Microsoft Copilot";
  if (/claude\.ai$/.test(host)) return "Claude";
  if (/(^|\.)google\./.test(host)) return "Google Search";
  if (/(^|\.)bing\.com$/.test(host)) return "Bing";
  if (/duckduckgo\.com$/.test(host)) return "DuckDuckGo";
  if (/nextgenintelligence\.co\.za$/.test(host)) return "Internal";
  return `Referral: ${host.slice(0, 60)}`;
};

export const recordFirstTouch = () => {
  try {
    if (sessionStorage.getItem(KEY)) return;
    sessionStorage.setItem(KEY, `${classifyReferrer(document.referrer, window.location.search)} · landing ${window.location.pathname}`.slice(0, 200));
  } catch {
    /* storage unavailable — ignore */
  }
};

export const firstTouch = (): string => {
  try {
    return sessionStorage.getItem(KEY) ?? "";
  } catch {
    return "";
  }
};
