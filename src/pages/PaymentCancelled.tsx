import { motion } from "framer-motion";
import { XCircle } from "lucide-react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";

const PaymentCancelled = () => {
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
            <XCircle className="mx-auto mb-6 h-16 w-16 text-muted-foreground" />
            <h1 className="text-3xl font-extrabold mb-3">Payment Cancelled</h1>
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
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default PaymentCancelled;
