// SRP: Navigation state and links only
// Extracted from index.tsx to enable reuse across all routes

import { useState, useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ShoppingBag, Briefcase } from "lucide-react";

export function Navbar() {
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
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-cream/90 backdrop-blur-md border-b border-forest/5 py-3 shadow-sm"
          : "bg-cream/80 backdrop-blur-md border-b border-forest/5 py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-10">
          <Link to="/" className="font-display text-2xl">
            Freshly Frozen
          </Link>
          <div className="hidden md:flex gap-7 text-xs font-medium tracking-[0.15em] uppercase">
            <Link
              to="/"
              className="hover:text-harvest transition-colors"
              activeProps={{ className: "text-harvest" }}
            >
              Home
            </Link>
            <Link
              to="/products"
              className="hover:text-harvest transition-colors"
              activeProps={{ className: "text-harvest" }}
            >
              Products
            </Link>
            <Link
              to="/wholesale"
              className="hover:text-harvest transition-colors"
              activeProps={{ className: "text-harvest" }}
            >
              Wholesale
            </Link>
            <Link
              to="/contact"
              className="hover:text-harvest transition-colors"
              activeProps={{ className: "text-harvest" }}
            >
              Contact
            </Link>
          </div>
        </div>
        <div className="hidden md:flex items-center gap-3">
          <Link
            to="/wholesale"
            className="text-xs font-medium tracking-widest uppercase px-4 py-2 border border-forest/20 rounded-full hover:bg-forest hover:text-cream transition-colors flex items-center gap-2"
          >
            <Briefcase className="w-4 h-4" />
            Wholesale Login
          </Link>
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
            <Link
              to="/"
              className="text-lg font-medium text-forest hover:text-harvest transition-colors"
              onClick={() => setMobileMenuOpen(false)}
              activeProps={{ className: "text-harvest" }}
            >
              Home
            </Link>
            <Link
              to="/products"
              className="text-lg font-medium text-forest hover:text-harvest transition-colors"
              onClick={() => setMobileMenuOpen(false)}
              activeProps={{ className: "text-harvest" }}
            >
              Products
            </Link>
            <Link
              to="/wholesale"
              className="text-lg font-medium text-forest hover:text-harvest transition-colors"
              onClick={() => setMobileMenuOpen(false)}
              activeProps={{ className: "text-harvest" }}
            >
              Wholesale
            </Link>
            <Link
              to="/contact"
              className="text-lg font-medium text-forest hover:text-harvest transition-colors"
              onClick={() => setMobileMenuOpen(false)}
              activeProps={{ className: "text-harvest" }}
            >
              Contact
            </Link>
            <hr className="border-forest/10 my-2" />
            <Link
              to="/wholesale"
              className="flex items-center justify-center gap-2 text-forest font-medium py-3 border border-forest/20 rounded-lg hover:bg-sage transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              <Briefcase className="w-5 h-5" />
              Wholesale Login
            </Link>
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
  );
}
