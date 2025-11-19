"use client";

import { motion } from "framer-motion";
import { clsx } from "clsx";

const serviceCards = [
  {
    title: "Productos Web a Medida",
    description:
      "Diseñamos plataformas web dinámicas con Next.js, optimizadas para SEO y escalabilidad en la nube.",
    highlights: ["UI/UX de alto impacto", "Integraciones con APIs", "Internacionalización"]
  },
  {
    title: "Experiencias Interactivas",
    description:
      "Construimos narrativas digitales responsivas con animaciones fluidas, WebGL y framer-motion.",
    highlights: ["Motion design", "Microinteracciones", "Performance milimétrica"]
  },
  {
    title: "Agentes y Automatización",
    description:
      "Implementamos agentes conversacionales y flujos automatizados que amplifican tu equipo con IA.",
    highlights: ["Chatbots multicanal", "Automatización No-Code", "Dashboards de control"]
  }
];

export function ServicesSection() {
  return (
    <section id="servicios" className="space-y-10">
      <div className="flex flex-col gap-2">
        <h2 className="text-3xl font-semibold text-white md:text-4xl">Servicios sin fricción</h2>
        <p className="max-w-2xl text-slate-300">
          Cada entrega combina estrategia, diseño y tecnología para lanzar experiencias memorables en
          semanas, no meses.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {serviceCards.map((card, index) => (
          <motion.article
            key={card.title}
            className={clsx(
              "group relative overflow-hidden rounded-3xl border border-slate-800/80 bg-slate-900/50 p-6",
              "shadow-[0_0_45px_rgba(15,23,42,0.6)] transition-transform duration-300 hover:-translate-y-2"
            )}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ delay: index * 0.1, duration: 0.4 }}
          >
            <div className="absolute inset-0 scale-110 bg-gradient-to-br from-primary/0 via-primary/10 to-secondary/20 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            <div className="relative flex h-full flex-col gap-5">
              <h3 className="text-xl font-semibold text-white">{card.title}</h3>
              <p className="text-sm text-slate-300">{card.description}</p>
              <ul className="mt-auto space-y-2 text-sm text-slate-200/90">
                {card.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-primary to-secondary" />
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
