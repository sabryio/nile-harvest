import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";

export const Route = createFileRoute("/privacy")({
  component: PrivacyPage,
  head: () => ({
    meta: [
      { title: "Privacy Policy — Freshly Frozen" },
      {
        name: "description",
        content:
          "Privacy policy for Freshly Frozen Preservation Co. Learn how we collect, use, and protect your personal information.",
      },
    ],
  }),
});

function PrivacyPage() {
  return (
    <div className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="font-display text-5xl md:text-6xl leading-tight mb-8">
            Privacy Policy
          </h1>
          <p className="text-sm text-forest/60 mb-12">
            Last updated: July 2, 2026
          </p>

          <div className="prose prose-forest max-w-none space-y-8">
            <section>
              <h2 className="font-display text-3xl mb-4">
                Information We Collect
              </h2>
              <p className="leading-relaxed text-forest/80">
                When you submit an inquiry through our contact, wholesale, or
                quote request forms, we collect your name, email address, phone
                number, company name (if applicable), and the content of your
                message.
              </p>
            </section>

            <section>
              <h2 className="font-display text-3xl mb-4">
                How We Use Your Information
              </h2>
              <p className="leading-relaxed text-forest/80">
                We use the information you provide to respond to your inquiries,
                process wholesale partnership requests, and provide product
                quotes. We do not sell or share your personal information with
                third parties.
              </p>
            </section>

            <section>
              <h2 className="font-display text-3xl mb-4">Data Security</h2>
              <p className="leading-relaxed text-forest/80">
                We implement industry-standard security measures to protect your
                personal information. All form submissions are transmitted
                securely.
              </p>
            </section>

            <section>
              <h2 className="font-display text-3xl mb-4">Contact Us</h2>
              <p className="leading-relaxed text-forest/80">
                If you have questions about this privacy policy, please contact
                us at info@freshlyfrozen-eg.com.
              </p>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
