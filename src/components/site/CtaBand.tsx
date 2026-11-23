import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export const CtaBand = ({
  title = "Let's look at how your business runs.",
  lead = "Book a demo or a free consultation. We'll show you what's live today, what's coming, and what we'd build for you.",
  topic,
}: {
  title?: string;
  lead?: string;
  topic?: string;
}) => (
  <section className="dark-surface grid-hairline-dark">
    <div className="container-site flex flex-col items-start justify-between gap-8 py-16 md:flex-row md:items-end md:py-20">
      <div className="max-w-2xl">
        <h2 className="text-3xl leading-tight md:text-4xl">{title}</h2>
        <p className="mt-4 text-lg text-neutral">{lead}</p>
      </div>
      <div className="flex flex-wrap gap-3">
        <Button asChild size="lg">
          <Link to={topic ? `/contact?topic=${encodeURIComponent(topic)}` : "/contact"}>
            Book a demo <ArrowRight className="ml-1 h-4 w-4" aria-hidden="true" />
          </Link>
        </Button>
        <Button asChild size="lg" variant="outlineDark">
          <Link to="/solutions">Explore solutions</Link>
        </Button>
      </div>
    </div>
  </section>
);
