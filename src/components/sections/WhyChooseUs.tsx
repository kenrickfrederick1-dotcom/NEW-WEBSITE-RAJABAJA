"use client";

import { motion, type Variants } from "framer-motion";
import {
  MessageCircle, MapPin, PenTool, ShieldCheck, Clock, Award,
} from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import { WHY_CHOOSE_US } from "@/lib/constants";

const ICON_MAP = {
  MessageCircle, MapPin, PenTool, ShieldCheck, Clock, Award,
} as const;

type IconName = keyof typeof ICON_MAP;

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function WhyChooseUs() {
  return (
    <section id="keunggulan" className="py-24 md:py-32 bg-brand-black relative overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 grid-overlay opacity-40 pointer-events-none" />

      {/* Radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 60%, rgba(249,115,22,0.05) 0%, transparent 65%)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <SectionTitle
            eyebrow="Keunggulan Kami"
            title="Mengapa Memilih Raja Baja Bengkel Fusan?"
            subtitle="Kami tidak hanya mengerjakan besi — kami membangun kepercayaan melalui setiap proyek yang kami selesaikan."
            centered
          />
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6"
        >
          {WHY_CHOOSE_US.map((item) => {
            const Icon = ICON_MAP[item.icon as IconName];
            return (
              <motion.div
                key={item.title}
                variants={cardVariants}
                whileHover={{
                  y: -5,
                  boxShadow: "0 16px 40px rgba(249,115,22,0.12)",
                }}
                className="group bg-brand-surface border border-brand-border rounded-2xl p-6 hover:border-brand-orange/40 transition-colors duration-200 cursor-default"
              >
                <div className="w-14 h-14 rounded-2xl bg-brand-orange/10 border border-brand-orange/20 flex items-center justify-center mb-5 group-hover:bg-brand-orange/20 transition-colors duration-200">
                  {Icon && <Icon className="w-7 h-7 text-brand-orange" />}
                </div>
                <h3 className="text-white font-bold text-base mb-2">{item.title}</h3>
                <p className="text-brand-silver text-sm leading-relaxed">{item.description}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
