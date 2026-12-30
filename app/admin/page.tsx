"use client";

import { useEffect, useState, FormEvent, ChangeEvent } from "react";
import { supabase } from "@/lib/supabase";
import {
  LogOut,
  Upload,
  Save,
  Trash2,
  Plus,
  CheckCircle2,
  AlertCircle,
  Bell,
  Phone,
  Image as ImageIcon,
  Info,
  GraduationCap,
  Wrench,
  Newspaper,
  Images,
} from "lucide-react";

type TipoAviso = "comunicado" | "noticia" | "informacion";
type Tab =
  | "aviso"
  | "general"
  | "hero"
  | "nosotros"
  | "niveles"
  | "servicios"
  | "noticias"
  | "galeria";

const TABS: { id: Tab; label: string; icon: any }[] = [
  { id: "aviso", label: "Aviso emergente", icon: Bell },
  { id: "general", label: "General y Contacto", icon: Phone },
  { id: "hero", label: "Portada (Hero)", icon: ImageIcon },
  { id: "nosotros", label: "Nosotros", icon: Info },
  { id: "niveles", label: "Niveles", icon: GraduationCap },
  { id: "servicios", label: "Servicios / Talleres", icon: Wrench },
  { id: "noticias", label: "Noticias", icon: Newspaper },
  { id: "galeria", label: "Galería", icon: Images },
];

export default function AdminPage() {
  const [session, setSession] = useState<any>(null);
  const [cargandoSesion, setCargandoSesion] = useState(true);
  const [tab, setTab] = useState<Tab>("aviso");

  // Login
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorLogin, setErrorLogin] = useState("");

  // Feedback global
  const [subiendo, setSubiendo] = useState(false);
  const [guardando, setGuardando] = useState(false);
  const [feedback, setFeedback] = useState<{
    tipo: "ok" | "error";
    texto: string;
  } | null>(null);

  // 1. AVISO EMERGENTE
  const [avisoId, setAvisoId] = useState<string | null>(null);
  const [activo, setActivo] = useState(false);
  const [tipo, setTipo] = useState<TipoAviso>("comunicado");
  const [titulo, setTitulo] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [imagenUrl, setImagenUrl] = useState("");
  const [enlaceUrl, setEnlaceUrl] = useState("");
  const [enlaceTexto, setEnlaceTexto] = useState("");

  // 2. CONFIG GENERAL Y CONTACTO (tabla contenido_sitio, clave='general')
  const [general, setGeneral] = useState({
    telefono: "(054) 000-000",
    correo: "informacion@smpcirca.edu.pe",
    direccion: "Av. Atlántida 401, Alto Selva Alegre, Arequipa",
    lema: "Trabajo, Honor y Lealtad — CIRCA",
    horario: "Lunes a Viernes: 7:30 a.m. - 2:30 p.m.",
    facebook: "",
    whatsapp: "",
  });

  // 3. NOSOTROS (tabla contenido_sitio, clave='nosotros')
  const [nosotros, setNosotros] = useState({
    titulo: "Sobre Nuestra Institución",
    descripcion: "",
    mision: "",
    vision: "",
    imagen_url: "",
  });

  // 4. LISTAS DINÁMICAS
  const [heroSlides, setHeroSlides] = useState<any[]>([]);
  const [niveles, setNiveles] = useState<any[]>([]);
  const [servicios, setServicios] = useState<any[]>([]);
  const [noticias, setNoticias] = useState<any[]>([]);
  const [galeria, setGaleria] = useState<any[]>([]);

  // Formularios temporales para "Agregar nuevo"
  const [nuevoHero, setNuevoHero] = useState({
    badge: "",
    titulo: "",
    descripcion: "",
    imagen_url: "",
    boton1_texto: "",
    boton1_url: "",
    boton2_texto: "",
    boton2_url: "",
  });
  const [nuevoNivel, setNuevoNivel] = useState({
    nombre: "",
    descripcion: "",
    imagen_url: "",
    detalles: "",
  });
  const [nuevoServicio, setNuevoServicio] = useState({
    titulo: "",
    descripcion: "",
    imagen_url: "",
  });
  const [nuevaNoticia, setNuevaNoticia] = useState({
    titulo: "",
    resumen: "",
    contenido: "",
    imagen_url: "",
    fecha: "",
  });
  const [nuevaFoto, setNuevaFoto] = useState({
    titulo: "",
    categoria: "Talleres",
    imagen_url: "",
  });

  useEffect(() => {
    setNuevaNoticia((prev) => ({
      ...prev,
      fecha: prev.fecha || new Date().toISOString().split("T")[0],
    }));

    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setCargandoSesion(false);
    });
    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, newSession) => setSession(newSession)
    );
    return () => listener.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!session) return;
    cargarTodo();
  }, [session]);

  async function cargarTodo() {
    const [aRes, cRes, hRes, nRes, sRes, notRes, gRes] = await Promise.all([
      supabase
        .from("avisos")
        .select("*")
        .order("actualizado_en", { ascending: false })
        .limit(1)
        .maybeSingle(),
      supabase.from("contenido_sitio").select("*"),
      supabase
        .from("hero_slides")
        .select("*")
        .order("orden", { ascending: true }),
      supabase.from("niveles").select("*").order("orden", { ascending: true }),
      supabase
        .from("servicios")
        .select("*")
        .order("orden", { ascending: true }),
      supabase
        .from("noticias")
        .select("*")
        .order("fecha", { ascending: false }),
      supabase.from("galeria").select("*").order("orden", { ascending: true }),
    ]);

    if (aRes.data) {
      setAvisoId(aRes.data.id);
      setActivo(aRes.data.activo);
      setTipo(aRes.data.tipo);
      setTitulo(aRes.data.titulo);
      setMensaje(aRes.data.mensaje);
      setImagenUrl(aRes.data.imagen_url || "");
      setEnlaceUrl(aRes.data.enlace_url || "");
      setEnlaceTexto(aRes.data.enlace_texto || "");
    }

    if (cRes.data) {
      const gen = cRes.data.find((x: any) => x.clave === "general");
      if (gen?.datos) setGeneral((prev) => ({ ...prev, ...gen.datos }));
      const nos = cRes.data.find((x: any) => x.clave === "nosotros");
      if (nos?.datos) setNosotros((prev) => ({ ...prev, ...nos.datos }));
    }

    if (hRes.data) setHeroSlides(hRes.data);
    if (nRes.data) setNiveles(nRes.data);
    if (sRes.data) setServicios(sRes.data);
    if (notRes.data) setNoticias(notRes.data);
    if (gRes.data) setGaleria(gRes.data);
  }

  async function subirImagenGenerica(
    e: ChangeEvent<HTMLInputElement>,
    carpeta: string,
    onSuccess: (url: string) => void
  ) {
    const file = e.target.files?.[0];
    if (!file) return;
    setSubiendo(true);
    setFeedback(null);

    const ext = file.name.split(".").pop();
    const fileName = `${carpeta}/${Date.now()}.${ext}`;
    const { error } = await supabase.storage
      .from("media")
      .upload(fileName, file, { upsert: true });

    if (error) {
      setFeedback({ tipo: "error", texto: "Error al subir: " + error.message });
      setSubiendo(false);
      return;
    }

    const { data } = supabase.storage.from("media").getPublicUrl(fileName);
    onSuccess(data.publicUrl);
    setSubiendo(false);
    setFeedback({
      tipo: "ok",
      texto: "Imagen subida. No olvides guardar los cambios.",
    });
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
      setFeedback({ tipo: "error", texto: error.message });
    } else {
      if (!avisoId && data?.id) setAvisoId(data.id);
      setFeedback({ tipo: "ok", texto: "Aviso emergente guardado." });
    }
    setGuardando(false);
  }

  async function handleGuardarContenido(clave: string, datos: any) {
    setGuardando(true);
    setFeedback(null);
    const { error } = await supabase
      .from("contenido_sitio")
      .upsert({ clave, datos, updated_at: new Date().toISOString() });
    setFeedback(
      error
        ? { tipo: "error", texto: error.message }
        : { tipo: "ok", texto: "Sección guardada correctamente." }
    );
    setGuardando(false);
  }

  async function handleAgregarItem(
    tabla: string,
    item: any,
    reset: () => void
  ) {
    setGuardando(true);
    setFeedback(null);
    const { error } = await supabase.from(tabla).insert(item);
    if (error) {
      setFeedback({ tipo: "error", texto: error.message });
    } else {
      reset();
      await cargarTodo();
      setFeedback({ tipo: "ok", texto: "Elemento agregado." });
    }
    setGuardando(false);
  }

  async function handleEliminarItem(tabla: string, id: string) {
    if (!confirm("¿Eliminar este elemento?")) return;
    const { error } = await supabase.from(tabla).delete().eq("id", id);
    if (error) {
      setFeedback({ tipo: "error", texto: error.message });
    } else {
      await cargarTodo();
      setFeedback({ tipo: "ok", texto: "Elemento eliminado." });
    }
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
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Cabecera */}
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
            <LogOut className="w-4 h-4" /> Cerrar sesión
          </button>
        </div>

        {/* Pestañas */}
        <div className="flex flex-wrap gap-2 bg-white p-2 rounded-2xl shadow-sm border border-slate-200">
          {TABS.map((t) => {
            const Icon = t.icon;
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => {
                  setTab(t.id);
                  setFeedback(null);
                }}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                  active
                    ? "bg-circa-green text-white"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                <Icon className="w-4 h-4" /> {t.label}
              </button>
            );
          })}
        </div>

        {/* Feedback */}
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

        {/* TAB 1: AVISO EMERGENTE */}
        {tab === "aviso" && (
          <form
            onSubmit={handleGuardarAviso}
            className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-5"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h2 className="text-lg font-bold text-slate-800">
                Ventana Emergente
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
            <select
              value={tipo}
              onChange={(e) => setTipo(e.target.value as TipoAviso)}
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm bg-white"
            >
              <option value="comunicado">Comunicado Urgente (Rojo)</option>
              <option value="noticia">Noticia Destacada (Dorado)</option>
              <option value="informacion">
                Información Institucional (Verde)
              </option>
            </select>
            <input
              type="text"
              required
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
              placeholder="Título"
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
            />
            <textarea
              required
              rows={4}
              value={mensaje}
              onChange={(e) => setMensaje(e.target.value)}
              placeholder="Mensaje"
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
            />
            <div className="flex items-center gap-3">
              <label className="inline-flex items-center gap-2 rounded-xl bg-slate-100 hover:bg-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 cursor-pointer">
                <Upload className="w-4 h-4" />
                {subiendo ? "Subiendo..." : "Subir imagen"}
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) =>
                    subirImagenGenerica(e, "avisos", setImagenUrl)
                  }
                  className="hidden"
                />
              </label>
              {imagenUrl && (
                <button
                  type="button"
                  onClick={() => setImagenUrl("")}
                  className="text-sm text-red-600 inline-flex items-center gap-1 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" /> Quitar
                </button>
              )}
            </div>
            {imagenUrl && (
              <img
                src={imagenUrl}
                alt="Vista previa"
                className="h-40 w-full object-cover rounded-xl border"
              />
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                value={enlaceUrl}
                onChange={(e) => setEnlaceUrl(e.target.value)}
                placeholder="Enlace del botón (opcional)"
                className="rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
              />
              <input
                type="text"
                value={enlaceTexto}
                onChange={(e) => setEnlaceTexto(e.target.value)}
                placeholder="Texto del botón (opcional)"
                className="rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
              />
            </div>
            <button
              type="submit"
              disabled={guardando}
              className="inline-flex items-center gap-2 rounded-xl bg-circa-green px-6 py-3 text-sm font-bold text-white hover:bg-circa-green-dark cursor-pointer"
            >
              <Save className="w-4 h-4" />{" "}
              {guardando ? "Guardando..." : "Guardar Aviso"}
            </button>
          </form>
        )}

        {/* TAB 2: GENERAL Y CONTACTO */}
        {tab === "general" && (
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-4">
            <h2 className="text-lg font-bold text-slate-800 border-b pb-3">
              Datos de Contacto y Barra Superior
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Teléfono
                </label>
                <input
                  value={general.telefono}
                  onChange={(e) =>
                    setGeneral({ ...general, telefono: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Correo institucional
                </label>
                <input
                  value={general.correo}
                  onChange={(e) =>
                    setGeneral({ ...general, correo: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Dirección
                </label>
                <input
                  value={general.direccion}
                  onChange={(e) =>
                    setGeneral({ ...general, direccion: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Lema institucional
                </label>
                <input
                  value={general.lema}
                  onChange={(e) =>
                    setGeneral({ ...general, lema: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Horario de atención
                </label>
                <input
                  value={general.horario}
                  onChange={(e) =>
                    setGeneral({ ...general, horario: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  WhatsApp (ej. 51949744272)
                </label>
                <input
                  value={general.whatsapp}
                  onChange={(e) =>
                    setGeneral({ ...general, whatsapp: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Facebook URL
                </label>
                <input
                  value={general.facebook}
                  onChange={(e) =>
                    setGeneral({ ...general, facebook: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
            </div>
            <button
              onClick={() => handleGuardarContenido("general", general)}
              disabled={guardando}
              className="inline-flex items-center gap-2 rounded-xl bg-circa-green px-6 py-2.5 text-sm font-bold text-white hover:bg-circa-green-dark cursor-pointer"
            >
              <Save className="w-4 h-4" /> Guardar Contacto
            </button>
          </div>
        )}

        {/* TAB 3: HERO / PORTADA */}
        {tab === "hero" && (
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-4">
              <h2 className="text-lg font-bold text-slate-800 border-b pb-3">
                Nueva Diapositiva (Hero)
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  placeholder="Etiqueta (ej. INNOVACIÓN)"
                  value={nuevoHero.badge}
                  onChange={(e) =>
                    setNuevoHero({ ...nuevoHero, badge: e.target.value })
                  }
                  className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
                <input
                  placeholder="Título principal"
                  value={nuevoHero.titulo}
                  onChange={(e) =>
                    setNuevoHero({ ...nuevoHero, titulo: e.target.value })
                  }
                  className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
                <textarea
                  placeholder="Descripción breve"
                  value={nuevoHero.descripcion}
                  onChange={(e) =>
                    setNuevoHero({ ...nuevoHero, descripcion: e.target.value })
                  }
                  className="sm:col-span-2 rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  rows={2}
                />
                <input
                  placeholder="Botón 1 texto"
                  value={nuevoHero.boton1_texto}
                  onChange={(e) =>
                    setNuevoHero({ ...nuevoHero, boton1_texto: e.target.value })
                  }
                  className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
                <input
                  placeholder="Botón 1 URL (ej. #contacto)"
                  value={nuevoHero.boton1_url}
                  onChange={(e) =>
                    setNuevoHero({ ...nuevoHero, boton1_url: e.target.value })
                  }
                  className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <label className="inline-flex items-center gap-2 rounded-xl bg-slate-100 hover:bg-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 cursor-pointer">
                <Upload className="w-4 h-4" /> Subir fondo
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) =>
                    subirImagenGenerica(e, "hero", (url) =>
                      setNuevoHero({ ...nuevoHero, imagen_url: url })
                    )
                  }
                  className="hidden"
                />
              </label>
              {nuevoHero.imagen_url && (
                <img
                  src={nuevoHero.imagen_url}
                  alt="Preview"
                  className="h-32 w-full object-cover rounded-xl border"
                />
              )}
              <div>
                <button
                  onClick={() =>
                    handleAgregarItem("hero_slides", nuevoHero, () =>
                      setNuevoHero({
                        badge: "",
                        titulo: "",
                        descripcion: "",
                        imagen_url: "",
                        boton1_texto: "",
                        boton1_url: "",
                        boton2_texto: "",
                        boton2_url: "",
                      })
                    )
                  }
                  disabled={!nuevoHero.titulo || !nuevoHero.imagen_url}
                  className="inline-flex items-center gap-2 rounded-xl bg-circa-green px-5 py-2.5 text-sm font-bold text-white disabled:opacity-50 cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Agregar Diapositiva
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {heroSlides.map((s) => (
                <div
                  key={s.id}
                  className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm"
                >
                  <img
                    src={s.imagen_url}
                    alt={s.titulo}
                    className="h-32 w-full object-cover"
                  />
                  <div className="p-4 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold text-circa-green">
                        {s.badge}
                      </p>
                      <p className="font-bold text-sm text-slate-800">
                        {s.titulo}
                      </p>
                    </div>
                    <button
                      onClick={() => handleEliminarItem("hero_slides", s.id)}
                      className="text-red-600 p-2 hover:bg-red-50 rounded-lg cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: NOSOTROS */}
        {tab === "nosotros" && (
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-4">
            <h2 className="text-lg font-bold text-slate-800 border-b pb-3">
              Sección Nosotros
            </h2>
            <input
              value={nosotros.titulo}
              onChange={(e) =>
                setNosotros({ ...nosotros, titulo: e.target.value })
              }
              placeholder="Título"
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
            <textarea
              rows={3}
              value={nosotros.descripcion}
              onChange={(e) =>
                setNosotros({ ...nosotros, descripcion: e.target.value })
              }
              placeholder="Historia / Descripción institucional"
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <textarea
                rows={3}
                value={nosotros.mision}
                onChange={(e) =>
                  setNosotros({ ...nosotros, mision: e.target.value })
                }
                placeholder="Misión"
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
              <textarea
                rows={3}
                value={nosotros.vision}
                onChange={(e) =>
                  setNosotros({ ...nosotros, vision: e.target.value })
                }
                placeholder="Visión"
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <label className="inline-flex items-center gap-2 rounded-xl bg-slate-100 hover:bg-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 cursor-pointer">
              <Upload className="w-4 h-4" /> Subir foto institucional
              <input
                type="file"
                accept="image/*"
                onChange={(e) =>
                  subirImagenGenerica(e, "nosotros", (url) =>
                    setNosotros({ ...nosotros, imagen_url: url })
                  )
                }
                className="hidden"
              />
            </label>
            {nosotros.imagen_url && (
              <img
                src={nosotros.imagen_url}
                alt="Nosotros"
                className="h-40 w-full object-cover rounded-xl border"
              />
            )}
            <div>
              <button
                onClick={() => handleGuardarContenido("nosotros", nosotros)}
                disabled={guardando}
                className="inline-flex items-center gap-2 rounded-xl bg-circa-green px-6 py-2.5 text-sm font-bold text-white cursor-pointer"
              >
                <Save className="w-4 h-4" /> Guardar Nosotros
              </button>
            </div>
          </div>
        )}

        {/* TAB 5: NIVELES */}
        {tab === "niveles" && (
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-3">
              <h2 className="text-lg font-bold text-slate-800 border-b pb-3">
                Agregar Nivel Educativo
              </h2>
              <input
                placeholder="Nombre (ej. Inicial, Primaria, Secundaria)"
                value={nuevoNivel.nombre}
                onChange={(e) =>
                  setNuevoNivel({ ...nuevoNivel, nombre: e.target.value })
                }
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
              <textarea
                placeholder="Descripción"
                value={nuevoNivel.descripcion}
                onChange={(e) =>
                  setNuevoNivel({ ...nuevoNivel, descripcion: e.target.value })
                }
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                rows={2}
              />
              <label className="inline-flex items-center gap-2 rounded-xl bg-slate-100 hover:bg-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 cursor-pointer">
                <Upload className="w-4 h-4" /> Subir imagen
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) =>
                    subirImagenGenerica(e, "niveles", (url) =>
                      setNuevoNivel({ ...nuevoNivel, imagen_url: url })
                    )
                  }
                  className="hidden"
                />
              </label>
              <div>
                <button
                  onClick={() =>
                    handleAgregarItem("niveles", nuevoNivel, () =>
                      setNuevoNivel({
                        nombre: "",
                        descripcion: "",
                        imagen_url: "",
                        detalles: "",
                      })
                    )
                  }
                  disabled={!nuevoNivel.nombre}
                  className="inline-flex items-center gap-2 rounded-xl bg-circa-green px-5 py-2.5 text-sm font-bold text-white disabled:opacity-50 cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Agregar Nivel
                </button>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {niveles.map((n) => (
                <div
                  key={n.id}
                  className="bg-white rounded-2xl border p-4 shadow-sm flex flex-col justify-between"
                >
                  <div>
                    {n.imagen_url && (
                      <img
                        src={n.imagen_url}
                        alt={n.nombre}
                        className="h-28 w-full object-cover rounded-xl mb-3"
                      />
                    )}
                    <p className="font-bold text-slate-800">{n.nombre}</p>
                    <p className="text-xs text-slate-500 mt-1">
                      {n.descripcion}
                    </p>
                  </div>
                  <button
                    onClick={() => handleEliminarItem("niveles", n.id)}
                    className="mt-3 text-red-600 text-xs inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Eliminar
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 6: SERVICIOS / TALLERES */}
        {tab === "servicios" && (
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-3">
              <h2 className="text-lg font-bold text-slate-800 border-b pb-3">
                Agregar Servicio / Taller
              </h2>
              <input
                placeholder="Título (ej. Taller de Robótica)"
                value={nuevoServicio.titulo}
                onChange={(e) =>
                  setNuevoServicio({ ...nuevoServicio, titulo: e.target.value })
                }
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
              <textarea
                placeholder="Descripción"
                value={nuevoServicio.descripcion}
                onChange={(e) =>
                  setNuevoServicio({
                    ...nuevoServicio,
                    descripcion: e.target.value,
                  })
                }
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                rows={2}
              />
              <label className="inline-flex items-center gap-2 rounded-xl bg-slate-100 hover:bg-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 cursor-pointer">
                <Upload className="w-4 h-4" /> Subir imagen
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) =>
                    subirImagenGenerica(e, "servicios", (url) =>
                      setNuevoServicio({ ...nuevoServicio, imagen_url: url })
                    )
                  }
                  className="hidden"
                />
              </label>
              <div>
                <button
                  onClick={() =>
                    handleAgregarItem("servicios", nuevoServicio, () =>
                      setNuevoServicio({
                        titulo: "",
                        descripcion: "",
                        imagen_url: "",
                      })
                    )
                  }
                  disabled={!nuevoServicio.titulo}
                  className="inline-flex items-center gap-2 rounded-xl bg-circa-green px-5 py-2.5 text-sm font-bold text-white disabled:opacity-50 cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Agregar Servicio
                </button>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {servicios.map((s) => (
                <div
                  key={s.id}
                  className="bg-white rounded-2xl border p-4 shadow-sm"
                >
                  {s.imagen_url && (
                    <img
                      src={s.imagen_url}
                      alt={s.titulo}
                      className="h-28 w-full object-cover rounded-xl mb-3"
                    />
                  )}
                  <p className="font-bold text-slate-800">{s.titulo}</p>
                  <p className="text-xs text-slate-500 mt-1">{s.descripcion}</p>
                  <button
                    onClick={() => handleEliminarItem("servicios", s.id)}
                    className="mt-3 text-red-600 text-xs inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Eliminar
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 7: NOTICIAS */}
        {tab === "noticias" && (
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-3">
              <h2 className="text-lg font-bold text-slate-800 border-b pb-3">
                Publicar Noticia
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <input
                  placeholder="Título de la noticia"
                  value={nuevaNoticia.titulo}
                  onChange={(e) =>
                    setNuevaNoticia({ ...nuevaNoticia, titulo: e.target.value })
                  }
                  className="sm:col-span-2 rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
                <input
                  type="date"
                  value={nuevaNoticia.fecha}
                  onChange={(e) =>
                    setNuevaNoticia({ ...nuevaNoticia, fecha: e.target.value })
                  }
                  className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <textarea
                placeholder="Resumen corto"
                value={nuevaNoticia.resumen}
                onChange={(e) =>
                  setNuevaNoticia({ ...nuevaNoticia, resumen: e.target.value })
                }
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                rows={2}
              />
              <label className="inline-flex items-center gap-2 rounded-xl bg-slate-100 hover:bg-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 cursor-pointer">
                <Upload className="w-4 h-4" /> Subir foto
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) =>
                    subirImagenGenerica(e, "noticias", (url) =>
                      setNuevaNoticia({ ...nuevaNoticia, imagen_url: url })
                    )
                  }
                  className="hidden"
                />
              </label>
              <div>
                <button
                  onClick={() =>
                    handleAgregarItem("noticias", nuevaNoticia, () =>
                      setNuevaNoticia({
                        titulo: "",
                        resumen: "",
                        contenido: "",
                        imagen_url: "",
                        fecha: new Date().toISOString().split("T")[0],
                      })
                    )
                  }
                  disabled={!nuevaNoticia.titulo}
                  className="inline-flex items-center gap-2 rounded-xl bg-circa-green px-5 py-2.5 text-sm font-bold text-white disabled:opacity-50 cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Publicar Noticia
                </button>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {noticias.map((n) => (
                <div
                  key={n.id}
                  className="bg-white rounded-2xl border p-4 shadow-sm flex gap-4"
                >
                  {n.imagen_url && (
                    <img
                      src={n.imagen_url}
                      alt={n.titulo}
                      className="h-20 w-20 object-cover rounded-xl shrink-0"
                    />
                  )}
                  <div className="flex-1">
                    <p className="text-xs text-slate-400">{n.fecha}</p>
                    <p className="font-bold text-sm text-slate-800">
                      {n.titulo}
                    </p>
                    <button
                      onClick={() => handleEliminarItem("noticias", n.id)}
                      className="mt-2 text-red-600 text-xs inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Eliminar
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 8: GALERÍA */}
        {tab === "galeria" && (
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-3">
              <h2 className="text-lg font-bold text-slate-800 border-b pb-3">
                Subir Foto a la Galería
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  placeholder="Título o descripción"
                  value={nuevaFoto.titulo}
                  onChange={(e) =>
                    setNuevaFoto({ ...nuevaFoto, titulo: e.target.value })
                  }
                  className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
                <input
                  placeholder="Categoría (ej. Talleres, Deportes)"
                  value={nuevaFoto.categoria}
                  onChange={(e) =>
                    setNuevaFoto({ ...nuevaFoto, categoria: e.target.value })
                  }
                  className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <label className="inline-flex items-center gap-2 rounded-xl bg-slate-100 hover:bg-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 cursor-pointer">
                <Upload className="w-4 h-4" /> Seleccionar foto
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) =>
                    subirImagenGenerica(e, "galeria", (url) =>
                      setNuevaFoto({ ...nuevaFoto, imagen_url: url })
                    )
                  }
                  className="hidden"
                />
              </label>
              {nuevaFoto.imagen_url && (
                <img
                  src={nuevaFoto.imagen_url}
                  alt="Preview"
                  className="h-32 w-48 object-cover rounded-xl border"
                />
              )}
              <div>
                <button
                  onClick={() =>
                    handleAgregarItem("galeria", nuevaFoto, () =>
                      setNuevaFoto({
                        titulo: "",
                        categoria: "Talleres",
                        imagen_url: "",
                      })
                    )
                  }
                  disabled={!nuevaFoto.imagen_url}
                  className="inline-flex items-center gap-2 rounded-xl bg-circa-green px-5 py-2.5 text-sm font-bold text-white disabled:opacity-50 cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Guardar en Galería
                </button>
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {galeria.map((g) => (
                <div
                  key={g.id}
                  className="bg-white rounded-2xl border overflow-hidden shadow-sm"
                >
                  <img
                    src={g.imagen_url}
                    alt={g.titulo || "Foto"}
                    className="h-28 w-full object-cover"
                  />
                  <div className="p-2 flex items-center justify-between">
                    <span className="text-xs font-medium truncate">
                      {g.titulo || g.categoria}
                    </span>
                    <button
                      onClick={() => handleEliminarItem("galeria", g.id)}
                      className="text-red-600 p-1 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
