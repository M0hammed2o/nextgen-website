import { CheckCircle2 } from "lucide-react";
import Layout from "@/components/Layout";
import { Seo } from "@/components/site/Seo";
import { pageMeta } from "@/content/meta";
import { Button } from "@/components/ui/button";

const PaymentSuccess = () => {
  return (
    <Layout>
      <Seo {...pageMeta["/payment/success"]} />
      <section className="section">
        <div className="container-site max-w-xl">
          <div className="reveal text-center"
          >
            <CheckCircle2 className="mx-auto mb-6 h-16 w-16 text-emerald-ink" />
            <h1 className="text-3xl font-semibold mb-3">Thank you</h1>
            <p className="text-muted-foreground mb-8">
              You've returned from the payment page. Your order is confirmed only once the
              payment provider confirms the payment — check WhatsApp for your order
              confirmation from the restaurant.
            </p>
            <p className="text-sm text-muted-foreground mb-8">
              You can close this page now and return to your WhatsApp chat.
            </p>
            <Button asChild>
              <a href="/">Visit NextGen Intelligence</a>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default PaymentSuccess;
