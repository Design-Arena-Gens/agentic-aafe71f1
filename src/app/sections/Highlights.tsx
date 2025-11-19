"use client";

import { motion } from "framer-motion";

const stats = [
  { label: "Interfaces lanzadas", value: "40+" },
  { label: "Tiempo promedio de entrega", value: "6 semanas" },
  { label: "Satisfacción de clientes", value: "4.9/5" }
];

const testimonials = [
  {
    quote:
      "Transformaron nuestro producto en una experiencia premium. La atención al detalle y la velocidad de entrega fueron impresionantes.",
    name: "Laura Gómez",
    role: "CTO, Nébula Labs"
  },
  {
    quote:
      "Queríamos un lanzamiento memorable para LatAm y lo lograron con un storytelling interactivo que encantó a nuestros usuarios.",
    name: "Mauricio Silva",
    role: "Director de Producto, Kinética"
  }
];

export function HighlightsSection() {
  return (
    <section className="grid gap-8 md:grid-cols-[1fr,1.1fr]">
      <motion.div
        className="space-y-6 rounded-3xl border border-slate-800/70 bg-slate-900/60 p-8 shadow-[0_0_40px_rgba(57,73,171,0.25)]"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-3xl font-semibold text-white md:text-4xl">Resultados medibles</h2>
        <p className="text-sm text-slate-300">
          Métricas reales de nuestros proyectos recientes en fintech, educación y entretenimiento
          interactivo.
        </p>
        <div className="grid gap-4 md:grid-cols-3">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-slate-800/60 bg-slate-950/50 p-4 text-center"
            >
              <p className="text-2xl font-semibold text-white">{stat.value}</p>
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">{stat.label}</p>
            </div>
          ))}
        </div>
      </motion.div>
      <motion.div
        className="space-y-4"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5, delay: 0.15 }}
      >
        {testimonials.map((testimonial) => (
          <article
            key={testimonial.name}
            className="relative overflow-hidden rounded-3xl border border-slate-800/70 bg-gradient-to-br from-slate-900/80 via-slate-900/40 to-slate-900/80 p-7 shadow-[0_0_50px_rgba(15,23,42,0.35)]"
          >
            <div className="absolute right-[-40px] top-[-40px] h-40 w-40 rounded-full bg-gradient-to-br from-primary/25 to-secondary/25 blur-3xl" />
            <p className="relative text-base text-slate-200">“{testimonial.quote}”</p>
            <div className="relative mt-4 text-sm text-slate-300">
              <p className="font-semibold text-white">{testimonial.name}</p>
              <p>{testimonial.role}</p>
            </div>
          </article>
        ))}
      </motion.div>
    </section>
  );
}
