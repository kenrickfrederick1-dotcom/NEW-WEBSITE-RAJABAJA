"use client";

import { motion } from "framer-motion";

interface SectionTitleProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
}

export default function SectionTitle({
  eyebrow,
  title,
  subtitle,
  centered = false,
}: SectionTitleProps) {
  return (
    <motion.div
      className={centered ? "text-center" : ""}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      {eyebrow && (
        <div
          className={`flex items-center gap-3 mb-3 ${
            centered ? "justify-center" : ""
          }`}
        >
          <span className="block w-8 h-0.5 bg-brand-orange" />
          <span className="text-brand-orange text-sm font-semibold tracking-widest uppercase">
            {eyebrow}
          </span>
          {centered && <span className="block w-8 h-0.5 bg-brand-orange" />}
        </div>
      )}
      <h2 className="text-3xl md:text-4xl font-bold leading-tight text-white">
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-brand-silver text-base md:text-lg leading-relaxed ${
            centered ? "mx-auto" : ""
          } max-w-2xl`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
