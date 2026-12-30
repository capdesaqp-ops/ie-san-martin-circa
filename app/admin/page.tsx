"use client";

import { useEffect, useState, FormEvent, ChangeEvent } from "react";
import { supabase } from "@/lib/supabase";
import {
  LogOut,
  Upload,
  Save,
  Trash2,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

type TipoAviso = "comunicado" | "noticia" | "informacion";

export default function AdminPage() {
  const [session, setSession] = useState<any>(null);
  const [cargandoSesion, setCargandoSesion] = useState(true);

  // Login
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorLogin, setErrorLogin] = useState("");

  // Estado del aviso (modal)
  const [avisoId, setAvisoId] = useState<string | null>(null);
  const [activo, setActivo] = useState(false);
  const [tipo, setTipo] = useState<TipoAviso>("comunicado");
  const [titulo, setTitulo] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [imagenUrl, setImagenUrl] = useState("");
  const [enlaceUrl, setEnlaceUrl] = useState("");
  const [enlaceTexto, setEnlaceTexto] = useState("");

  const [subiendo, setSubiendo] = useState(false);
  const [guardando, setGuardando] = useState(false);
  const [feedback, setFeedback] = useState<{
    tipo: "ok" | "error";
    texto: string;
  } | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setCargandoSesion(false);
    });

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, newSession) => {
        setSession(newSession);
      }
    );

    return () => listener.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!session) return;
    cargarAvisoActual();
  }, [session]);

  async function cargarAvisoActual() {
    const { data } = await supabase
      .from("avisos")
      .select("*")
      .order("actualizado_en", { ascending: false })
      .limit(1)
      .maybeSingle();

    if (data) {
      setAvisoId(data.id);
      setActivo(data.activo);
      setTipo(data.tipo);
      setTitulo(data.titulo);
      setMensaje(data.mensaje);
      setImagenUrl(data.imagen_url || "");
      setEnlaceUrl(data.enlace_url || "");
      setEnlaceTexto(data.enlace_texto || "");
    }
  }

  async function handleLogin(e: FormEvent) {
    e.preventDefault();
    setErrorLogin("");
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) setErrorLogin("Correo o contraseña incorrectos.");
  }

  async function handleLogout() {
    await supabase.auth.signOut();
  }

  async function handleSubirImagen(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setSubiendo(true);
    setFeedback(null);

    const ext = file.name.split(".").pop();
    const fileName = `avisos/${Date.now()}.${ext}`;

    const { error } = await supabase.storage
      .from("media")
      .upload(fileName, file, { upsert: true });

    if (error) {
      setFeedback({
        tipo: "error",
        texto: "Error al subir la imagen: " + error.message,
      });
      setSubiendo(false);
      return;
    }

    const { data } = supabase.storage.from("media").getPublicUrl(fileName);
    setImagenUrl(data.publicUrl);
    setSubiendo(false);
    setFeedback({
      tipo: "ok",
      texto: "Imagen subida correctamente. No olvides guardar.",
    });
  }

  async function handleGuardarAviso(e: FormEvent) {
    e.preventDefault();
    setGuardando(true);
    setFeedback(null);

    const payload = {
      activo,
      tipo,
      titulo,
      mensaje,
      imagen_url: imagenUrl || null,
      enlace_url: enlaceUrl || null,
      enlace_texto: enlaceTexto || null,
      actualizado_en: new Date().toISOString(),
    };

    const query = avisoId
      ? supabase.from("avisos").update(payload).eq("id", avisoId)
      : supabase.from("avisos").insert(payload).select().single();

    const { data, error } = await query;

    if (error) {
      setFeedback({
        tipo: "error",
        texto: "No se pudo guardar: " + error.message,
      });
    } else {
      if (!avisoId && data?.id) setAvisoId(data.id);
      setFeedback({
        tipo: "ok",
        texto: "¡Cambios guardados y publicados en la web!",
      });
    }
    setGuardando(false);
  }

  if (cargandoSesion) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 text-slate-600">
        Cargando panel...
      </div>
    );
  }

  if (!session) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100 p-4">
        <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg border border-slate-200">
          <div className="text-center mb-6">
            <h1 className="text-2xl font-extrabold text-circa-green-dark">
              Panel Administrativo
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              I.E. San Martín de Porres - CIRCA
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">
                Correo institucional
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-circa-green focus:outline-none"
                placeholder="admin@smpcirca.edu.pe"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">
                Contraseña
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-circa-green focus:outline-none"
                placeholder="••••••••"
              />
            </div>

            {errorLogin && (
              <p className="text-sm text-red-600 bg-red-50 rounded-lg p-2.5">
                {errorLogin}
              </p>
            )}

            <button
              type="submit"
              className="w-full rounded-xl bg-circa-green py-2.5 text-sm font-bold text-white hover:bg-circa-green-dark transition-colors cursor-pointer"
            >
              Ingresar
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4">
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-5 rounded-2xl shadow-sm border border-slate-200">
          <div>
            <h1 className="text-xl font-extrabold text-circa-green-dark">
              Administración de la Web
            </h1>
            <p className="text-xs text-slate-500">{session.user.email}</p>
          </div>
          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            Cerrar sesión
          </button>
        </div>

        <form
          onSubmit={handleGuardarAviso}
          className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-5"
        >
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <h2 className="text-lg font-bold text-slate-800">
              Ventana Emergente (Comunicados / Noticias / Información)
            </h2>
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={activo}
                onChange={(e) => setActivo(e.target.checked)}
                className="w-4 h-4 accent-circa-green"
              />
              <span className="text-sm font-semibold text-slate-700">
                {activo ? "Visible en la web" : "Oculto"}
              </span>
            </label>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">
              Tipo de aviso
            </label>
            <select
              value={tipo}
              onChange={(e) => setTipo(e.target.value as TipoAviso)}
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm bg-white focus:border-circa-green focus:outline-none"
            >
              <option value="comunicado">Comunicado Urgente (Rojo)</option>
              <option value="noticia">Noticia Destacada (Dorado CIRCA)</option>
              <option value="informacion">
                Información Institucional (Verde)
              </option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">
              Título
            </label>
            <input
              type="text"
              required
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-circa-green focus:outline-none"
              placeholder="Ej. Proceso de Matrícula 2027"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">
              Mensaje
            </label>
            <textarea
              required
              rows={4}
              value={mensaje}
              onChange={(e) => setMensaje(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-circa-green focus:outline-none"
              placeholder="Escribe el comunicado, noticia o información..."
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-semibold text-slate-700">
              Imagen / Afiche (opcional)
            </label>
            <div className="flex flex-wrap items-center gap-3">
              <label className="inline-flex items-center gap-2 rounded-xl bg-slate-100 hover:bg-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 cursor-pointer">
                <Upload className="w-4 h-4" />
                {subiendo ? "Subiendo..." : "Subir imagen"}
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleSubirImagen}
                  className="hidden"
                />
              </label>

              {imagenUrl && (
                <button
                  type="button"
                  onClick={() => setImagenUrl("")}
                  className="inline-flex items-center gap-1 text-sm text-red-600 hover:underline cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" /> Quitar imagen
                </button>
              )}
            </div>

            {imagenUrl && (
              <img
                src={imagenUrl}
                alt="Vista previa"
                className="mt-2 h-40 w-full object-cover rounded-xl border border-slate-200"
              />
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">
                Enlace del botón (opcional)
              </label>
              <input
                type="text"
                value={enlaceUrl}
                onChange={(e) => setEnlaceUrl(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-circa-green focus:outline-none"
                placeholder="Ej. #contacto o https://..."
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">
                Texto del botón (opcional)
              </label>
              <input
                type="text"
                value={enlaceTexto}
                onChange={(e) => setEnlaceTexto(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-circa-green focus:outline-none"
                placeholder="Ej. Más información"
              />
            </div>
          </div>

          {feedback && (
            <div
              className={`flex items-center gap-2 rounded-xl p-3 text-sm font-medium ${
                feedback.tipo === "ok"
                  ? "bg-green-50 text-green-700"
                  : "bg-red-50 text-red-700"
              }`}
            >
              {feedback.tipo === "ok" ? (
                <CheckCircle2 className="w-4 h-4" />
              ) : (
                <AlertCircle className="w-4 h-4" />
              )}
              {feedback.texto}
            </div>
          )}

          <button
            type="submit"
            disabled={guardando}
            className="inline-flex items-center gap-2 rounded-xl bg-circa-green px-6 py-3 text-sm font-bold text-white hover:bg-circa-green-dark transition-colors disabled:opacity-60 cursor-pointer"
          >
            <Save className="w-4 h-4" />
            {guardando ? "Guardando..." : "Guardar y Publicar"}
          </button>
        </form>
      </div>
    </div>
  );
}
