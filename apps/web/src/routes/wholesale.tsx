// B2B wholesale capabilities page
// Phase 1: Display certifications and capabilities
// Phase 2: Will add WholesaleInquiryForm component

import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import { CheckCircle2, Globe, Package, Truck, ShieldCheck } from "lucide-react";

export const Route = createFileRoute("/wholesale")({
  component: WholesalePage,
  head: () => ({
    meta: [
      { title: "Wholesale Partnerships — Freshly Frozen" },
      {
        name: "description",
        content:
          "Partner with Freshly Frozen for B2B frozen produce distribution. Global GAP certified, real-time temperature monitoring, custom bulk packaging, and 24-hour fulfillment across USA and EU.",
      },
      {
        property: "og:title",
        content: "Wholesale Partnerships — Freshly Frozen",
      },
      {
        property: "og:description",
        content:
          "B2B frozen produce distribution with Global GAP certification, custom packaging, and 24-hour fulfillment.",
      },
    ],
  }),
});

const certifications = [
  {
    icon: ShieldCheck,
    title: "Global GAP Certified Sourcing",
    description:
      "All partner farms meet stringent Good Agricultural Practices standards for food safety, environmental sustainability, and worker welfare.",
  },
  {
    icon: Truck,
    title: "Real-Time Temperature Monitoring",
    description:
      "Every shipment is tracked with IoT sensors. Cold chain integrity guaranteed from harvest to delivery, with full visibility in your procurement dashboard.",
  },
  {
    icon: Package,
    title: "Custom Bulk Packaging Options",
    description:
      "From 5lb retail bags to custom-branded wholesale pallets. We adapt packaging to your distribution model and brand requirements.",
  },
  {
    icon: Globe,
    title: "24-Hour Fulfillment Centers (USA / EU)",
    description:
      "Strategically located warehouses in California, Texas, and Rotterdam enable next-day delivery to major markets across North America and Europe.",
  },
];

const capabilities = [
  { label: "Global Markets", value: "40+" },
  { label: "Active Partners", value: "850+" },
  { label: "Cold Storage Capacity", value: "50M lbs" },
  { label: "Average Lead Time", value: "24hrs" },
];

function WholesalePage() {
  return (
    <div>
      <section className="py-24 px-6 bg-forest text-cream">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <span className="text-xs font-medium tracking-[0.3em] uppercase text-harvest mb-6 block">
              B2B Distribution
            </span>
            <h1 className="font-display text-5xl md:text-7xl leading-tight mb-6">
              Scale for your storefront. Quality for your kitchen.
            </h1>
            <p className="text-lg text-cream/80 leading-relaxed">
              From boutique grocers to nationwide supermarkets and
              Michelin-starred restaurants, our cold-chain logistics deliver
              peak ripeness across continents.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16"
          >
            {capabilities.map((cap, index) => (
              <div key={cap.label}>
                <span className="block text-4xl md:text-5xl font-display text-harvest">
                  {cap.value}
                </span>
                <span className="text-xs uppercase tracking-[0.2em] font-medium opacity-60 mt-2 block">
                  {cap.label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-16"
          >
            <span className="text-xs font-medium tracking-[0.3em] uppercase text-harvest mb-4 block">
              Logistics & Certification
            </span>
            <h2 className="font-display text-4xl md:text-5xl leading-tight">
              Built for institutional buyers
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {certifications.map((cert, index) => {
              const Icon = cert.icon;
              return (
                <motion.div
                  key={cert.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  className="flex gap-6"
                >
                  <div className="shrink-0">
                    <div className="w-12 h-12 rounded-full bg-sage/30 flex items-center justify-center">
                      <Icon className="w-6 h-6 text-harvest" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-display text-xl mb-2">{cert.title}</h3>
                    <p className="text-sm leading-relaxed text-forest/70">
                      {cert.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-24 px-6 bg-sage/20">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h2 className="font-display text-4xl md:text-5xl leading-tight mb-6">
              Ready to partner?
            </h2>
            <p className="text-lg text-forest/70 mb-12 max-w-[52ch] mx-auto">
              Request a wholesale catalog, discuss custom requirements, or
              schedule a facility tour. Our B2B team responds within 24 hours.
            </p>
            <div className="bg-cream rounded-2xl p-12 border border-forest/10">
              <div className="flex items-center justify-center gap-3 text-harvest mb-4">
                <CheckCircle2 className="w-6 h-6" />
                <span className="text-sm font-medium uppercase tracking-[0.2em]">
                  Inquiry Form Coming Soon
                </span>
              </div>
              <p className="text-sm text-forest/60 mb-8">
                Wholesale inquiry form will be available in Phase 2. For
                immediate assistance, please use the contact page.
              </p>
              <a
                href="/contact"
                className="inline-flex items-center justify-center bg-forest text-cream px-8 py-3 rounded-full font-medium text-sm tracking-wide hover:bg-forest-deep transition-colors"
              >
                Contact Us Now
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
