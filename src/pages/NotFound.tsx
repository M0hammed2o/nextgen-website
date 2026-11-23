import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Seo } from "@/components/site/Seo";
import { pageMeta } from "@/content/meta";

const NotFound = () => (
  <Layout>
    <Seo {...pageMeta["*"]} />
    <section className="section">
      <div className="container-site max-w-xl text-center">
        <p className="font-mono text-sm text-muted-foreground">404</p>
        <h1 className="mt-3 text-4xl">This page doesn't exist.</h1>
        <p className="mt-4 text-muted-foreground">It may have moved during our redesign.</p>
        <div className="mt-8 flex justify-center gap-3">
          <Button asChild>
            <Link to="/">Go home</Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/solutions">View solutions</Link>
          </Button>
        </div>
      </div>
    </section>
  </Layout>
);

export default NotFound;
