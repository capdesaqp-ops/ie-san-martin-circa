"use client";

import { motion } from "framer-motion";
import { Calendar, Award, ArrowRight } from "lucide-react";

const noticias = [
  {
    fecha: "Diciembre 2026",
    categoria: "Institucional",
    titulo: "Clausura del Año Escolar y Reconocimiento al Mérito",
    resumen:
      "Celebramos junto a nuestras familias el cierre de un año lleno de logros académicos, deportivos y en valores.",
    imagen: "/images/noticia-1.jpg",
  },
  {
    fecha: "Noviembre 2026",
    categoria: "Comunidad",
    titulo: "Aniversario de la I.E. San Martín de Porres",
    resumen:
      "Estudiantes, docentes y exalumnos participaron en las actividades cívicas, artísticas y religiosas.",
    imagen: "/images/noticia-2.jpg",
  },
  {
    fecha: "Octubre 2026",
    categoria: "Académico",
    titulo: "Feria de Ciencias y Proyectos Tecnológicos",
    resumen:
      "Nuestros estudiantes demostraron creatividad e innovación presentando soluciones para su comunidad.",
    imagen: "/images/noticia-3.jpg",
  },
];

export default function Noticias() {
  return (
    <section id="noticias" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <span className="text-circa-green font-bold text-sm uppercase tracking-widest">
              Actualidad y Orgullo Institucional
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-circa-green-dark">
              Noticias y Logros
            </h2>
          </div>
          <a
            href="#contacto"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-circa-green hover:text-circa-green-dark"
          >
            Ver comunicados
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 rounded-3xl overflow-hidden bg-circa-green-dark text-white shadow-xl border-2 border-circa-gold/60 grid grid-cols-1 lg:grid-cols-12"
        >
          <div className="lg:col-span-5 bg-circa-green flex items-center justify-center p-6">
            <img
              src="/images/ingresantes-coar-2026.jpg"
              alt="Ingresantes COAR 2026 - I.E. San Martín de Porres CIRCA"
              className="rounded-2xl max-h-80 w-auto object-contain shadow-md border border-white/20"
            />
          </div>
          <div className="lg:col-span-7 p-8 sm:p-10 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 bg-circa-gold text-circa-green-dark text-xs font-extrabold px-3.5 py-1.5 rounded-full w-fit uppercase tracking-wide mb-4">
              <Award className="w-4 h-4" />
              Logro Académico Destacado
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold leading-tight">
              ¡Ingresantes al <span className="text-circa-gold">COAR - Arequipa</span> 2026!
            </h3>
            <p className="mt-4 text-white/85 leading-relaxed text-sm sm:text-base">
              La I.E. San Martín de Porres - CIRCA felicita con orgullo a
              nuestros estudiantes por su ingreso al Colegio de Alto Rendimiento:
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <span className="bg-circa-slate-blue text-white text-sm font-bold px-4 py-2 rounded-full border border-white/20 shadow-sm">
                Leonel Max Ninaja Mamani
              </span>
              <span className="bg-circa-slate-blue text-white text-sm font-bold px-4 py-2 rounded-full border border-white/20 shadow-sm">
                Mathias Benjamin Echeverria Alvarez
              </span>
            </div>
            <p className="mt-6 text-xs font-semibold tracking-widest text-circa-gold uppercase">
              Trabajo, Honor y Lealtad
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {noticias.map((item, idx) => (
            <motion.article
              key={item.titulo}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-lg transition-all bg-white flex flex-col"
            >
              <div className="aspect-video bg-circa-surface overflow-hidden relative">
                <img
                  src={item.imagen}
                  alt={item.titulo}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 bg-circa-gold text-circa-green-dark text-xs font-bold px-3 py-1 rounded-full">
                  {item.categoria}
                </span>
              </div>
              <div className="p-6 flex flex-col flex-1">
                <span className="flex items-center gap-1.5 text-xs text-slate-500 mb-2">
                  <Calendar className="w-3.5 h-3.5 text-circa-green" />
                  {item.fecha}
                </span>
                <h3 className="text-lg font-bold text-circa-green-dark group-hover:text-circa-green transition-colors">
                  {item.titulo}
                </h3>
                <p className="text-sm text-slate-600 mt-2 flex-1">
                  {item.resumen}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
