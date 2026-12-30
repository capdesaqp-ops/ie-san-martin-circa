"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Megaphone, Newspaper, Info, ExternalLink } from "lucide-react";
import { supabase } from "@/lib/supabase";

export type TipoAviso = "comunicado" | "noticia" | "informacion";

export interface AvisoData {
  id?: string;
  activo: boolean;
  tipo: TipoAviso;
  titulo: string;
  mensaje: string;
  imagen_url?: string | null;
  enlace_url?: string | null;
  enlace_texto?: string | null;
}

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

export default function AvisoModal() {
  const [aviso, setAviso] = useState<AvisoData | null>(null);
  const [abierto, setAbierto] = useState(false);

  useEffect(() => {
    async function cargarAviso() {
      const { data, error } = await supabase
        .from("avisos")
        .select("*")
        .eq("activo", true)
        .order("actualizado_en", { ascending: false })
        .limit(1)
        .maybeSingle();

      if (!error && data) {
        setAviso(data as AvisoData);
        setTimeout(() => setAbierto(true), 600);
      }
    }

    cargarAviso();
  }, []);

  if (!aviso || !aviso.activo) return null;

  const config = ESTILOS_POR_TIPO[aviso.tipo] ?? ESTILOS_POR_TIPO.informacion;
  const Icono = config.icono;

  return (
    <AnimatePresence>
      {abierto && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setAbierto(false)}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ duration: 0.25 }}
            className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl border border-circa-green/15"
          >
            <button
              onClick={() => setAbierto(false)}
              aria-label="Cerrar ventana"
              className="absolute top-3 right-3 z-20 rounded-full bg-black/50 p-1.5 text-white hover:bg-black/75 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {aviso.imagen_url && (
              <div className="relative h-52 w-full bg-circa-surface">
                <img
                  src={aviso.imagen_url}
                  alt={aviso.titulo}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              </div>
            )}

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

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed whitespace-pre-line">
                {aviso.mensaje}
              </p>

              <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
                <button
                  onClick={() => setAbierto(false)}
                  className="rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  Cerrar
                </button>

                {aviso.enlace_url && (
                  <a
                    href={aviso.enlace_url}
                    onClick={() => setAbierto(false)}
                    className="inline-flex items-center gap-2 rounded-xl bg-circa-green px-5 py-2.5 text-sm font-bold text-white hover:bg-circa-green-dark transition-colors shadow-sm"
                  >
                    {aviso.enlace_texto || "Ver más"}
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
