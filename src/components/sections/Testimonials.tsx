"use client";

import { motion, type Variants } from "framer-motion";
import { Star, Quote } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import { TESTIMONIALS } from "@/lib/constants";

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55 } },
};

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${i < count ? "fill-brand-amber text-brand-amber" : "text-brand-border"}`}
        />
      ))}
    </div>
  );
}

function getInitials(name: string) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((n) => n[0])
    .join("")
    .toUpperCase();
}

const AVATAR_COLORS = [
  "#7c3aed", "#0369a1", "#065f46", "#9d174d", "#92400e", "#1e3a5f",
];

export default function Testimonials() {
  return (
    <section id="testimoni" className="py-24 md:py-32 bg-brand-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <SectionTitle
            eyebrow="Testimoni"
            title="Apa Kata Pelanggan Kami"
            subtitle="Kepuasan pelanggan adalah bukti nyata komitmen kami terhadap kualitas di setiap pekerjaan."
            centered
          />
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {TESTIMONIALS.map((item, idx) => (
            <motion.div
              key={item.name}
              variants={cardVariants}
              className="bg-brand-surface border border-brand-border rounded-2xl p-6 flex flex-col gap-4 hover:border-brand-orange/30 transition-colors duration-200"
            >
              {/* Quote icon */}
              <div className="flex items-center justify-between">
                <StarRating count={item.rating} />
                <Quote className="w-6 h-6 text-brand-orange opacity-40" />
              </div>

              {/* Comment */}
              <p className="text-brand-silver text-sm leading-relaxed flex-1">
                &ldquo;{item.comment}&rdquo;
              </p>

              {/* Customer */}
              <div className="flex items-center gap-3 pt-2 border-t border-brand-border">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold shrink-0"
                  style={{ backgroundColor: AVATAR_COLORS[idx % AVATAR_COLORS.length] }}
                >
                  {getInitials(item.name)}
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">{item.name}</p>
                  <p className="text-brand-silver text-xs">{item.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
