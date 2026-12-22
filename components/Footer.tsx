export default function Footer() {
  return (
    <footer className="bg-circa-green-dark text-white/85 border-t-4 border-circa-gold">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          <div className="flex items-center gap-4">
            <img
              src="/images/logo-san-martin.jpg"
              alt="Logo I.E. San Martín de Porres - CIRCA"
              className="w-16 h-16 rounded-full bg-white p-1 object-contain"
            />
            <div>
              <h3 className="font-bold text-white text-lg">
                I.E. San Martín de Porres
              </h3>
              <p className="text-sm text-circa-gold font-semibold">
                CIRCA • Arequipa
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2 md:justify-center text-sm">
            <a href="#inicio" className="hover:text-circa-gold transition-colors">
              Inicio
            </a>
            <a href="#nosotros" className="hover:text-circa-gold transition-colors">
              Nosotros
            </a>
            <a href="#niveles" className="hover:text-circa-gold transition-colors">
              Niveles
            </a>
            <a href="#servicios" className="hover:text-circa-gold transition-colors">
              Servicios
            </a>
            <a href="#noticias" className="hover:text-circa-gold transition-colors">
              Noticias
            </a>
            <a href="#contacto" className="hover:text-circa-gold transition-colors">
              Contacto
            </a>
          </div>

          <div className="md:text-right text-xs text-white/70">
            <p>© 2026 I.E. San Martín de Porres - CIRCA.</p>
            <p className="mt-1">Trabajo, Honor y Lealtad.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
