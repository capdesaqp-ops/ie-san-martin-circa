"use client";

import { motion } from "framer-motion";
import { Baby, BookOpen, GraduationCap } from "lucide-react";

const niveles = [
  {
    title: "Inicial",
    icon: Baby,
    desc: "Aprendizaje a través del juego, estimulación temprana y desarrollo socioemocional en un entorno seguro y afectivo.",
    highlights: ["Psicomotricidad", "Expresión artística", "Valores y hábitos"],
  },
  {
    title: "Primaria",
    icon: BookOpen,
    desc: "Consolidación de competencias comunicativas, matemáticas y científicas con acompañamiento personalizado.",
    highlights: ["Comprensión lectora", "Razonamiento lógico", "Inglés y cómputo"],
  },
  {
    title: "Secundaria",
    icon: GraduationCap,
    desc: "Preparación académica preuniversitaria, orientación vocacional y liderazgo para su proyecto de vida.",
    highlights: ["Ciencias y letras", "Tutoría y HSE", "Orientación vocacional"],
  },
];

export default function Niveles() {
  return (
    <section id="niveles" className="py-20 bg-circa-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-circa-green font-bold text-sm uppercase tracking-widest">
            Propuesta Educativa
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-circa-green-dark">
            Nuestros Niveles
          </h2>
          <div className="w-20 h-1.5 bg-circa-gold mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {niveles.map((nivel, idx) => (
            <motion.div
              key={nivel.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all border border-slate-100 flex flex-col"
            >
              <div className="w-14 h-14 bg-circa-green text-circa-gold rounded-2xl flex items-center justify-center mb-6 shadow-md">
                <nivel.icon className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold text-circa-green-dark">{nivel.title}</h3>
              <p className="text-slate-600 mt-3 text-sm leading-relaxed flex-1">
                {nivel.desc}
              </p>
              <ul className="mt-6 space-y-2 border-t border-slate-100 pt-5">
                {nivel.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-sm font-medium text-circa-green-dark"
                  >
                    <span className="w-2 h-2 rounded-full bg-circa-gold" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
