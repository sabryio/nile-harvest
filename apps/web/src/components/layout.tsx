// SRP: Page shell only (navbar + footer + children slot)
// Reusable across all routes via __root.tsx

import { type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Navbar } from "./navbar";

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-cream text-forest font-sans">
      <Navbar />
      <main className="pt-20">{children}</main>
      <footer className="py-12 px-6 border-t border-forest/10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <span className="font-display text-xl">Freshly Frozen</span>
          <div className="flex gap-10 text-xs uppercase tracking-[0.2em] font-medium">
            <Link
              to="/privacy"
              className="opacity-60 hover:opacity-100 transition-opacity"
            >
              Privacy
            </Link>
            <Link
              to="/terms"
              className="opacity-60 hover:opacity-100 transition-opacity"
            >
              Terms
            </Link>
            <Link
              to="/logistics"
              className="opacity-60 hover:opacity-100 transition-opacity"
            >
              Logistics
            </Link>
          </div>
          <p className="text-xs text-forest/40">
            © 2026 Freshly Frozen Preservation Co.
          </p>
        </div>
      </footer>
    </div>
  );
}
