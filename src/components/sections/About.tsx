"use client";

import { motion } from "framer-motion";
import { Shield, Star, Users, Clock } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";

const HIGHLIGHTS = [
  {
    icon: Shield,
    title: "Material Berkualitas",
    description: "Hanya menggunakan besi dan baja berkualitas tinggi dari supplier terpercaya.",
  },
  {
    icon: Star,
    title: "Harga Kompetitif",
    description: "Penawaran terbaik tanpa mengorbankan kualitas material dan pengerjaan.",
  },
  {
    icon: Users,
    title: "Teknisi Berpengalaman",
    description: "Tim pengelas profesional dengan pengalaman lebih dari satu dekade.",
  },
  {
    icon: Clock,
    title: "Pengerjaan Rapi",
    description: "Setiap detail dikerjakan dengan presisi dan standar finishing yang tinggi.",
  },
];

export default function About() {
  return (
    <section id="tentang" className="py-24 md:py-32 bg-brand-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Visual */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative"
          >
            {/* Main visual card */}
            <div
              className="relative rounded-2xl overflow-hidden aspect-[4/3]"
              style={{
                background:
                  "linear-gradient(135deg, #1a1008 0%, #2d1a0d 30%, #1a1008 60%, #0d0d0d 100%)",
              }}
            >
              {/* Grid texture overlay */}
              <div className="absolute inset-0 grid-overlay opacity-40" />

              {/* Center icon decoration */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative">
                  <div
                    className="w-32 h-32 rounded-full flex items-center justify-center"
                    style={{
                      background: "radial-gradient(circle, rgba(249,115,22,0.15) 0%, transparent 70%)",
                      border: "1px solid rgba(249,115,22,0.2)",
                    }}
                  >
                    <svg
                      viewBox="0 0 80 80"
                      className="w-16 h-16"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M40 8L48 32H72L52 46L60 70L40 56L20 70L28 46L8 32H32L40 8Z"
                        fill="rgba(249,115,22,0.6)"
                      />
                    </svg>
                  </div>
                  {/* Orbit rings */}
                  <div
                    className="absolute -inset-8 rounded-full"
                    style={{ border: "1px dashed rgba(249,115,22,0.15)" }}
                  />
                  <div
                    className="absolute -inset-16 rounded-full"
                    style={{ border: "1px dashed rgba(249,115,22,0.08)" }}
                  />
                </div>
              </div>

              {/* Corner accents */}
              <div className="absolute top-0 left-0 w-12 h-12 border-t-2 border-l-2 border-brand-orange rounded-tl-2xl" />
              <div className="absolute bottom-0 right-0 w-12 h-12 border-b-2 border-r-2 border-brand-orange rounded-br-2xl" />

              {/* Badge overlay */}
              <div className="absolute bottom-6 left-6 right-6">
                <div className="bg-brand-black/80 backdrop-blur border border-brand-border rounded-xl p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-brand-orange rounded-full flex items-center justify-center shrink-0">
                      <Shield className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="text-white font-bold text-sm">
                        Bengkel Las Bersertifikat
                      </p>
                      <p className="text-brand-silver text-xs">
                        Pengerjaan profesional & terpercaya
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating accent card */}
            <div className="absolute -top-6 -right-6 bg-brand-orange rounded-2xl p-5 shadow-xl">
              <div className="text-white font-black text-3xl leading-none">12+</div>
              <div className="text-orange-100 text-xs font-medium mt-1">Tahun<br />Pengalaman</div>
            </div>
          </motion.div>

          {/* Right: Text content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
          >
            <SectionTitle
              eyebrow="Tentang Kami"
              title="Pengerjaan Rapi, Material Terbaik, Hasil Memuaskan"
            />

            <div className="mt-6 space-y-4 text-brand-silver leading-relaxed">
              <p>
                <strong className="text-white">Raja Baja Bengkel Fusan</strong> adalah bengkel
                las dan fabrikasi besi profesional yang telah berdiri lebih dari satu dekade.
                Kami hadir untuk memenuhi kebutuhan konstruksi besi Anda — mulai dari pagar
                dan kanopi hingga railing dan fabrikasi custom.
              </p>
              <p>
                Setiap proyek kami tangani dengan standar tinggi: material besi pilihan,
                teknik pengelasan presisi, dan finishing yang rapi. Kami percaya bahwa
                konstruksi besi yang baik bukan hanya soal kekuatan, tapi juga estetika
                yang meningkatkan nilai properti Anda.
              </p>
              <p>
                Dengan tim teknisi berpengalaman dan peralatan modern, kami siap mengeksekusi
                desain dari yang paling sederhana hingga paling kompleks — sesuai kebutuhan
                dan anggaran Anda.
              </p>
            </div>

            {/* Highlight cards */}
            <div className="mt-8 grid grid-cols-2 gap-4">
              {HIGHLIGHTS.map((item) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="bg-brand-surface border border-brand-border rounded-xl p-4 hover:border-brand-orange/50 transition-colors duration-200"
                >
                  <item.icon className="w-6 h-6 text-brand-orange mb-3" />
                  <h4 className="text-white font-semibold text-sm mb-1">{item.title}</h4>
                  <p className="text-brand-silver text-xs leading-relaxed">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
