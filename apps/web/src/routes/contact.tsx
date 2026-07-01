// General contact page with company information
// Phase 2: ContactForm component integrated

import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Mail, Phone, MapPin, Clock, CheckCircle2 } from "lucide-react";
import { ContactForm } from "@/components/forms/contact-form";
import { getContactInfo } from "@/lib/contact-info";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () => ({
    meta: [
      { title: "Contact Us — Freshly Frozen" },
      {
        name: "description",
        content:
          "Get in touch with Freshly Frozen. Request product information, certifications, or discuss partnership opportunities. We respond within 24 hours.",
      },
      { property: "og:title", content: "Contact Us — Freshly Frozen" },
      {
        property: "og:description",
        content:
          "Get in touch with Freshly Frozen. Request product information, certifications, or discuss partnership opportunities.",
      },
    ],
  }),
});

function ContactPage() {
  const contactInfo = getContactInfo();
  return (
    <div className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-xs font-medium tracking-[0.3em] uppercase text-harvest mb-4 block">
            Get in Touch
          </span>
          <h1 className="font-display text-5xl md:text-7xl leading-tight mb-6">
            We'd love to hear from you
          </h1>
          <p className="text-lg text-forest/70 max-w-[60ch]">
            Whether you're a home cook exploring our products, a buyer sourcing
            for your restaurant, or a procurement manager seeking wholesale
            partnerships — we're here to help.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            <div>
              <h2 className="font-display text-3xl mb-8">
                Contact Information
              </h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <Mail className="w-5 h-5 text-harvest shrink-0 mt-1" />
                  <div>
                    <dt className="text-xs uppercase tracking-[0.2em] font-medium text-forest/60 mb-1">
                      Email
                    </dt>
                    <dd>
                      <a
                        href={`mailto:${contactInfo.email}`}
                        className="text-forest hover:text-harvest transition-colors"
                      >
                        {contactInfo.email}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone className="w-5 h-5 text-harvest shrink-0 mt-1" />
                  <div>
                    <dt className="text-xs uppercase tracking-[0.2em] font-medium text-forest/60 mb-1">
                      Phone / WhatsApp
                    </dt>
                    <dd>
                      <a
                        href={`tel:${contactInfo.phone.replace(/\s/g, "")}`}
                        className="text-forest hover:text-harvest transition-colors"
                      >
                        {contactInfo.phone}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-harvest shrink-0 mt-1" />
                  <div>
                    <dt className="text-xs uppercase tracking-[0.2em] font-medium text-forest/60 mb-1">
                      Address
                    </dt>
                    <dd className="text-forest">{contactInfo.address}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Clock className="w-5 h-5 text-harvest shrink-0 mt-1" />
                  <div>
                    <dt className="text-xs uppercase tracking-[0.2em] font-medium text-forest/60 mb-1">
                      Business Hours
                    </dt>
                    <dd className="text-forest">{contactInfo.businessHours}</dd>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-forest/10 pt-8">
              <h3 className="font-display text-xl mb-4">What to expect</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-harvest shrink-0 mt-0.5" />
                  <span className="text-sm text-forest/70">
                    We respond to all inquiries within 24 hours during business
                    days
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-harvest shrink-0 mt-0.5" />
                  <span className="text-sm text-forest/70">
                    Wholesale quotes typically delivered within 48 hours
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-harvest shrink-0 mt-0.5" />
                  <span className="text-sm text-forest/70">
                    Product samples available for qualified wholesale buyers
                  </span>
                </li>
              </ul>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="bg-sage/20 rounded-2xl p-10 border border-forest/10">
              <h2 className="font-display text-3xl mb-6">Send us a message</h2>
              <ContactForm />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
