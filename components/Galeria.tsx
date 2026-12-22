"use client";

import { motion } from "framer-motion";

const fotos = [
  { src: "/images/galeria-1.jpg", alt: "Actividades académicas" },
  { src: "/images/galeria-2.jpg", alt: "Ceremonia cívica" },
  { src: "/images/galeria-3.jpg", alt: "Deportes escolares" },
  { src: "/images/galeria-4.jpg", alt: "Talleres artísticos" },
  { src: "/images/galeria-5.jpg", alt: "Feria de ciencias" },
  { src: "/images/galeria-6.jpg", alt: "Vida estudiantil" },
];

export default function Galeria() {
  return (
    <section id="galeria" className="py-20 bg-circa-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-circa-green font-bold text-sm uppercase tracking-widest">
            Momentos
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-circa-green-dark">
            Galería Institucional
          </h2>
          <div className="w-20 h-1.5 bg-circa-gold mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {fotos.map((foto, idx) => (
            <motion.div
              key={foto.alt}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-circa-green/10 shadow-sm"
            >
              <img
                src={foto.src}
                alt={foto.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-circa-green-dark/70 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                <p className="text-white font-semibold text-sm">{foto.alt}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
