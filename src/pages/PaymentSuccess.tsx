import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";

const PaymentSuccess = () => {
  return (
    <Layout>
      <section className="section-padding">
        <div className="container-narrow max-w-xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="text-center"
          >
            <CheckCircle2 className="mx-auto mb-6 h-16 w-16 text-primary" />
            <h1 className="text-3xl font-extrabold mb-3">Payment Received!</h1>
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
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default PaymentSuccess;
