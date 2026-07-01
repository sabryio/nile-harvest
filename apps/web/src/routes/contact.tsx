// General contact page with company information
// Phase 1: Display contact information placeholders
// Phase 2: Will add ContactForm component

import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Mail, Phone, MapPin, Clock, CheckCircle2 } from "lucide-react";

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

// TODO: Replace with actual business contact information
const contactInfo = {
  email: "info@freshlyfrozen-eg.com",
  phone: "+20 XXX XXX XXXX",
  whatsapp: "+20 XXX XXX XXXX",
  address: "Egypt",
  businessHours: "Sun-Thu: 9AM-6PM EET",
  companyName: "Freshly Frozen Preservation Co.",
};

function ContactPage() {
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
              <div className="flex items-center justify-center gap-3 text-harvest mb-6">
                <CheckCircle2 className="w-6 h-6" />
                <span className="text-sm font-medium uppercase tracking-[0.2em]">
                  Contact Form Coming Soon
                </span>
              </div>
              <h2 className="font-display text-3xl mb-4 text-center">
                Send us a message
              </h2>
              <p className="text-sm text-forest/60 text-center mb-8">
                Our contact form is being finalized and will be available in
                Phase 2. For immediate assistance, please email us directly or
                call during business hours.
              </p>
              <div className="space-y-4">
                <a
                  href={`mailto:${contactInfo.email}`}
                  className="flex items-center justify-center w-full bg-forest text-cream px-6 py-3 rounded-full font-medium text-sm tracking-wide hover:bg-forest-deep transition-colors"
                >
                  <Mail className="w-4 h-4 mr-2" />
                  Email Us Directly
                </a>
                <a
                  href={`https://wa.me/${contactInfo.whatsapp.replace(/\s/g, "").replace("+", "")}`}
                  className="flex items-center justify-center w-full border border-forest text-forest px-6 py-3 rounded-full font-medium text-sm tracking-wide hover:bg-forest hover:text-cream transition-colors"
                >
                  <Phone className="w-4 h-4 mr-2" />
                  WhatsApp
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
