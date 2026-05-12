"use client";

import { motion, type Variants } from "framer-motion";
import { MessageCircle, ChevronDown, CheckCircle } from "lucide-react";
import { waLink, SITE, STATS } from "@/lib/constants";

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: "easeOut" } },
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden hero-bg"
    >
      {/* Grid overlay */}
      <div className="absolute inset-0 grid-overlay opacity-60 pointer-events-none" />

      {/* Decorative orange accent line left */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-brand-orange to-transparent opacity-40" />

      {/* Decorative geometric shapes */}
      <div
        className="absolute top-24 right-12 w-48 h-48 rounded-full opacity-5 pointer-events-none"
        style={{
          background: "radial-gradient(circle, #f97316 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute bottom-32 left-16 w-32 h-32 rounded-full opacity-5 pointer-events-none"
        style={{
          background: "radial-gradient(circle, #f97316 0%, transparent 70%)",
        }}
      />

      {/* SVG sparks */}
      <svg
        className="absolute top-32 right-1/4 opacity-20 pointer-events-none"
        width="60"
        height="60"
        viewBox="0 0 60 60"
        fill="none"
      >
        <path d="M30 0L33 27L60 30L33 33L30 60L27 33L0 30L27 27Z" fill="#f97316" />
      </svg>
      <svg
        className="absolute bottom-40 right-16 opacity-10 pointer-events-none"
        width="40"
        height="40"
        viewBox="0 0 60 60"
        fill="none"
      >
        <path d="M30 0L33 27L60 30L33 33L30 60L27 33L0 30L27 27Z" fill="#fbbf24" />
      </svg>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16 md:pt-32 md:pb-24">
        <div className="max-w-3xl">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Badge chips */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-2 mb-8">
              {["Berpengalaman 12+ Tahun", "Bergaransi", "Pengerjaan Rapi"].map(
                (badge) => (
                  <span
                    key={badge}
                    className="flex items-center gap-1.5 text-xs font-semibold text-brand-orange border border-brand-orange/40 bg-brand-orange/10 px-3 py-1.5 rounded-full"
                  >
                    <CheckCircle className="w-3 h-3" />
                    {badge}
                  </span>
                )
              )}
            </motion.div>

            {/* Main headline */}
            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl md:text-6xl font-black leading-tight tracking-tight text-white mb-6"
            >
              Spesialis{" "}
              <span className="text-brand-orange">Bengkel Las</span>
              {" & "}
              <br />
              <span className="text-brand-orange">Konstruksi Besi</span>
              {" "}Profesional
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              variants={itemVariants}
              className="text-brand-silver text-lg md:text-xl leading-relaxed max-w-2xl mb-10"
            >
              {SITE.description}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 mb-16"
            >
              <a
                href={waLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 bg-brand-orange hover:bg-orange-600 text-white font-bold text-base px-8 py-4 rounded-xl transition-all duration-200 shadow-lg hover:shadow-brand-orange/30 hover:-translate-y-0.5"
              >
                <MessageCircle className="w-5 h-5" />
                Hubungi Kami Sekarang
              </a>
              <a
                href="#portfolio"
                className="inline-flex items-center justify-center gap-2 border border-brand-border hover:border-brand-orange text-white hover:text-brand-orange font-semibold text-base px-8 py-4 rounded-xl transition-all duration-200 hover:-translate-y-0.5"
              >
                Lihat Portfolio
              </a>
            </motion.div>

            {/* Stats bar */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-brand-border"
            >
              {STATS.map((stat) => (
                <div key={stat.label} className="flex flex-col">
                  <span className="text-3xl font-black text-brand-orange">
                    {stat.value}
                  </span>
                  <span className="text-brand-silver text-sm mt-1">
                    {stat.label}
                  </span>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-brand-silver flex flex-col items-center gap-1"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.6 }}
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </motion.div>
    </section>
  );
}
