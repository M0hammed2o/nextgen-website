import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Download, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Seo } from "@/components/site/Seo";
import { pageMeta } from "@/content/meta";
import { LogoMark } from "@/components/brand/Logo";
import { StageBadge } from "@/components/site/StatusBadge";
import { caseStudies, founderFocus, founderIntro, skillGroups } from "@/content/founder";
import { projects } from "@/content/projects";
import { site } from "@/content/site";

const Founder = () => {
  const f = site.founder;
  useEffect(() => window.scrollTo(0, 0), []);
  return (
    <div className="min-h-screen bg-background">
      <Seo {...pageMeta["/founder"]} />
      <header className="border-b border-border">
        <div className="container-site flex h-16 items-center justify-between">
          <Link to="/about" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> NextGen Intelligence
          </Link>
          <span className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground">
            <LogoMark className="h-5 w-5" /> Engineering portfolio
          </span>
        </div>
      </header>

      <main id="main">
        <section className="border-b border-border">
          <div className="container-site grid gap-10 py-16 md:grid-cols-[auto_1fr] md:py-20">
            <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-2xl bg-charcoal text-2xl font-semibold text-white">
              {f.photoPath ? <img src={f.photoPath} alt={f.name} className="h-full w-full object-cover" /> : <span aria-hidden="true">MM</span>}
            </div>
            <div className="max-w-3xl">
              <h1 className="text-4xl md:text-5xl">{f.name}</h1>
              <p className="mt-3 text-lg text-foreground">{founderIntro.role}</p>
              <p className="mt-1 font-mono text-sm text-muted-foreground">
                {founderIntro.study} · {founderIntro.location}
              </p>
              <div className="mt-6 space-y-4 text-[17px] leading-relaxed text-muted-foreground">
                {founderIntro.summary.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <p className="mt-5 rounded-lg border border-border bg-card px-4 py-3 text-[15px]">
                <span className="font-medium">Role at NextGen:</span>{" "}
                <span className="text-muted-foreground">{founderIntro.engagement}</span>
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button asChild variant="dark">
                  <a href={f.githubUrl} target="_blank" rel="noopener noreferrer">
                    <Github className="h-4 w-4" aria-hidden="true" /> GitHub
                  </a>
                </Button>
                {f.linkedinUrl && (
                  <Button asChild variant="outline">
                    <a href={f.linkedinUrl} target="_blank" rel="noopener noreferrer">
                      <Linkedin className="h-4 w-4" aria-hidden="true" /> LinkedIn
                    </a>
                  </Button>
                )}
                {f.cvPath && (
                  <Button asChild variant="outline">
                    <a href={f.cvPath} download>
                      <Download className="h-4 w-4" aria-hidden="true" /> Download CV
                    </a>
                  </Button>
                )}
                <Button asChild variant="outline">
                  <a href={`mailto:${site.email}?subject=${encodeURIComponent(`For ${f.name}`)}`}>
                    <Mail className="h-4 w-4" aria-hidden="true" /> Email
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section className="section border-b border-border py-16 md:py-20" aria-labelledby="focus-h">
          <div className="container-site">
            <h2 id="focus-h" className="text-2xl md:text-3xl">Areas of focus</h2>
            <p className="mt-2 max-w-2xl text-muted-foreground">
              Founder of <Link to="/" className="link-ink">NextGen Intelligence</Link>, Durban. Current work and research areas:
            </p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {founderFocus.map((f) => (
                <li key={f.title} className="card-quiet p-6">
                  <h3 className="text-base">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section border-b border-border py-16 md:py-20">
          <div className="container-site">
            <h2 className="text-2xl md:text-3xl">Technical skills</h2>
            <p className="mt-2 text-muted-foreground">Technologies used in the projects and repositories below.</p>
            <dl className="mt-8 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
              {skillGroups.map((g) => (
                <div key={g.title} className="bg-card p-6">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">{g.title}</dt>
                  <dd className="mt-3 flex flex-wrap gap-2">
                    {g.items.map((i) => (
                      <span key={i} className="rounded-md bg-secondary px-2.5 py-1 text-sm">
                        {i}
                      </span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="section border-b border-border py-16 md:py-20">
          <div className="container-site">
            <h2 className="text-2xl md:text-3xl">Case studies</h2>
            <div className="mt-10 space-y-8">
              {caseStudies.map((c, idx) => (
                <article key={c.id} id={c.id} aria-labelledby={`${c.id}-title`} className="card-quiet scroll-mt-8 overflow-hidden">
                  <header className="border-b border-border p-6 md:p-8">
                    <p className="font-mono text-xs text-emerald-ink">Case study 0{idx + 1}</p>
                    <h3 id={`${c.id}-title`} className="mt-2 text-2xl">
                      {c.title}
                    </h3>
                    <p className="mt-2 max-w-3xl text-muted-foreground">{c.summary}</p>
                    <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies">
                      {c.technologies.map((t) => (
                        <li key={t} className="rounded-md bg-secondary px-2.5 py-1 font-mono text-[11px]">
                          {t}
                        </li>
                      ))}
                    </ul>
                  </header>
                  <div className="grid gap-8 p-6 md:grid-cols-2 md:p-8">
                    <CaseBlock title="Problem">
                      <p>{c.problem}</p>
                    </CaseBlock>
                    <CaseBlock title="Architecture">
                      <ul className="list-disc space-y-2 pl-5">
                        {c.architecture.map((a) => (
                          <li key={a}>{a}</li>
                        ))}
                      </ul>
                    </CaseBlock>
                    <CaseBlock title="My contribution">
                      <p>{c.contribution}</p>
                      <p className="mt-3">
                        <span className="font-medium text-foreground">Collaboration and AI assistance: </span>
                        {c.collaboration}
                      </p>
                    </CaseBlock>
                    <CaseBlock title="Testing and security">
                      <ul className="list-disc space-y-2 pl-5">
                        {c.testing.map((t) => (
                          <li key={t}>{t}</li>
                        ))}
                      </ul>
                    </CaseBlock>
                    <CaseBlock title="Outcome">
                      <p>{c.outcome}</p>
                    </CaseBlock>
                    <CaseBlock title="Lessons learned">
                      <ul className="list-disc space-y-2 pl-5">
                        {c.lessons.map((l) => (
                          <li key={l}>{l}</li>
                        ))}
                      </ul>
                    </CaseBlock>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 md:py-20">
          <div className="container-site">
            <h2 className="text-2xl md:text-3xl">Systems I've built through NextGen</h2>
            <p className="mt-2 max-w-2xl text-muted-foreground">
              Production and pilot systems for businesses in several industries. Source code for client systems is
              private.
            </p>
            <ul className="mt-8 divide-y divide-border border-y border-border">
              {projects.filter((p) => p.stage !== "proposal").map((p) => (
                <li key={p.id} className="grid gap-2 py-5 md:grid-cols-[220px_1fr_auto] md:items-center md:gap-6">
                  <span className="font-medium">{p.name}</span>
                  <span className="text-sm text-muted-foreground">{p.solution}</span>
                  <StageBadge stage={p.stage} />
                </li>
              ))}
            </ul>
            <Link to="/our-work" className="link-ink mt-6 inline-flex items-center gap-1 text-sm">
              Company portfolio <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-border py-8">
        <div className="container-site flex flex-col justify-between gap-2 text-xs text-muted-foreground sm:flex-row">
          <span>© {new Date().getFullYear()} {f.name}</span>
          <Link to="/" className="hover:text-foreground">
            nextgenintelligence.co.za
          </Link>
        </div>
      </footer>
    </div>
  );
};

const CaseBlock = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section>
    <h4 className="text-sm font-semibold">{title}</h4>
    <div className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{children}</div>
  </section>
);

export default Founder;
