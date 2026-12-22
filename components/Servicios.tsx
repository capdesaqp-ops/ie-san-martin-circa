"use client";

import { motion } from "framer-motion";
import {
  Heart,
  Monitor,
  Trophy,
  BookMarked,
  Music,
  Shield,
} from "lucide-react";

const servicios = [
  {
    icon: Heart,
    title: "Tutoría y Psicología",
    desc: "Acompañamiento socioemocional y convivencia escolar saludable.",
  },
  {
    icon: Monitor,
    title: "Sala de Cómputo",
    desc: "Herramientas digitales y tecnología aplicada al aprendizaje.",
  },
  {
    icon: Trophy,
    title: "Deporte y Recreación",
    desc: "Disciplinas deportivas que fomentan el trabajo en equipo.",
  },
  {
    icon: BookMarked,
    title: "Biblioteca Escolar",
    desc: "Espacio de lectura, investigación y fomento cultural.",
  },
  {
    icon: Music,
    title: "Arte y Cultura",
    desc: "Talleres de música, danza y expresión artística.",
  },
  {
    icon: Shield,
    title: "Seguridad y Pastoral",
    desc: "Ambiente protegido y formación espiritual constante.",
  },
];

export default function Servicios() {
  return (
    <section id="servicios" className="py-20 bg-circa-green text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-circa-gold font-bold text-sm uppercase tracking-widest">
            Bienestar Estudiantil
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold">
            Servicios y Talleres
          </h2>
          <p className="mt-3 text-white/85">
            Complementamos la formación académica con espacios diseñados para el
            crecimiento integral de nuestros estudiantes.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicios.map((servicio, idx) => (
            <motion.div
              key={servicio.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="bg-white/10 backdrop-blur-sm border border-white/15 hover:border-circa-gold/60 rounded-2xl p-6 transition-all"
            >
              <servicio.icon className="w-8 h-8 text-circa-gold mb-4" />
              <h3 className="text-lg font-bold text-white">{servicio.title}</h3>
              <p className="text-sm text-white/85 mt-2">{servicio.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
