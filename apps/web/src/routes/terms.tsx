import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";

export const Route = createFileRoute("/terms")({
  component: TermsPage,
  head: () => ({
    meta: [
      { title: "Terms of Service — Freshly Frozen" },
      {
        name: "description",
        content:
          "Terms of service for Freshly Frozen Preservation Co. Learn about our policies for product orders and wholesale partnerships.",
      },
    ],
  }),
});

function TermsPage() {
  return (
    <div className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="font-display text-5xl md:text-6xl leading-tight mb-8">
            Terms of Service
          </h1>
          <p className="text-sm text-forest/60 mb-12">
            Last updated: July 2, 2026
          </p>

          <div className="prose prose-forest max-w-none space-y-8">
            <section>
              <h2 className="font-display text-3xl mb-4">
                Acceptance of Terms
              </h2>
              <p className="leading-relaxed text-forest/80">
                By accessing and using this website, you accept and agree to be
                bound by the terms and provision of this agreement.
              </p>
            </section>

            <section>
              <h2 className="font-display text-3xl mb-4">Product Orders</h2>
              <p className="leading-relaxed text-forest/80">
                All product orders are subject to availability. Pricing and
                specifications are subject to change without notice. Wholesale
                pricing requires a valid partnership agreement.
              </p>
            </section>

            <section>
              <h2 className="font-display text-3xl mb-4">
                Wholesale Partnerships
              </h2>
              <p className="leading-relaxed text-forest/80">
                Wholesale partnership terms are negotiated individually based on
                volume, delivery location, and business requirements. Contact
                our wholesale team for a custom quote.
              </p>
            </section>

            <section>
              <h2 className="font-display text-3xl mb-4">
                Limitation of Liability
              </h2>
              <p className="leading-relaxed text-forest/80">
                Freshly Frozen Preservation Co. is not liable for any indirect,
                incidental, or consequential damages arising from the use of our
                products or website.
              </p>
            </section>

            <section>
              <h2 className="font-display text-3xl mb-4">Contact Us</h2>
              <p className="leading-relaxed text-forest/80">
                Questions about these terms? Contact us at
                info@freshlyfrozen-eg.com.
              </p>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
