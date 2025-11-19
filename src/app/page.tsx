"use client";

import { motion } from "framer-motion";
import { HeroSection } from "./sections/Hero";
import { ServicesSection } from "./sections/Services";
import { ProcessSection } from "./sections/Process";
import { HighlightsSection } from "./sections/Highlights";
import { ContactSection } from "./sections/Contact";

export default function HomePage() {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="mx-auto flex min-h-screen max-w-6xl flex-col gap-16 px-6 py-14 md:px-10 md:py-20"
    >
      <header className="flex items-center justify-between">
        <span className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-300">Agentic</span>
        <nav className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
          <a href="#servicios" className="hover:text-white">
            Servicios
          </a>
          <a href="#contacto" className="hover:text-white">
            Contacto
          </a>
        </nav>
        <a
          href="#contacto"
          className="rounded-full border border-slate-700/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-slate-200 transition hover:border-white/60 hover:text-white"
        >
          Hola
        </a>
      </header>
      <HeroSection />
      <ServicesSection />
      <ProcessSection />
      <HighlightsSection />
      <ContactSection />
      <footer className="flex flex-col items-start gap-6 rounded-3xl border border-slate-800/70 bg-slate-900/60 p-6 text-xs text-slate-400 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-semibold uppercase tracking-[0.35em] text-slate-200">Agentic Studio</p>
          <p>Experiencias digitales futuristas diseñadas en español.</p>
        </div>
        <p>© {new Date().getFullYear()} — Explorando el mañana, juntos.</p>
      </footer>
    </motion.main>
  );
}
