"use client";

import { FormEvent, useState } from "react";
import { motion } from "framer-motion";

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contacto" className="space-y-8 rounded-3xl border border-slate-800 bg-slate-900/60 p-8 shadow-[0_0_45px_rgba(15,23,42,0.5)] md:p-12">
      <div className="flex flex-col gap-2">
        <h2 className="text-3xl font-semibold text-white md:text-4xl">Impulsemos tu visión</h2>
        <p className="max-w-2xl text-slate-300">
          Cuéntanos qué quieres crear y coordinamos una sesión para co-diseñar la experiencia ideal para
          tu audiencia.
        </p>
      </div>
      <motion.form
        className="grid gap-6 md:grid-cols-2"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45 }}
        onSubmit={handleSubmit}
      >
        <label className="flex flex-col gap-2 text-sm font-semibold text-slate-200">
          Nombre
          <input
            required
            name="name"
            placeholder="Tu nombre o el de tu organización"
            className="rounded-2xl border border-slate-700 bg-slate-950/70 px-4 py-3 text-sm font-normal text-slate-100 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/50"
          />
        </label>
        <label className="flex flex-col gap-2 text-sm font-semibold text-slate-200">
          Correo
          <input
            required
            type="email"
            name="email"
            placeholder="hola@tuproyecto.com"
            className="rounded-2xl border border-slate-700 bg-slate-950/70 px-4 py-3 text-sm font-normal text-slate-100 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/50"
          />
        </label>
        <label className="md:col-span-2 flex flex-col gap-2 text-sm font-semibold text-slate-200">
          Cuéntanos más
          <textarea
            required
            name="message"
            rows={4}
            placeholder="Objetivos, público, ideas clave..."
            className="rounded-2xl border border-slate-700 bg-slate-950/70 px-4 py-3 text-sm font-normal text-slate-100 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/50"
          />
        </label>
        <button
          type="submit"
          className="md:col-span-2 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary to-secondary px-6 py-3 text-sm font-semibold text-slate-900 transition hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(57,73,171,0.45)]"
        >
          Enviar mensaje
          <span aria-hidden>↗</span>
        </button>
        {submitted && (
          <motion.p
            className="md:col-span-2 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            ¡Gracias! Responderemos en menos de 24 horas.
          </motion.p>
        )}
      </motion.form>
    </section>
  );
}
