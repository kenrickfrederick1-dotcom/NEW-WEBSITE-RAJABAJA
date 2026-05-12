"use client";

import { motion, type Variants } from "framer-motion";
import {
  Shield, Home, Layers, Grid2x2, Zap, Flame, Settings, Wrench,
} from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import { SERVICES, waLink } from "@/lib/constants";

const ICON_MAP = {
  Shield, Home, Layers, Grid2x2, Zap, Flame, Settings, Wrench,
} as const;

type IconName = keyof typeof ICON_MAP;

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function Services() {
  return (
    <section id="layanan" className="py-24 md:py-32 bg-brand-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-14 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <SectionTitle
            eyebrow="Layanan Kami"
            title="Solusi Lengkap untuk Semua Kebutuhan Besi Anda"
            subtitle="Dari pagar minimalis hingga fabrikasi kompleks — kami kerjakan dengan standar kualitas tertinggi."
          />
          <a
            href={waLink("Halo, saya ingin konsultasi mengenai layanan bengkel las.")}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center gap-2 border border-brand-orange text-brand-orange hover:bg-brand-orange hover:text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-all duration-200"
          >
            Konsultasi Gratis
          </a>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
        >
          {SERVICES.map((service) => {
            const Icon = ICON_MAP[service.icon as IconName];
            return (
              <motion.div
                key={service.id}
                variants={cardVariants}
                whileHover={{
                  y: -6,
                  boxShadow: "0 12px 40px rgba(249,115,22,0.15)",
                }}
                className="group bg-brand-surface border border-brand-border rounded-2xl p-5 cursor-default hover:border-brand-orange/50 transition-colors duration-200"
              >
                <div className="w-12 h-12 rounded-xl bg-brand-orange/10 border border-brand-orange/20 flex items-center justify-center mb-4 group-hover:bg-brand-orange/20 transition-colors duration-200">
                  {Icon && <Icon className="w-6 h-6 text-brand-orange" />}
                </div>
                <h3 className="text-white font-bold text-sm mb-2">{service.name}</h3>
                <p className="text-brand-silver text-xs leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
