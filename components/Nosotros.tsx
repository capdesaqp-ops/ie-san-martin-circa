"use client";

import { motion } from "framer-motion";
import { Target, Eye, HeartHandshake, Award } from "lucide-react";

export default function Nosotros() {
  return (
    <section id="nosotros" className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Columna de la Imagen (Ocupa 6 de 12 columnas en pantallas grandes) */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 relative w-full"
          >
            {/* Contenedor principal de la foto del campus */}
            <div className="relative w-full aspect-[4/3] sm:aspect-[3/2] lg:aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border-4 border-circa-surface bg-circa-surface">
              <img
                src="/images/nosotros-campus.jpg"
                alt="Instalaciones y comunidad de la I.E. San Martín de Porres - CIRCA"
                className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700"
              />
              
              {/* Degradado suave sobre la base de la foto */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
            </div>

            {/* Placa distintiva flotante en la esquina inferior */}
            <div className="absolute -bottom-4 -right-4 bg-circa-gold text-circa-green-dark font-extrabold px-6 py-4 rounded-2xl shadow-xl border-2 border-white flex items-center gap-3">
              <div className="bg-circa-green-dark text-circa-gold p-2 rounded-lg">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-bold uppercase tracking-wider leading-none">CIRCA AREQUIPA</p>
                <p className="text-[10px] text-circa-green-dark/80 font-semibold mt-1">Trabajo, Honor y Lealtad</p>
              </div>
            </div>

            {/* Pequeño distintivo del logo en la esquina superior izquierda */}
            <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm p-2 rounded-2xl shadow-lg border border-circa-green/20 flex items-center gap-2.5">
              <img
                src="/images/logo-san-martin.png"
                alt="Insignia"
                className="w-9 h-9 object-contain"
              />
              <span className="text-xs font-bold text-circa-green-dark pr-2">I.E. San Martín de Porres</span>
            </div>
          </motion.div>

          {/* Columna del Contenido (Ocupa 6 de 12 columnas) */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 space-y-6"
          >
            <div>
              <span className="text-circa-green font-extrabold text-sm uppercase tracking-widest block mb-1">
                ¿Quiénes Somos?
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-circa-green-dark leading-tight">
                Formación integral de varones con fe y excelencia
              </h2>
              <div className="w-20 h-1.5 bg-circa-gold mt-3 rounded-full" />
            </div>

            <p className="text-slate-600 leading-relaxed text-base sm:text-lg">
              La <strong>I.E. San Martín de Porres - CIRCA</strong> es una institución educativa de varones en Arequipa dedicada a brindar una educación de calidad centrada en la persona, promoviendo la disciplina, la solidaridad y el pensamiento crítico bajo el lema <strong>"Trabajo, Honor y Lealtad"</strong>[cite: 2].
            </p>

            <div className="space-y-4 pt-2">
              {[
                {
                  icon: Target,
                  title: "Misión",
                  text: "Formar integralmente a niños y jóvenes varones competentes, éticos y comprometidos con su comunidad, mediante una enseñanza innovadora y basada en sólidos valores cristianos.",
                },
                {
                  icon: Eye,
                  title: "Visión",
                  text: "Ser reconocidos como una institución educativa líder de la red CIRCA en Arequipa, destacando por la excelencia académica de nuestros estudiantes, su civismo y su espíritu de servicio.",
                },
                {
                  icon: HeartHandshake,
                  title: "Valores Institucionales",
                  text: "Trabajo diligente, honor intachable, lealtad a la patria y al colegio, humildad, solidaridad y superación constante[cite: 2].",
                },
              ].map((item) => (
                <div key={item.title} className="flex gap-4 p-4 rounded-2xl bg-circa-surface border border-circa-green/10 hover:border-circa-gold/30 transition-colors">
                  <div className="p-3 bg-circa-green text-circa-gold rounded-xl shrink-0 h-fit shadow-sm">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-circa-green-dark text-base">{item.title}</h3>
                    <p className="text-sm text-slate-600 mt-1 leading-relaxed">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
