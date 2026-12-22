"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";

export default function Contacto() {
  return (
    <section id="contacto" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-circa-green font-bold text-sm uppercase tracking-widest">
            Comunícate con Nosotros
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-circa-green-dark">
            Contacto y Admisión
          </h2>
          <div className="w-20 h-1.5 bg-circa-gold mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <p className="text-slate-600 leading-relaxed">
              ¿Deseas conocer más sobre nuestra propuesta educativa o el proceso
              de matrícula? Escríbenos o visítanos en nuestra sede en Arequipa.
            </p>

            {[
              {
                icon: MapPin,
                label: "Dirección",
                value: "Arequipa, Perú (Coloca aquí la calle exacta)",
              },
              { icon: Phone, label: "Teléfono", value: "(054) 000-000" },
              {
                icon: Mail,
                label: "Correo Electrónico",
                value: "contacto@iesanmartin-circa.edu.pe",
              },
              {
                icon: Clock,
                label: "Horario de Atención",
                value: "Lunes a Viernes: 8:00 a.m. – 1:30 p.m.",
              },
            ].map((item) => (
              <div key={item.label} className="flex items-start gap-4">
                <div className="p-3 bg-circa-surface text-circa-green rounded-xl shrink-0 border border-circa-green/15">
                  <item.icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-circa-green-dark text-sm">
                    {item.label}
                  </h3>
                  <p className="text-slate-600 text-sm mt-0.5">{item.value}</p>
                </div>
              </div>
            ))}
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            action="https://formsubmit.co/TU-CORREO@dominio.edu.pe"
            method="POST"
            className="bg-circa-surface border border-circa-green/15 rounded-3xl p-8 space-y-5 shadow-sm"
          >
            <div>
              <label className="block text-sm font-semibold text-circa-green-dark mb-1.5">
                Nombre completo
              </label>
              <input
                type="text"
                name="nombre"
                required
                placeholder="Ej. María López"
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-circa-green"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-circa-green-dark mb-1.5">
                  Correo electrónico
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="correo@ejemplo.com"
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-circa-green"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-circa-green-dark mb-1.5">
                  Teléfono / WhatsApp
                </label>
                <input
                  type="tel"
                  name="telefono"
                  placeholder="999 999 999"
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-circa-green"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-circa-green-dark mb-1.5">
                Mensaje o consulta
              </label>
              <textarea
                name="mensaje"
                rows={4}
                required
                placeholder="Indica el nivel de interés y tu consulta..."
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-circa-green"
              />
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 bg-circa-green hover:bg-circa-green-dark text-white font-bold py-3.5 rounded-xl transition-all shadow-md"
            >
              <Send className="w-4 h-4 text-circa-gold" />
              Enviar Consulta
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
