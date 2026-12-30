"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Megaphone, Newspaper, Info, ExternalLink } from "lucide-react";

export type TipoAviso = "comunicado" | "noticia" | "informacion";

export interface AvisoData {
  activo: boolean;
  tipo: TipoAviso;
  titulo: string;
  mensaje: string;
  imagenUrl?: string;
  enlaceUrl?: string;
  enlaceTexto?: string;
}

// Datos de prueba (luego vendrán de Supabase / panel /admin)
const AVISO_PRUEBA: AvisoData = {
  activo: true,
  tipo: "noticia", // Cambia a "comunicado" o "informacion" para probar el estilo
  titulo: "Proceso de Admisión y Matrícula 2027",
  mensaje:
    "Informamos a los padres de familia y a la comunidad arequipeña que ya se encuentran disponibles los cronogramas y requisitos para el próximo año escolar en nuestros niveles de Inicial, Primaria y Secundaria.",
  imagenUrl: "/images/nosotros-campus.jpg",
  enlaceUrl: "#contacto",
  enlaceTexto: "Solicitar información",
};

const ESTILOS_POR_TIPO: Record<
  TipoAviso,
  { etiqueta: string; colorBadge: string; icono: typeof Megaphone }
> = {
  comunicado: {
    etiqueta: "Comunicado Urgente",
    colorBadge: "bg-red-600 text-white",
    icono: Megaphone,
  },
  noticia: {
    etiqueta: "Noticia Destacada",
    colorBadge: "bg-circa-gold text-circa-green-dark",
    icono: Newspaper,
  },
  informacion: {
    etiqueta: "Información Institucional",
    colorBadge: "bg-circa-green text-white",
    icono: Info,
  },
};

export default function AvisoModal({ aviso = AVISO_PRUEBA }: { aviso?: AvisoData }) {
  const [abierto, setAbierto] = useState(false);

  useEffect(() => {
    if (!aviso.activo) return;
    // Pequeño retraso para que la página cargue primero
    const timer = setTimeout(() => {
      setAbierto(true);
    }, 600);
    return () => clearTimeout(timer);
  }, [aviso.activo]);

  if (!aviso.activo) return null;

  const config = ESTILOS_POR_TIPO[aviso.tipo];
  const Icono = config.icono;

  return (
    <AnimatePresence>
      {abierto && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Fondo oscuro */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setAbierto(false)}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Tarjeta del modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ duration: 0.25 }}
            className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl border border-circa-green/15"
          >
            {/* Botón cerrar */}
            <button
              onClick={() => setAbierto(false)}
              aria-label="Cerrar ventana"
              className="absolute top-3 right-3 z-20 rounded-full bg-black/50 p-1.5 text-white hover:bg-black/75 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Imagen opcional */}
            {aviso.imagenUrl && (
              <div className="relative h-52 w-full bg-circa-surface">
                <img
                  src={aviso.imagenUrl}
                  alt={aviso.titulo}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              </div>
            )}

            {/* Contenido */}
            <div className="p-6 space-y-4">
              <div className="flex items-center gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider ${config.colorBadge}`}
                >
                  <Icono className="w-3.5 h-3.5" />
                  {config.etiqueta}
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-extrabold text-circa-green-dark leading-snug">
                {aviso.titulo}
              </h3>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {aviso.mensaje}
              </p>

              {/* Botones de acción */}
              <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
                <button
                  onClick={() => setAbierto(false)}
                  className="rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  Cerrar
                </button>

                {aviso.enlaceUrl && (
                  <a
                    href={aviso.enlaceUrl}
                    onClick={() => setAbierto(false)}
                    className="inline-flex items-center gap-2 rounded-xl bg-circa-green px-5 py-2.5 text-sm font-bold text-white hover:bg-circa-green-dark transition-colors shadow-sm"
                  >
                    {aviso.enlaceTexto || "Ver más"}
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
