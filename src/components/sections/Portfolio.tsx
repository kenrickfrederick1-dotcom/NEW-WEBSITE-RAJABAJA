"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionTitle from "@/components/ui/SectionTitle";
import { PORTFOLIO_ITEMS, waLink } from "@/lib/constants";

const CATEGORIES = ["Semua", "Pagar", "Kanopi", "Railing", "Fabrikasi"] as const;
type Category = (typeof CATEGORIES)[number];

const GRADIENT_STYLES: Record<string, string> = {
  "metal-gradient-1":
    "linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 40%, #1a1a1a 70%, #111 100%)",
  "metal-gradient-2":
    "linear-gradient(135deg, #0d1117 0%, #1e2a3a 50%, #0d1117 100%)",
  "metal-gradient-3":
    "linear-gradient(135deg, #1a1008 0%, #2d1f0d 50%, #1a1008 100%)",
  "metal-gradient-4":
    "linear-gradient(135deg, #0a0f0a 0%, #1a2a1a 50%, #0a0f0a 100%)",
};

export default function Portfolio() {
  const [active, setActive] = useState<Category>("Semua");

  const filtered =
    active === "Semua"
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === active);

  return (
    <section id="portfolio" className="py-24 md:py-32 bg-brand-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <SectionTitle
            eyebrow="Portfolio"
            title="Hasil Kerja Kami yang Berbicara Sendiri"
            subtitle="Setiap proyek adalah bukti komitmen kami terhadap kualitas dan kepuasan pelanggan."
          />
        </div>

        {/* Filter tabs */}
        <div className="flex flex-wrap gap-2 mb-10">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 cursor-pointer ${
                active === cat
                  ? "bg-brand-orange text-white"
                  : "bg-brand-surface border border-brand-border text-brand-silver hover:text-white hover:border-brand-orange/50"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div
          layout
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.3 }}
                className="group relative rounded-2xl overflow-hidden aspect-square cursor-default"
                style={{ background: GRADIENT_STYLES[item.gradient] }}
              >
                {/* Grid texture */}
                <div className="absolute inset-0 grid-overlay opacity-30" />

                {/* Metal shine lines */}
                <div
                  className="absolute inset-0 opacity-10"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.1) 10px, rgba(255,255,255,0.1) 11px)",
                  }}
                />

                {/* Center icon */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center opacity-30"
                    style={{ border: "1px solid rgba(249,115,22,0.5)" }}
                  >
                    <svg viewBox="0 0 24 24" className="w-6 h-6" fill="rgba(249,115,22,0.8)">
                      <path d="M12 2L14.09 9H21L15.47 13.24L17.56 20.26L12 16L6.44 20.26L8.53 13.24L2.91 9H9.91L12 2Z" />
                    </svg>
                  </div>
                </div>

                {/* Corner accent */}
                <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-brand-orange/40" />
                <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-brand-orange/40" />

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-brand-black/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-4 text-center">
                  <span className="text-brand-orange text-xs font-semibold tracking-widest uppercase mb-2">
                    {item.category}
                  </span>
                  <h3 className="text-white font-bold text-sm">{item.title}</h3>
                  <a
                    href={waLink(`Halo, saya tertarik dengan proyek ${item.title}. Bisa minta info lebih lanjut?`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 text-xs text-brand-orange border border-brand-orange/50 px-3 py-1.5 rounded-lg hover:bg-brand-orange hover:text-white transition-colors duration-200"
                  >
                    Tanya Harga
                  </a>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-10 text-center">
          <p className="text-brand-silver text-sm">
            Lihat lebih banyak karya kami di Instagram{" "}
            <a
              href="https://instagram.com/nicholas_kenrick"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-orange hover:underline"
            >
              @nicholas_kenrick
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
