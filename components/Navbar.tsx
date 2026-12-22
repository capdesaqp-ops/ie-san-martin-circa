"use client";

import { useState } from "react";
import {
  Menu,
  X,
  Phone,
  Mail,
  MapPin,
  ChevronDown,
  Briefcase,
  Users,
  GraduationCap,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { name: "Inicio", href: "#inicio" },
  { name: "Nosotros", href: "#nosotros" },
  { name: "Niveles", href: "#niveles" },
  { name: "Servicios", href: "#servicios" },
  { name: "Noticias", href: "#noticias" },
  { name: "Galería", href: "#galeria" },
  { name: "Contacto", href: "#contacto" },
];

// Enlaces de tu plataforma interna Educirca (reemplaza las URLs por las reales)
const educircaLinks = [
  {
    name: "Personal",
    href: "https://educirca.tu-dominio.edu.pe/personal",
    icon: Briefcase,
  },
  {
    name: "Padres",
    href: "https://educirca.tu-dominio.edu.pe/padres",
    icon: Users,
  },
  {
    name: "Estudiantes",
    href: "https://educirca.tu-dominio.edu.pe/estudiantes",
    icon: GraduationCap,
  },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isEducircaOpen, setIsEducircaOpen] = useState(false);
  const [isMobileEducircaOpen, setIsMobileEducircaOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full shadow-sm">
      {/* Barra superior informativa */}
      <div className="bg-circa-green-dark text-white text-xs py-2 px-4 hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-circa-gold" />
              (054) 000-000
            </span>
            <span className="flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-circa-gold" />
              contacto@iesanmartin-circa.edu.pe
            </span>
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-circa-gold" />
              Arequipa, Perú
            </span>
          </div>
          <span className="font-semibold text-circa-gold tracking-wide">
            Trabajo, Honor y Lealtad — CIRCA
          </span>
        </div>
      </div>

      {/* Navegación principal */}
      <nav className="bg-white/95 backdrop-blur-md border-b border-circa-green/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <a href="#inicio" className="flex items-center gap-3 group">
  <div className="relative w-14 h-14 rounded-full bg-white ring-2 ring-circa-gold shadow-sm overflow-hidden flex items-center justify-center shrink-0 p-0.5">
    <img
      src="/images/logo-san-martin.png"
      alt="Logo I.E. San Martín de Porres - CIRCA"
      className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
    />
  </div>
  <div className="flex flex-col">
    <span className="font-bold text-circa-green-dark text-sm sm:text-base leading-tight">
      I.E. San Martín de Porres
    </span>
    <span className="text-xs font-bold text-circa-green tracking-wider">
      CIRCA • AREQUIPA
    </span>
  </div>
</a>

            {/* Enlaces Escritorio */}
            <div className="hidden lg:flex items-center gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-sm font-medium text-slate-700 hover:text-circa-green transition-colors"
                >
                  {link.name}
                </a>
              ))}

              {/* Menú desplegable Educirca */}
              <div
                className="relative"
                onMouseEnter={() => setIsEducircaOpen(true)}
                onMouseLeave={() => setIsEducircaOpen(false)}
              >
                <button
                  onClick={() => setIsEducircaOpen(!isEducircaOpen)}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-circa-green-dark hover:text-circa-green transition-colors py-2"
                >
                  Educirca
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      isEducircaOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {isEducircaOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 mt-1 w-52 bg-white rounded-2xl shadow-xl border border-circa-green/15 py-2 overflow-hidden z-50"
                    >
                      <div className="px-4 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Plataforma Interna
                      </div>
                      {educircaLinks.map((item) => (
                        <a
                          key={item.name}
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-circa-green-dark hover:bg-circa-surface hover:text-circa-green transition-colors"
                        >
                          <item.icon className="w-4 h-4 text-circa-gold" />
                          {item.name}
                        </a>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <a
                href="#contacto"
                className="bg-circa-gold hover:bg-[#b58d22] text-circa-green-dark text-sm font-bold px-5 py-2.5 rounded-full transition-all shadow-sm"
              >
                Admisión
              </a>
            </div>

            {/* Botón Menú Móvil */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 rounded-md text-circa-green-dark hover:bg-circa-surface"
              aria-label="Abrir menú"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Menú desplegable Móvil (Slide) */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white border-t border-circa-green/15 overflow-hidden"
            >
              <div className="px-4 py-4 flex flex-col gap-1">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:bg-circa-surface hover:text-circa-green"
                  >
                    {link.name}
                  </a>
                ))}

                {/* Submenú Educirca en Móvil */}
                <div className="border-t border-slate-100 mt-1 pt-1">
                  <button
                    onClick={() => setIsMobileEducircaOpen(!isMobileEducircaOpen)}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-md text-base font-bold text-circa-green-dark hover:bg-circa-surface"
                  >
                    <span>Educirca</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        isMobileEducircaOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {isMobileEducircaOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="pl-4 flex flex-col gap-1 overflow-hidden"
                      >
                        {educircaLinks.map((item) => (
                          <a
                            key={item.name}
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => {
                              setIsOpen(false);
                              setIsMobileEducircaOpen(false);
                            }}
                            className="flex items-center gap-2.5 px-3 py-2 rounded-md text-sm font-medium text-slate-600 hover:bg-circa-surface hover:text-circa-green"
                          >
                            <item.icon className="w-4 h-4 text-circa-gold" />
                            {item.name}
                          </a>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <a
                  href="#contacto"
                  onClick={() => setIsOpen(false)}
                  className="mt-3 text-center bg-circa-green text-white font-semibold py-2.5 rounded-full"
                >
                  Admisión
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
