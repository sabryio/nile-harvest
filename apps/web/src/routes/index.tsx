import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ShoppingBag, Briefcase, ArrowRight } from "lucide-react";
import heroOrchard from "@/assets/hero-orchard.jpg";
import brandCarrots from "@/assets/brand-carrots.jpg";
import iqf1 from "@/assets/iqf-1-clean.jpg";
import iqf2 from "@/assets/iqf-2-freeze.jpg";
import iqf3 from "@/assets/iqf-3-kitchen.jpg";
import productRaspberries from "@/assets/product-raspberries.jpg";
import productOkra from "@/assets/product-okra.jpg";
import productBlackberries from "@/assets/product-blackberries.jpg";
import productCorn from "@/assets/product-corn.jpg";

export const Route = createFileRoute("/")({
  component: Index,
});

const iqfSteps = [
  {
    step: "01",
    title: "Rapid Cleaning",
    body: "Produce is triple-washed in mineral-rich spring water and flash-blanched to stabilize enzymes.",
    image: iqf1,
    alt: "Fresh green beans on a stainless steel harvest belt",
  },
  {
    step: "02",
    title: "Individual Freezing",
    body: "Extreme-velocity air chills each piece instantly, preventing large ice crystals from damaging the cell structure.",
    image: iqf2,
    alt: "Blueberries suspended in cold air",
  },
  {
    step: "03",
    title: "Kitchen Ready",
    body: "Pour exactly what you need. No clumping, no waste, and the vibrant color of a summer garden.",
    image: iqf3,
    alt: "Chef plating bright green peas on a ceramic dish",
  },
];

const products = [
  {
    name: "Heritage Raspberries",
    origin: "Lassen County, CA",
    price: "$14.00 / 1lb",
    image: productRaspberries,
  },
  {
    name: "Emerald Okra",
    origin: "Coastal Lowlands",
    price: "$9.50 / 1lb",
    image: productOkra,
  },
  {
    name: "Midnight Berries",
    origin: "Pacific Northwest",
    price: "$12.00 / 1lb",
    image: productBlackberries,
  },
  {
    name: "Super-Sweet Corn",
    origin: "Central Plains",
    price: "$8.00 / 1lb",
    image: productCorn,
  },
];

const certifications = [
  "Global GAP Certified Sourcing",
  "Real-Time Temperature Monitoring",
  "Custom Bulk Packaging Options",
  "24-Hour Fulfillment Centers (USA / EU)",
];

function Index() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-cream text-forest font-sans">
      {/* Navigation */}
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-cream/90 backdrop-blur-md border-b border-forest/5 py-3 shadow-sm"
            : "bg-cream/80 backdrop-blur-md border-b border-forest/5 py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-10">
            <span className="font-display text-2xl">Freshly Frozen</span>
            <div className="hidden md:flex gap-7 text-xs font-medium tracking-[0.15em] uppercase">
              <a href="#story" className="hover:text-harvest transition-colors">
                Our Farms
              </a>
              <a
                href="#products"
                className="hover:text-harvest transition-colors"
              >
                Produce
              </a>
              <a href="#iqf" className="hover:text-harvest transition-colors">
                IQF Tech
              </a>
              <a href="#trade" className="hover:text-harvest transition-colors">
                Wholesale
              </a>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-3">
            <a
              href="#trade"
              className="text-xs font-medium tracking-widest uppercase px-4 py-2 border border-forest/20 rounded-full hover:bg-forest hover:text-cream transition-colors flex items-center gap-2"
            >
              <Briefcase className="w-4 h-4" />
              Wholesale Login
            </a>
            <button
              onClick={() => setCartCount(cartCount + 1)}
              className="relative text-xs font-medium tracking-widest uppercase bg-forest text-cream px-5 py-2 rounded-full ring-1 ring-forest hover:bg-forest-deep transition-colors flex items-center gap-2"
            >
              <ShoppingBag className="w-4 h-4" />
              Shop DTC
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-harvest text-cream text-[10px] font-bold flex items-center justify-center rounded-full">
                  {cartCount}
                </span>
              )}
            </button>
          </div>

          <button
            className="md:hidden text-forest p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="absolute top-full left-0 right-0 bg-cream shadow-lg border-t border-forest/10 p-6 flex flex-col gap-4 md:hidden"
            >
              <a
                href="#story"
                className="text-lg font-medium text-forest hover:text-harvest transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Our Farms
              </a>
              <a
                href="#products"
                className="text-lg font-medium text-forest hover:text-harvest transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Produce
              </a>
              <a
                href="#iqf"
                className="text-lg font-medium text-forest hover:text-harvest transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                IQF Tech
              </a>
              <a
                href="#trade"
                className="text-lg font-medium text-forest hover:text-harvest transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Wholesale
              </a>
              <hr className="border-forest/10 my-2" />
              <a
                href="#trade"
                className="flex items-center justify-center gap-2 text-forest font-medium py-3 border border-forest/20 rounded-lg hover:bg-sage transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                <Briefcase className="w-5 h-5" />
                Wholesale Login
              </a>
              <button
                onClick={() => {
                  setCartCount(cartCount + 1);
                  setMobileMenuOpen(false);
                }}
                className="flex items-center justify-center gap-2 bg-forest text-cream py-3 rounded-lg font-medium hover:bg-forest-deep transition-colors"
              >
                <ShoppingBag className="w-5 h-5" />
                Shop DTC
                {cartCount > 0 && ` (${cartCount})`}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main>
        {/* Hero */}
        <section className="relative min-h-[92vh] flex flex-col justify-end pb-24 pt-24 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              src={heroOrchard}
              alt="Morning light on an orchard with dew on ripe fruit"
              width={1920}
              height={1280}
              className="w-full h-full object-cover animate-slow-zoom"
            />
            <div className="absolute inset-0 bg-linear-to-t from-cream via-cream/40 to-transparent" />
            <div className="absolute inset-0 bg-linear-to-r from-cream/70 via-transparent to-transparent" />

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              whileHover={{ y: -5 }}
              className="absolute bottom-8 right-8 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-xl flex items-center gap-4 max-w-[220px] border border-white/50"
            >
              <div className="w-12 h-12 rounded-full bg-sage flex items-center justify-center shrink-0">
                <span className="text-2xl">❄️</span>
              </div>
              <div>
                <p className="text-xs text-forest/60 font-medium uppercase tracking-wider">
                  Technology
                </p>
                <p className="text-sm font-bold text-forest leading-tight">
                  IQF Flash Frozen
                </p>
              </div>
            </motion.div>
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-[820px]"
            >
              <span className="inline-block text-xs font-medium tracking-[0.3em] uppercase text-harvest mb-6">
                Farm-Ripe. Peak-Preserved.
              </span>
              <h1 className="font-display text-6xl md:text-8xl leading-[0.95] text-balance mb-8">
                Naturally Better.
              </h1>
              <p className="text-lg md:text-xl max-w-[52ch] text-pretty mb-12 leading-relaxed text-forest/85">
                We source farm-ripe fruits and vegetables and lock in their
                nutrition with individual quick-freeze technology — delivered
                fresh to over 40 markets, including the United States.
              </p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <a
                  href="#products"
                  className="bg-forest text-cream px-8 py-4 rounded-full font-medium text-sm tracking-wide flex items-center gap-3 ring-1 ring-forest hover:bg-forest-deep transition-colors"
                >
                  <ShoppingBag className="w-5 h-5" />
                  Shop the Collection
                </a>
                <a
                  href="#trade"
                  className="bg-cream/40 backdrop-blur-xl border border-forest/25 text-forest px-8 py-4 rounded-full font-medium text-sm tracking-wide hover:bg-cream transition-colors flex items-center justify-center gap-2"
                >
                  <Briefcase className="w-4 h-4" />
                  Wholesale Partnerships
                  <ArrowRight className="w-4 h-4" />
                </a>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Brand Story */}
        <section id="story" className="py-32 px-6">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <div className="relative">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="rounded-xl overflow-hidden"
              >
                <img
                  src={brandCarrots}
                  alt="Soil-dusted heirloom carrots freshly pulled from the earth"
                  width={1024}
                  height={1280}
                  loading="lazy"
                  className="w-full aspect-4/5 object-cover"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
                whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.6 }}
                whileHover={{ scale: 1.05, rotate: 5 }}
                className="absolute -bottom-8 -right-8 sm:-right-4 lg:-right-8 w-40 h-40 md:w-48 md:h-48 bg-harvest rounded-full flex items-center justify-center p-6 text-cream text-center leading-tight font-display text-lg md:text-xl shadow-xl shadow-forest/10"
              >
                Picked at Peak Maturity
              </motion.div>
            </div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex flex-col"
            >
              <span className="text-xs font-medium tracking-[0.3em] uppercase text-harvest mb-6">
                The Preservation Standard
              </span>
              <h2 className="font-display text-4xl md:text-5xl leading-[1.05] text-balance mb-8">
                Frozen isn't a compromise—it's a preservation of perfection.
              </h2>
              <div className="space-y-6 text-lg text-forest/80 max-w-[52ch] text-pretty">
                <p>
                  Our journey begins in the early morning fog of our partner
                  farms. While traditional supermarket produce travels for
                  weeks, losing nutrients with every mile, we take a different
                  path.
                </p>
                <p>
                  By processing our fruits and vegetables within four hours of
                  the harvest, we halt the natural decay, locking in vitamin C,
                  antioxidants, and the true flavor of the land.
                </p>
              </div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="mt-12 flex gap-16 border-t border-forest/10 pt-12"
              >
                <div>
                  <span className="block font-display text-5xl text-harvest">
                    100%
                  </span>
                  <span className="text-xs uppercase tracking-[0.2em] font-medium opacity-60 mt-2 block">
                    Traceable
                  </span>
                </div>
                <div>
                  <span className="block font-display text-5xl text-harvest">
                    4hr
                  </span>
                  <span className="text-xs uppercase tracking-[0.2em] font-medium opacity-60 mt-2 block">
                    Harvest Window
                  </span>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* IQF Process */}
        <section id="iqf" className="bg-sage py-32 px-6">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-20"
            >
              <span className="text-xs font-medium tracking-[0.3em] uppercase text-harvest mb-4 block">
                How It Works
              </span>
              <h2 className="font-display text-4xl md:text-5xl leading-tight mb-4 text-balance">
                The IQF Advantage
              </h2>
              <p className="max-w-[48ch] mx-auto text-forest/70 text-lg">
                Individually Quick Frozen means every berry and bean is
                preserved separately — no clumps, no compromise, just culinary
                excellence.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
              {iqfSteps.map((s, index) => (
                <motion.div
                  key={s.step}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2, duration: 0.6 }}
                  className="flex flex-col"
                >
                  <motion.div
                    className="h-[260px] mb-8 rounded-xl overflow-hidden group"
                    whileHover={{ y: -5 }}
                    transition={{ duration: 0.3 }}
                  >
                    <img
                      src={s.image}
                      alt={s.alt}
                      width={800}
                      height={640}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </motion.div>
                  <span className="text-xs font-medium tracking-[0.3em] uppercase text-harvest mb-3">
                    Step {s.step}
                  </span>
                  <h3 className="font-display text-2xl mb-3">{s.title}</h3>
                  <p className="text-sm leading-relaxed text-forest/80 max-w-[38ch]">
                    {s.body}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Product Showcase */}
        <section id="products" className="py-32 px-6">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex flex-col md:flex-row md:justify-between md:items-end mb-16 gap-6"
            >
              <div>
                <span className="text-xs font-medium tracking-[0.3em] uppercase text-harvest mb-4 block">
                  Seasonal Inventory
                </span>
                <h2 className="font-display text-5xl">Seasonal Staples</h2>
              </div>
              <a
                href="#"
                className="font-medium text-xs uppercase tracking-[0.2em] flex items-center gap-2 border-b-2 border-harvest pb-1 self-start md:self-end"
              >
                View All Products →
              </a>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {products.map((p, index) => (
                <motion.div
                  key={p.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  whileHover={{ y: -8 }}
                  className="group cursor-pointer"
                >
                  <div className="aspect-square rounded-xl overflow-hidden mb-6 bg-sage/30">
                    <img
                      src={p.image}
                      alt={p.name}
                      width={800}
                      height={800}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-900 group-hover:scale-[1.04]"
                    />
                  </div>
                  <h4 className="font-display text-xl mb-1">{p.name}</h4>
                  <p className="text-sm text-forest/60 mb-4">{p.origin}</p>
                  <span className="text-sm font-medium">{p.price}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Market Reach / B2B */}
        <section id="trade" className="bg-forest text-cream py-32 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <span className="text-xs font-medium tracking-[0.3em] uppercase text-harvest mb-6 block">
                  Global Distribution
                </span>
                <h2 className="font-display text-4xl md:text-5xl leading-[1.05] mb-8 text-balance">
                  Scale for your storefront. Quality for your kitchen.
                </h2>
                <p className="text-lg text-cream/80 max-w-[48ch] mb-12 leading-relaxed">
                  From boutique grocers to nationwide supermarkets and
                  Michelin-starred restaurants, our cold-chain logistics deliver
                  peak ripeness across continents.
                </p>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4, duration: 0.6 }}
                  className="grid grid-cols-2 gap-8 mb-12"
                >
                  <div>
                    <span className="block text-5xl font-display text-harvest">
                      40+
                    </span>
                    <span className="text-xs uppercase tracking-[0.2em] font-medium opacity-60 mt-2 block">
                      Global Markets
                    </span>
                  </div>
                  <div>
                    <span className="block text-5xl font-display text-harvest">
                      850+
                    </span>
                    <span className="text-xs uppercase tracking-[0.2em] font-medium opacity-60 mt-2 block">
                      Active Partners
                    </span>
                  </div>
                </motion.div>
                <a
                  href="#cta"
                  className="inline-flex items-center gap-3 bg-cream text-forest px-8 py-4 rounded-full text-sm font-medium tracking-wide hover:bg-sage transition-colors"
                >
                  Request Wholesale Catalog →
                </a>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="bg-cream/4 rounded-2xl p-8 md:p-10 border border-cream/10 backdrop-blur-sm"
              >
                <h3 className="font-display text-2xl mb-2">
                  Logistics & Certification
                </h3>
                <p className="text-sm text-cream/60 mb-8">
                  Everything your procurement team needs to move forward.
                </p>
                <ul className="space-y-1">
                  {certifications.map((c, i) => (
                    <li
                      key={c}
                      className={`flex items-center gap-4 py-4 ${i < certifications.length - 1 ? "border-b border-cream/10" : ""}`}
                    >
                      <span className="size-2 bg-harvest rounded-full shrink-0" />
                      <span className="text-sm font-medium">{c}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Dual CTA */}
        <section id="cta" className="py-24 px-6">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-px bg-forest/10 overflow-hidden rounded-2xl ring-1 ring-forest/10">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              whileHover={{ y: -5 }}
              className="bg-cream p-12 md:p-16 flex flex-col items-start"
            >
              <span className="text-harvest font-medium text-xs uppercase tracking-[0.3em] mb-6">
                For the Home
              </span>
              <h3 className="font-display text-4xl mb-6 leading-tight">
                Stock your freezer.
              </h3>
              <p className="text-forest/70 mb-10 max-w-[34ch] leading-relaxed">
                Order directly from our seasonal collection for door-to-door
                delivery in carbon-neutral packaging.
              </p>
              <a
                href="#products"
                className="bg-forest text-cream px-8 py-3 rounded-full text-sm font-medium tracking-wide hover:bg-forest-deep transition-colors"
              >
                Shop Now
              </a>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              whileHover={{ y: -5 }}
              className="bg-cream p-12 md:p-16 flex flex-col items-start"
            >
              <span className="text-harvest font-medium text-xs uppercase tracking-[0.3em] mb-6">
                For the Trade
              </span>
              <h3 className="font-display text-4xl mb-6 leading-tight">
                Elevate your offering.
              </h3>
              <p className="text-forest/70 mb-10 max-w-[34ch] leading-relaxed">
                Wholesale pricing, custom pallets, and dedicated account support
                for supermarkets, restaurants, and food-service operators.
              </p>
              <a
                href="#trade"
                className="border border-forest text-forest px-8 py-3 rounded-full text-sm font-medium tracking-wide hover:bg-forest hover:text-cream transition-colors"
              >
                Become a Partner
              </a>
            </motion.div>
          </div>
        </section>
      </main>

      <footer className="py-12 px-6 border-t border-forest/10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <span className="font-display text-xl">Freshly Frozen</span>
          <div className="flex gap-10 text-xs uppercase tracking-[0.2em] font-medium">
            <a
              href="#"
              className="opacity-60 hover:opacity-100 transition-opacity"
            >
              Privacy
            </a>
            <a
              href="#"
              className="opacity-60 hover:opacity-100 transition-opacity"
            >
              Terms
            </a>
            <a
              href="#"
              className="opacity-60 hover:opacity-100 transition-opacity"
            >
              Logistics
            </a>
          </div>
          <p className="text-xs text-forest/40">
            © 2026 Freshly Frozen Preservation Co.
          </p>
        </div>
      </footer>
    </div>
  );
}
