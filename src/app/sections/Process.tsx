"use client";

import { motion } from "framer-motion";

const steps = [
  {
    title: "Visión compartida",
    description:
      "Definimos objetivos claros, público objetivo y métricas de éxito en sesiones estratégicas colaborativas.",
    duration: "Semana 1"
  },
  {
    title: "Diseño inmersivo",
    description:
      "Prototipos navegables con interacciones reales; validamos con usuarios y ajustamos detalles clave.",
    duration: "Semanas 2-3"
  },
  {
    title: "Construcción ágil",
    description:
      "Desarrollo modular con Next.js, animaciones fluidas y pipelines CI/CD listos para Vercel.",
    duration: "Semanas 4-6"
  },
  {
    title: "Lanzamiento y aprendizaje",
    description:
      "Despliegue continuo, analítica en vivo y experimentos de optimización respaldados por datos.",
    duration: "Semana 7+"
  }
];

export function ProcessSection() {
  return (
    <section className="space-y-10">
      <div className="flex flex-col gap-2">
        <h2 className="text-3xl font-semibold text-white md:text-4xl">Ruta de impacto</h2>
        <p className="max-w-2xl text-slate-300">
          Unimos estrategia, diseño y desarrollo en un flujo continuo que mantiene la innovación en
          movimiento.
        </p>
      </div>
      <div className="relative">
        <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-primary/20 via-slate-600/20 to-transparent md:left-1/2" />
        <div className="space-y-8 md:space-y-14">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              className="relative flex flex-col gap-4 md:grid md:grid-cols-2 md:gap-12"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-120px" }}
              transition={{ delay: index * 0.12, duration: 0.5 }}
            >
              <div className="md:text-right">
                <p className="text-sm uppercase tracking-[0.35em] text-primary/70">{step.duration}</p>
                <h3 className="mt-2 text-2xl font-semibold text-white">{step.title}</h3>
              </div>
              <div className="relative rounded-3xl border border-slate-800/70 bg-slate-900/60 p-6 text-sm text-slate-300 shadow-[0_0_35px_rgba(15,23,42,0.4)]">
                <div className="absolute left-3 top-6 h-3 w-3 rounded-full border border-primary/40 bg-primary/60 shadow-[0_0_15px_rgba(57,73,171,0.6)] md:left-[-30px] md:top-8" />
                {step.description}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
