import { XCircle } from "lucide-react";
import Layout from "@/components/Layout";
import { Seo } from "@/components/site/Seo";
import { pageMeta } from "@/content/meta";
import { Button } from "@/components/ui/button";

const PaymentCancelled = () => {
  return (
    <Layout>
      <Seo {...pageMeta["/payment/cancelled"]} />
      <section className="section">
        <div className="container-site max-w-xl">
          <div className="reveal text-center"
          >
            <XCircle className="mx-auto mb-6 h-16 w-16 text-muted-foreground" />
            <h1 className="text-3xl font-semibold mb-3">Payment Cancelled</h1>
            <p className="text-muted-foreground mb-8">
              Your payment was not completed. Your order hasn't been charged — go back to your
              WhatsApp chat with the restaurant to try again or choose another payment method.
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

export default PaymentCancelled;
