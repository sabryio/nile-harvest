import { createFileRoute } from "@tanstack/react-router";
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
  return (
    <div className="min-h-screen bg-cream text-forest font-sans">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-cream/80 backdrop-blur-md border-b border-forest/5">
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
          <div className="flex items-center gap-3">
            <a
              href="#trade"
              className="hidden sm:inline-flex text-xs font-medium tracking-widest uppercase px-4 py-2 border border-forest/20 rounded-full hover:bg-forest hover:text-cream transition-colors"
            >
              Wholesale Login
            </a>
            <a
              href="#products"
              className="text-xs font-medium tracking-widest uppercase bg-forest text-cream px-5 py-2 rounded-full ring-1 ring-forest hover:bg-forest-deep transition-colors"
            >
              Shop DTC
            </a>
          </div>
        </div>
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
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
            <div className="max-w-[820px] animate-fade-up">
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

              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="#products"
                  className="bg-forest text-cream px-8 py-4 rounded-full font-medium text-sm tracking-wide flex items-center gap-3 ring-1 ring-forest hover:bg-forest-deep transition-colors"
                >
                  <span className="size-2 bg-harvest rounded-full" />
                  Shop the Collection
                </a>
                <a
                  href="#trade"
                  className="bg-cream/40 backdrop-blur-xl border border-forest/25 text-forest px-8 py-4 rounded-full font-medium text-sm tracking-wide hover:bg-cream transition-colors text-center"
                >
                  Wholesale Partnerships →
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Brand Story */}
        <section id="story" className="py-32 px-6">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <div className="relative">
              <div className="rounded-xl overflow-hidden">
                <img
                  src={brandCarrots}
                  alt="Soil-dusted heirloom carrots freshly pulled from the earth"
                  width={1024}
                  height={1280}
                  loading="lazy"
                  className="w-full aspect-4/5 object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 sm:-right-4 lg:-right-8 w-40 h-40 md:w-48 md:h-48 bg-harvest rounded-full flex items-center justify-center p-6 text-cream text-center leading-tight font-display text-lg md:text-xl shadow-xl shadow-forest/10">
                Picked at Peak Maturity
              </div>
            </div>
            <div className="flex flex-col">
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
              <div className="mt-12 flex gap-16 border-t border-forest/10 pt-12">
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
              </div>
            </div>
          </div>
        </section>

        {/* IQF Process */}
        <section id="iqf" className="bg-sage py-32 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-20">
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
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
              {iqfSteps.map((s) => (
                <div key={s.step} className="flex flex-col">
                  <div className="h-[260px] mb-8 rounded-xl overflow-hidden">
                    <img
                      src={s.image}
                      alt={s.alt}
                      width={800}
                      height={640}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-900 hover:scale-[1.03]"
                    />
                  </div>
                  <span className="text-xs font-medium tracking-[0.3em] uppercase text-harvest mb-3">
                    Step {s.step}
                  </span>
                  <h3 className="font-display text-2xl mb-3">{s.title}</h3>
                  <p className="text-sm leading-relaxed text-forest/80 max-w-[38ch]">
                    {s.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Product Showcase */}
        <section id="products" className="py-32 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:justify-between md:items-end mb-16 gap-6">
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
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {products.map((p) => (
                <div key={p.name} className="group cursor-pointer">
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
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Market Reach / B2B */}
        <section id="trade" className="bg-forest text-cream py-32 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
              <div>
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
                <div className="grid grid-cols-2 gap-8 mb-12">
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
                </div>
                <a
                  href="#cta"
                  className="inline-flex items-center gap-3 bg-cream text-forest px-8 py-4 rounded-full text-sm font-medium tracking-wide hover:bg-sage transition-colors"
                >
                  Request Wholesale Catalog →
                </a>
              </div>
              <div className="bg-cream/4 rounded-2xl p-8 md:p-10 border border-cream/10 backdrop-blur-sm">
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
              </div>
            </div>
          </div>
        </section>

        {/* Dual CTA */}
        <section id="cta" className="py-24 px-6">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-px bg-forest/10 overflow-hidden rounded-2xl ring-1 ring-forest/10">
            <div className="bg-cream p-12 md:p-16 flex flex-col items-start">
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
            </div>
            <div className="bg-cream p-12 md:p-16 flex flex-col items-start">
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
            </div>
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
