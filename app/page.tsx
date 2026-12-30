import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Nosotros from "@/components/Nosotros";
import Niveles from "@/components/Niveles";
import Servicios from "@/components/Servicios";
import Noticias from "@/components/Noticias";
import Galeria from "@/components/Galeria";
import Contacto from "@/components/Contacto";
import Footer from "@/components/Footer";
import AvisoModal from "@/components/AvisoModal";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-slate-900 overflow-x-hidden">
      <AvisoModal />
      <Navbar />
      <Hero />
      <Nosotros />
      <Niveles />
      <Servicios />
      <Noticias />
      <Galeria />
      <Contacto />
      <Footer />
    </main>
  );
}
