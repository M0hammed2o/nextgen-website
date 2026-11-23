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
            <h1 className="text-3xl font-semibold mb-3">Payment Received!</h1>
            <p className="text-muted-foreground mb-8">
              Thank you — your payment has gone through successfully. We're confirming your
              order now; check WhatsApp for your order confirmation from the restaurant.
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
