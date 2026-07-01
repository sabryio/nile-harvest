import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Truck, Globe, ShieldCheck, Thermometer } from "lucide-react";

export const Route = createFileRoute("/logistics")({
  component: LogisticsPage,
  head: () => ({
    meta: [
      { title: "Logistics & Certification — Freshly Frozen" },
      {
        name: "description",
        content:
          "Learn about our cold chain logistics, Global GAP certification, real-time temperature monitoring, and 24-hour fulfillment capabilities.",
      },
    ],
  }),
});

const capabilities = [
  {
    icon: ShieldCheck,
    title: "Global GAP Certified Sourcing",
    description:
      "All partner farms meet stringent Good Agricultural Practices standards for food safety, environmental sustainability, and worker welfare.",
  },
  {
    icon: Thermometer,
    title: "Real-Time Temperature Monitoring",
    description:
      "Every shipment is tracked with IoT sensors. Cold chain integrity guaranteed from harvest to delivery, with full visibility in your procurement dashboard.",
  },
  {
    icon: Truck,
    title: "24-Hour Fulfillment Centers",
    description:
      "Strategically located warehouses in California, Texas, and Rotterdam enable next-day delivery to major markets across North America and Europe.",
  },
  {
    icon: Globe,
    title: "40+ Global Markets",
    description:
      "We deliver to over 40 markets worldwide, including the United States, with customs-cleared documentation and refrigerated container logistics.",
  },
];

function LogisticsPage() {
  return (
    <div className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h1 className="font-display text-5xl md:text-7xl leading-tight mb-6">
            Logistics & Certification
          </h1>
          <p className="text-lg text-forest/70 max-w-[60ch]">
            Our cold chain logistics and quality certifications ensure your
            frozen produce arrives in peak condition, every time.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {capabilities.map((cap, index) => {
            const Icon = cap.icon;
            return (
              <motion.div
                key={cap.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="flex gap-6"
              >
                <div className="shrink-0">
                  <div className="w-14 h-14 rounded-full bg-sage/30 flex items-center justify-center">
                    <Icon className="w-7 h-7 text-harvest" />
                  </div>
                </div>
                <div>
                  <h2 className="font-display text-2xl mb-3">{cap.title}</h2>
                  <p className="text-forest/70 leading-relaxed">
                    {cap.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
