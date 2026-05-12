"use client";

import { motion } from "framer-motion";
import { MessageCircle, ArrowRight } from "lucide-react";
import { waLink, SITE } from "@/lib/constants";

export default function FinalCTA() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden bg-brand-dark">
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(249,115,22,0.1) 0%, transparent 65%)",
        }}
      />

      {/* Top & bottom orange accent lines */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-orange to-transparent opacity-40" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-orange to-transparent opacity-40" />

      {/* Grid overlay */}
      <div className="absolute inset-0 grid-overlay opacity-30 pointer-events-none" />

      {/* SVG sparks */}
      <svg
        className="absolute left-16 top-16 opacity-15 pointer-events-none"
        width="60"
        height="60"
        viewBox="0 0 60 60"
        fill="none"
      >
        <path d="M30 0L33 27L60 30L33 33L30 60L27 33L0 30L27 27Z" fill="#f97316" />
      </svg>
      <svg
        className="absolute right-16 bottom-16 opacity-10 pointer-events-none"
        width="48"
        height="48"
        viewBox="0 0 60 60"
        fill="none"
      >
        <path d="M30 0L33 27L60 30L33 33L30 60L27 33L0 30L27 27Z" fill="#fbbf24" />
      </svg>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          {/* Eyebrow */}
          <div className="flex items-center justify-center gap-3 mb-5">
            <span className="block w-8 h-0.5 bg-brand-orange" />
            <span className="text-brand-orange text-sm font-semibold tracking-widest uppercase">
              Hubungi Kami
            </span>
            <span className="block w-8 h-0.5 bg-brand-orange" />
          </div>

          {/* Headline */}
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-white leading-tight mb-6">
            Butuh Jasa Las dan{" "}
            <span className="text-brand-orange">Konstruksi Besi</span>{" "}
            Berkualitas?
          </h2>

          {/* Subheadline */}
          <p className="text-brand-silver text-lg md:text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
            Konsultasi gratis. Respon cepat. Pengerjaan profesional dan bergaransi.
            Kami siap mewujudkan proyek impian Anda.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.04, boxShadow: "0 0 40px rgba(249,115,22,0.4)" }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center justify-center gap-3 bg-brand-orange text-white font-black text-lg px-10 py-5 rounded-2xl shadow-xl transition-all duration-200"
            >
              <MessageCircle className="w-6 h-6" />
              Hubungi via WhatsApp
            </motion.a>
            <a
              href="#konsultasi"
              className="inline-flex items-center justify-center gap-2 border-2 border-brand-border hover:border-brand-orange text-white hover:text-brand-orange font-semibold text-base px-8 py-5 rounded-2xl transition-all duration-200"
            >
              Isi Form Konsultasi
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>

          {/* Trust badges */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-brand-silver text-sm">
            {["Konsultasi Gratis", "Bergaransi", "Tepat Waktu", "Berpengalaman"].map(
              (badge) => (
                <div key={badge} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-orange" />
                  {badge}
                </div>
              )
            )}
          </div>

          {/* Contact number */}
          <p className="mt-6 text-brand-silver text-sm">
            Atau hubungi langsung:{" "}
            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white font-semibold hover:text-brand-orange transition-colors"
            >
              {SITE.whatsappDisplay}
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
