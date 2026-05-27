import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Problemas from "@/components/Problemas";
import Servicios from "@/components/Servicios";
import Equipo from "@/components/Equipo";
import BotChat from "@/components/BotChat";
import CalculadoraROI from "@/components/CalculadoraROI";
import Testimonios from "@/components/Testimonios";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Problemas />
      <Servicios />
      <Equipo />
      <BotChat />
      <CalculadoraROI />
      <Testimonios />
      <Footer />
    </main>
  );
}
