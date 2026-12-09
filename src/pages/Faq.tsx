import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { Seo } from "@/components/site/Seo";
import { PageHeader } from "@/components/site/PageHeader";
import { FaqList } from "@/components/site/Blocks";
import { CtaBand } from "@/components/site/CtaBand";
import { pageMeta } from "@/content/meta";
import { generalFaqs } from "@/content/faqs";

const Faq = () => (
  <Layout>
    <Seo {...pageMeta["/faq"]} />
    <PageHeader
      eyebrow="Frequently asked questions"
      title="Answers before you get in touch."
      lead="Common questions about how we work, what we build and how our platforms relate to each other. Product-specific questions are answered on each solution page."
    />
    <section className="section">
      <div className="container-site grid gap-12 lg:grid-cols-[220px_1fr] lg:gap-16">
        <nav aria-label="Topics" className="lg:sticky lg:top-24 lg:self-start">
          <p className="eyebrow mb-4">Topics</p>
          <ul className="space-y-2 text-sm">
            {generalFaqs.map((g) => (
              <li key={g.id}>
                <a href={`#${g.id}`} className="text-muted-foreground hover:text-foreground">
                  {g.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="min-w-0 space-y-12">
          {generalFaqs.map((g) => (
            <section key={g.id} id={g.id} aria-labelledby={`${g.id}-h`} className="scroll-mt-24">
              <h2 id={`${g.id}-h`} className="text-2xl">
                {g.title}
              </h2>
              <FaqList faqs={g.faqs} className="mt-5" />
            </section>
          ))}
          <p className="text-[15px] text-muted-foreground">
            Still have a question?{" "}
            <Link to="/contact" className="link-ink">
              Contact us
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
    <CtaBand />
  </Layout>
);

export default Faq;
