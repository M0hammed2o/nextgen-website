import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { AlertCircle, CheckCircle2, Loader2, Mail, MapPin, Phone } from "lucide-react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Seo } from "@/components/site/Seo";
import { pageMeta } from "@/content/meta";
import { contactIndustries, contactTopics, preferredContactOptions, type ContactTopic } from "@/lib/contact-options";
import { site } from "@/content/site";
import { firstTouch } from "@/lib/referral";
import { cn } from "@/lib/utils";

type Fields = { name: string; email: string; phone: string; company: string; topic: ContactTopic | ""; industry: string; preferredContact: string; message: string };
type Errors = Partial<Record<keyof Fields | "form", string>>;
type State = "idle" | "submitting" | "success" | "error";

/** Must match backend/app/marketing/contact.py MARKETING_CONSENT_WORDING (stored as consent evidence). */
const MARKETING_CONSENT_WORDING =
  "I would like to receive occasional emails from NextGen Intelligence about relevant products and services. I can unsubscribe at any time.";
const TURNSTILE_SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY as string | undefined;
/**
 * Email delivery is configured separately (Resend). Until VITE_CONTACT_ENABLED=1 is set at build time the
 * form is not offered, so it can never appear to succeed; visitors get direct email and phone instead.
 * The form, validation and /api/contact handler stay in place for activation.
 */
const CONTACT_ENABLED = import.meta.env.VITE_CONTACT_ENABLED === "1";
/**
 * Where the form posts. Same-origin /api/contact on Cloudflare/Vercel; on a static host (Render) set
 * VITE_CONTACT_ENDPOINT to an HTTPS backend URL (see docs/CONTACT_BACKEND.md). Never put secrets here.
 */
const CONTACT_ENDPOINT = (import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined) || "/api/contact";

const errorMessages: Record<string, string> = {
  rate_limited: "You've sent several messages in a short time. Please wait a minute and try again.",
  not_configured: "Our contact form is temporarily unavailable.",
  delivery_failed: "We couldn't deliver your message just now.",
  verification_failed: "We couldn't verify the request. Please try again.",
  forbidden_origin: "This form can only be submitted from our website.",
};

/** UUID v4. crypto.randomUUID needs a secure context and Safari 15.4+, so fall back to getRandomValues. */
const newKey = (): string => {
  if (typeof crypto.randomUUID === "function") return crypto.randomUUID();
  const b = crypto.getRandomValues(new Uint8Array(16));
  b[6] = (b[6] & 0x0f) | 0x40;
  b[8] = (b[8] & 0x3f) | 0x80;
  const h = Array.from(b, (x) => x.toString(16).padStart(2, "0")).join("");
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
};

const isTopic = (v: string | null): v is ContactTopic => !!v && contactTopics.some((t) => t.value === v);

const Contact = () => {
  const [params] = useSearchParams();
  const initialTopic = params.get("topic");
  const wantsPricing = params.get("type") === "pricing";

  const [fields, setFields] = useState<Fields>({
    name: "",
    email: "",
    phone: "",
    company: "",
    // Query-string values are applied after mount (below) so hydration of the prerendered page matches.
    topic: "",
    industry: "",
    preferredContact: "",
    message: "",
  });
  useEffect(() => {
    setFields((f) => ({
      ...f,
      topic: f.topic || (isTopic(initialTopic) ? initialTopic : ""),
      message: f.message || (wantsPricing ? "I'd like pricing information for " : ""),
    }));
  }, [initialTopic, wantsPricing]);
  const [honeypot, setHoneypot] = useState("");
  const [consultation, setConsultation] = useState(false);
  const [marketingConsent, setMarketingConsent] = useState(false);
  // One key per form instance: a double click or network retry can never create two enquiries.
  const idempotencyKey = useRef("");
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<State>("idle");
  const startedAt = useRef(Date.now());
  const turnstileRef = useRef<HTMLDivElement>(null);
  const [turnstileToken, setTurnstileToken] = useState<string>();
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!TURNSTILE_SITE_KEY) return;
    const w = window as unknown as {
      turnstile?: { render: (el: HTMLElement, o: Record<string, unknown>) => void };
      onTurnstileLoad?: () => void;
    };
    const render = () => {
      if (turnstileRef.current && w.turnstile) {
        w.turnstile.render(turnstileRef.current, {
          sitekey: TURNSTILE_SITE_KEY,
          callback: (t: string) => setTurnstileToken(t),
          "expired-callback": () => setTurnstileToken(undefined),
        });
      }
    };
    if (w.turnstile) return render();
    w.onTurnstileLoad = render;
    const s = document.createElement("script");
    s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?onload=onTurnstileLoad&render=explicit";
    s.async = true;
    document.head.appendChild(s);
  }, []);

  const update = <K extends keyof Fields>(key: K, value: Fields[K]) => {
    setFields((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (state === "submitting") return;

    if (!idempotencyKey.current) idempotencyKey.current = newKey();
    const payload = {
      ...fields,
      consultation,
      marketingConsent,
      idempotencyKey: idempotencyKey.current,
      website: honeypot,
      startedAt: startedAt.current,
      turnstileToken,
      source: firstTouch(),
    };
    // Validation library loaded on first submit; the server re-validates with the same schema.
    const { contactSchema } = await import("@/lib/contact-schema");
    const parsed = contactSchema.safeParse(payload);
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const k = String(issue.path[0]) as keyof Errors;
        next[k] ??= issue.message;
      }
      setErrors(next);
      const first = Object.keys(next)[0];
      document.getElementById(`contact-${first}`)?.focus();
      return;
    }
    if (TURNSTILE_SITE_KEY && !turnstileToken) {
      setErrors({ form: "Please complete the verification check." });
      return;
    }

    setState("submitting");
    setErrors({});
    try {
      const res = await fetch(CONTACT_ENDPOINT, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; fields?: Errors };
      if (res.ok && data.ok) {
        setState("success");
        return;
      }
      if (data.fields) setErrors(data.fields);
      setErrors((prev) => ({
        ...prev,
        form: errorMessages[res.status === 429 ? "rate_limited" : (data.error ?? "")] ?? (data.fields ? "Please check the highlighted fields." : "Something went wrong sending your message."),
      }));
      setState("error");
    } catch {
      setErrors({ form: "We couldn't reach our server. Check your connection and try again." });
      setState("error");
    } finally {
      requestAnimationFrame(() => statusRef.current?.focus());
    }
  };

  return (
    <Layout>
      <Seo {...pageMeta["/contact"]} />
      <section className="border-b border-border">
        <div className="container-site grid gap-14 pb-20 pt-14 md:pt-20 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div className="reveal">
            <p className="eyebrow mb-5">Contact</p>
            <h1 className="text-4xl leading-[1.08] md:text-5xl">Let's talk about your business.</h1>
            <p className="lead mt-6">
              Book a demo, request pricing or tell us about a problem you'd like solved. We usually reply within one
              business day.
            </p>

            <ul className="mt-10 space-y-5">
              <li>
                <a href={`mailto:${site.email}`} className="group flex items-start gap-4">
                  <span className="mt-0.5 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-card ring-1 ring-border">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-sm text-muted-foreground">Email</span>
                    <span className="font-medium group-hover:underline">{site.email}</span>
                  </span>
                </a>
              </li>
              <li>
                <a href={site.phoneHref} className="group flex items-start gap-4">
                  <span className="mt-0.5 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-card ring-1 ring-border">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-sm text-muted-foreground">Phone</span>
                    <span className="font-medium group-hover:underline">{site.phoneDisplay}</span>
                  </span>
                </a>
              </li>
              <li className="flex items-start gap-4">
                <span className="mt-0.5 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-card ring-1 ring-border">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-sm text-muted-foreground">Location</span>
                  <span className="font-medium">
                    {site.city}, {site.country}
                  </span>
                </span>
              </li>
            </ul>
          </div>

          <div className="card-quiet p-6 shadow-[0_24px_60px_-36px_rgba(32,36,38,0.35)] sm:p-8">
            {!CONTACT_ENABLED ? (
              <div role="status" className="py-2">
                <h2 className="text-2xl">Our online form is temporarily unavailable</h2>
                <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
                  We're finishing the email set-up for this form. Please contact us directly — we read every enquiry and respond as
                  soon as we can. Tell us a little about your business and what you'd like to improve.
                </p>
                <div className="mt-7 flex flex-wrap gap-3 [&_a]:h-auto [&_a]:min-h-11 [&_a]:max-w-full [&_a]:whitespace-normal [&_a]:break-all [&_a]:py-2.5 [&_a]:text-left sm:[&_a]:break-normal">
                  <Button asChild size="lg">
                    <a href={`mailto:${site.email}?subject=${encodeURIComponent("Website enquiry")}`}>
                      <Mail className="h-4 w-4" aria-hidden="true" /> Email {site.email}
                    </a>
                  </Button>
                  <Button asChild size="lg" variant="outline">
                    <a href={site.phoneHref}>
                      <Phone className="h-4 w-4" aria-hidden="true" /> Call {site.phoneDisplay}
                    </a>
                  </Button>
                </div>
              </div>
            ) : state === "success" ? (
              <div ref={statusRef} tabIndex={-1} role="status" className="py-10 text-center outline-none">
                <CheckCircle2 className="mx-auto h-12 w-12 text-primary" aria-hidden="true" />
                <h2 className="mt-5 text-2xl">Thanks — your message has been sent.</h2>
                <p className="mx-auto mt-3 max-w-sm text-muted-foreground">
                  We've received your enquiry and will reply to <strong className="text-foreground">{fields.email}</strong>{" "}
                  soon.
                </p>
                <Button asChild variant="outline" className="mt-8">
                  <Link to="/solutions">Explore our solutions</Link>
                </Button>
              </div>
            ) : (
              <form noValidate onSubmit={onSubmit} aria-describedby="contact-form-note" className="space-y-5">
                <h2 className="text-xl">Send an enquiry</h2>

                <div ref={statusRef} tabIndex={-1} aria-live="assertive" className="outline-none">
                  {errors.form && (
                    <div className="flex gap-3 rounded-lg border border-destructive/30 bg-destructive/5 p-4 text-sm" role="alert">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-destructive" aria-hidden="true" />
                      <div>
                        <p className="font-medium text-foreground">{errors.form}</p>
                        <p className="mt-1 text-muted-foreground">
                          You can also email{" "}
                          <a className="link-ink" href={`mailto:${site.email}`}>
                            {site.email}
                          </a>{" "}
                          or call{" "}
                          <a className="link-ink" href={site.phoneHref}>
                            {site.phoneDisplay}
                          </a>
                          .
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <Field id="name" label="Name" error={errors.name} required>
                    <input
                      id="contact-name"
                      name="name"
                      autoComplete="name"
                      value={fields.name}
                      onChange={(e) => update("name", e.target.value)}
                      maxLength={100}
                      {...aria("name", errors.name, true)}
                      className={inputClass(errors.name)}
                    />
                  </Field>
                  <Field id="email" label="Email" error={errors.email} required>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      inputMode="email"
                      value={fields.email}
                      onChange={(e) => update("email", e.target.value)}
                      maxLength={254}
                      {...aria("email", errors.email, true)}
                      className={inputClass(errors.email)}
                    />
                  </Field>
                  <Field id="phone" label="Phone" error={errors.phone} optional>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      inputMode="tel"
                      value={fields.phone}
                      onChange={(e) => update("phone", e.target.value)}
                      maxLength={30}
                      {...aria("phone", errors.phone)}
                      className={inputClass(errors.phone)}
                    />
                  </Field>
                  <Field id="company" label="Business name" error={errors.company} optional>
                    <input
                      id="contact-company"
                      name="company"
                      autoComplete="organization"
                      value={fields.company}
                      onChange={(e) => update("company", e.target.value)}
                      maxLength={120}
                      {...aria("company", errors.company)}
                      className={inputClass(errors.company)}
                    />
                  </Field>
                </div>

                <Field id="topic" label="What can we help with?" error={errors.topic} required>
                  <select
                    id="contact-topic"
                    name="topic"
                    value={fields.topic}
                    onChange={(e) => update("topic", e.target.value as ContactTopic)}
                    {...aria("topic", errors.topic, true)}
                    className={cn(inputClass(errors.topic), "appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%2212%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%2359625F%22 stroke-width=%222%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[right_0.9rem_center] bg-no-repeat pr-10")}
                  >
                    <option value="" disabled>
                      Choose a topic
                    </option>
                    {Array.from(new Set(contactTopics.map((t) => t.group))).map((g) => (
                      <optgroup key={g} label={g}>
                        {contactTopics
                          .filter((t) => t.group === g)
                          .map((t) => (
                            <option key={t.value} value={t.value}>
                              {t.label}
                            </option>
                          ))}
                      </optgroup>
                    ))}
                  </select>
                </Field>

                <div className="grid gap-5 sm:grid-cols-2">
                  <Field id="industry" label="Industry" error={errors.industry} optional>
                    <select
                      id="contact-industry"
                      name="industry"
                      value={fields.industry}
                      onChange={(e) => update("industry", e.target.value)}
                      {...aria("industry", errors.industry)}
                      className={cn(inputClass(errors.industry), "appearance-none pr-10")}
                    >
                      <option value="">Select (optional)</option>
                      {contactIndustries.map((i) => (
                        <option key={i} value={i}>
                          {i}
                        </option>
                      ))}
                    </select>
                  </Field>
                  <Field id="preferredContact" label="Preferred contact method" error={errors.preferredContact} optional>
                    <select
                      id="contact-preferredContact"
                      name="preferredContact"
                      value={fields.preferredContact}
                      onChange={(e) => update("preferredContact", e.target.value)}
                      {...aria("preferredContact", errors.preferredContact)}
                      className={cn(inputClass(errors.preferredContact), "appearance-none pr-10")}
                    >
                      <option value="">No preference</option>
                      {preferredContactOptions.map((o) => (
                        <option key={o} value={o}>
                          {o === "email" ? "Email" : "Phone"}
                        </option>
                      ))}
                    </select>
                  </Field>
                </div>

                <Field id="message" label="Your business requirements" error={errors.message} required>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={6}
                    value={fields.message}
                    onChange={(e) => update("message", e.target.value)}
                    maxLength={3000}
                    {...aria("message", errors.message, true)}
                    className={cn(inputClass(errors.message), "h-auto resize-y py-3")}
                  />
                </Field>

                <div className="space-y-3">
                  <label htmlFor="contact-consultation" className="flex items-start gap-3 text-sm leading-relaxed">
                    <input
                      id="contact-consultation"
                      name="consultation"
                      type="checkbox"
                      checked={consultation}
                      onChange={(e) => setConsultation(e.target.checked)}
                      className="mt-1 h-4 w-4 shrink-0 accent-[#047857]"
                    />
                    <span>I'd like a free, no-obligation consultation.</span>
                  </label>
                  <label htmlFor="contact-marketingConsent" className="flex items-start gap-3 text-sm leading-relaxed">
                    <input
                      id="contact-marketingConsent"
                      name="marketingConsent"
                      type="checkbox"
                      checked={marketingConsent}
                      onChange={(e) => setMarketingConsent(e.target.checked)}
                      className="mt-1 h-4 w-4 shrink-0 accent-[#047857]"
                    />
                    <span>
                      {MARKETING_CONSENT_WORDING} <span className="text-muted-foreground">(Optional.)</span>
                    </span>
                  </label>
                </div>

                {/* Honeypot: hidden from people and assistive tech */}
                <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
                  <label htmlFor="contact-website">Website</label>
                  <input
                    id="contact-website"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                {TURNSTILE_SITE_KEY && <div ref={turnstileRef} />}

                <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
                  <p id="contact-form-note" className="text-xs leading-relaxed text-muted-foreground">
                    We use your details to reply to you. We only send marketing emails if you tick the box above. See our{" "}
                    <Link to="/privacy" className="link-ink">
                      Privacy Policy
                    </Link>
                    .
                  </p>
                  <Button type="submit" size="lg" disabled={state === "submitting"} className="sm:min-w-[170px]">
                    {state === "submitting" ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> Sending…
                      </>
                    ) : (
                      "Send message"
                    )}
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </Layout>
  );
};

const inputClass = (error?: string) =>
  cn(
    "block h-11 w-full rounded-lg border bg-background px-3.5 text-[15px] text-foreground transition-colors placeholder:text-muted-foreground focus:border-emerald-ink focus:outline-none focus:ring-2 focus:ring-emerald-ink/20",
    error ? "border-destructive" : "border-input",
  );

const aria = (id: string, error?: string, required?: boolean) => ({
  "aria-required": required || undefined,
  "aria-invalid": error ? true : undefined,
  "aria-describedby": error ? `contact-${id}-error` : undefined,
});

const Field = ({
  id,
  label,
  error,
  required,
  optional,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  required?: boolean;
  optional?: boolean;
  children: React.ReactNode;
}) => (
  <div>
    <label htmlFor={`contact-${id}`} className="mb-1.5 flex items-baseline justify-between text-sm font-medium">
      <span>
        {label}
        {required && (
          <span className="text-destructive" aria-hidden="true">
            {" "}
            *
          </span>
        )}
      </span>
      {optional && <span className="text-xs font-normal text-muted-foreground">Optional</span>}
    </label>
    {children}
    {error && (
      <p id={`contact-${id}-error`} className="mt-1.5 text-sm text-destructive">
        {error}
      </p>
    )}
  </div>
);

export default Contact;
