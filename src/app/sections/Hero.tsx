"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { BackgroundOrbs } from "../components/BackgroundOrbs";
import { GlitchTitle } from "../components/GlitchTitle";

const heroVariants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 }
};

const features = [
  "Experiencias inmersivas",
  "Interfaces responsivas",
  "Automatización con IA"
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-950/60 p-8 shadow-[0_0_60px_rgba(57,73,171,0.25)] backdrop-blur-xl md:p-14">
      <BackgroundOrbs />
      <motion.div
        initial="hidden"
        animate="show"
        variants={heroVariants}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 grid gap-10 md:grid-cols-[1.1fr,0.9fr] md:items-center"
      >
        <div className="space-y-7">
          <span className="inline-flex items-center gap-2 rounded-full border border-slate-700/70 bg-slate-900/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-slate-200 shadow-[0_0_30px_rgba(124,77,255,0.2)] md:text-sm">
            Nueva ola digital
          </span>
          <GlitchTitle text="Construimos futuros digitales en español" />
          <p className="text-base text-slate-300 md:text-lg">
            Diseñamos soluciones web de alto impacto con tecnologías de vanguardia y experiencias
            centradas en usuarios hispanohablantes. Automatiza, escala y encanta con interfaces que
            brillan en cualquier dispositivo.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="#servicios"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-secondary px-6 py-3 text-sm font-semibold text-slate-900 transition hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(57,73,171,0.45)]"
            >
              Explorar servicios
              <motion.span
                aria-hidden
                initial={{ x: 0 }}
                animate={{ x: [0, 4, 0] }}
                transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
              >
                →
              </motion.span>
            </Link>
            <Link
              href="#contacto"
              className="inline-flex items-center rounded-full border border-slate-600 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-white/70 hover:text-white"
            >
              Agenda una demo
            </Link>
          </div>
          <div className="grid gap-3 pt-4 text-sm text-slate-300 sm:grid-cols-3">
            {features.map((feature) => (
              <motion.div
                key={feature}
                whileHover={{ scale: 1.02 }}
                className="rounded-2xl border border-slate-800/80 bg-slate-900/60 px-4 py-3 shadow-inner shadow-black/40"
              >
                {feature}
              </motion.div>
            ))}
          </div>
        </div>
        <motion.div
          className="relative h-[320px] rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900/80 via-slate-900/30 to-slate-900/80 p-6 shadow-[0_0_45px_rgba(124,77,255,0.25)] sm:h-[360px]"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 1, type: "spring" }}
        >
          <motion.div
            className="absolute inset-6 rounded-[28px] border border-slate-700/60 bg-slate-950/60"
            animate={{ rotate: [0, 2.5, -2.5, 0] }}
            transition={{ repeat: Infinity, duration: 14, ease: "easeInOut" }}
          />
          <div className="absolute inset-10 rounded-[20px] border border-slate-700/30 bg-gradient-to-b from-white/[0.04] to-transparent backdrop-blur-3xl" />
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            animate={{ rotate: [0, 360] }}
            transition={{ repeat: Infinity, duration: 26, ease: "linear" }}
          >
            <div className="h-32 w-32 rounded-full border border-slate-600/40 bg-gradient-to-br from-primary/80 to-secondary/60 blur-xl" />
          </motion.div>
          <div className="relative z-10 flex h-full flex-col items-center justify-center gap-4 text-center">
            <p className="rounded-full border border-slate-600/30 bg-slate-900/60 px-4 py-1 text-xs uppercase tracking-[0.35em] text-slate-300">
              Hola
            </p>
            <p className="text-lg font-semibold text-white md:text-2xl">Bienvenido al mañana</p>
            <p className="max-w-xs text-sm text-slate-300">
              Llevamos tu producto del concepto a la experiencia interactiva, combinando storytelling,
              animaciones y automatización inteligente.
            </p>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
