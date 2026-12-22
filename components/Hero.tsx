"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  {
    image: "/images/hero-varones-salida.jpg",
    title: "I.E. San Martín de Porres",
    subtitle: "Trabajo, Honor y Lealtad",
    desc: "Institución Educativa de varones perteneciente a la red CIRCA en Arequipa, comprometida con la excelencia académica, la formación humanista y el servicio a la comunidad.",
  },
  {
    image: "/images/hero-varones-inicial.jpg",
    title: "Formación desde la Infancia",
    subtitle: "Nivel Inicial",
    desc: "Acompañamos el crecimiento de nuestros niños con valores, disciplina y afecto en un entorno diseñado para su aprendizaje activo.",
  },
  {
    image: "/images/hero-varones-basquet.jpg",
    title: "Deporte y Disciplina",
    subtitle: "Trabajo en Equipo",
    desc: "Fomentamos la vida sana, el compañerismo y el liderazgo a través de nuestras selecciones y talleres deportivos.",
  },
  {
    image: "/images/hero-varones-lab.jpg",
    title: "Ciencia y Tecnología",
    subtitle: "Innovación para el Futuro",
    desc: "Potenciamos el pensamiento científico y la investigación con laboratorios equipados y metodología práctica.",
  },
  {
    image: "/images/hero-varones-capilla.jpg",
    title: "Fe y Valores Cristianos",
    subtitle: "Legado de San Martín de Porres",
    desc: "Formamos el corazón y el espíritu de nuestros jóvenes bajo el ejemplo de nuestro santo patrón y el espíritu de CIRCA.",
  },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrent((prev) => (prev + 1) % slides.length);
  const prevSlide = () =>
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <section
      id="inicio"
      className="relative h-[85vh] sm:h-[90vh] min-h-[580px] text-white overflow-hidden bg-circa-green-dark"
    >
      {/* Carrusel de imágenes de fondo */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url('${slides[current].image}')` }}
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-r from-circa-green-dark/95 via-circa-green-dark/80 to-black/40" />
        <div className="absolute inset-0 bg-black/30" />
      </div>

      {/* Detalle decorativo dorado inferior */}
      <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-circa-gold z-10" />

      {/* Contenido superpuesto */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center z-10">
        <div className="max-w-3xl pt-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block bg-circa-gold/20 border border-circa-gold/50 text-[#F3D77E] text-xs sm:text-sm font-bold px-4 py-1.5 rounded-full mb-6 tracking-wide uppercase">
                {slides[current].subtitle}
              </span>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
                {slides[current].title === "I.E. San Martín de Porres" ? (
                  <>
                    I.E.{" "}
                    <span className="text-circa-gold">San Martín</span> de
                    Porres
                  </>
                ) : (
                  slides[current].title
                )}
              </h1>

              <p className="mt-6 text-base sm:text-lg lg:text-xl text-white/90 leading-relaxed max-w-2xl font-normal">
                {slides[current].desc}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#contacto"
              className="inline-flex items-center gap-2 bg-circa-gold hover:bg-[#b58d22] text-circa-green-dark font-bold px-7 py-3.5 rounded-full transition-all shadow-lg text-sm sm:text-base"
            >
              Solicitar Información
              <ArrowRight className="w-5 h-5" />
            </a>
            <a
              href="#noticias"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-semibold px-7 py-3.5 rounded-full transition-all backdrop-blur-sm text-sm sm:text-base"
            >
              Ver Logros COAR 2026
            </a>
          </div>
        </div>

        {/* Controles del Slider */}
        <div className="absolute bottom-8 left-4 right-4 sm:left-6 sm:right-6 lg:left-8 lg:right-8 flex items-center justify-between">
          <div className="flex gap-2">
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrent(idx)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  idx === current
                    ? "w-8 bg-circa-gold"
                    : "w-2.5 bg-white/50 hover:bg-white"
                }`}
                aria-label={`Ir al slide ${idx + 1}`}
              />
            ))}
          </div>

          <div className="flex gap-2">
            <button
              onClick={prevSlide}
              className="p-2.5 rounded-full bg-black/30 hover:bg-circa-gold hover:text-circa-green-dark transition-colors border border-white/10 backdrop-blur-sm"
              aria-label="Slide anterior"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={nextSlide}
              className="p-2.5 rounded-full bg-black/30 hover:bg-circa-gold hover:text-circa-green-dark transition-colors border border-white/10 backdrop-blur-sm"
              aria-label="Siguiente slide"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
