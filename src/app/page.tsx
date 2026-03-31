"use client";

import Header from "@/components/emanuel/Header";
import Hero from "@/components/emanuel/Hero";
import About from "@/components/emanuel/About";
import MenuSection from "@/components/emanuel/MenuSection";
import PromoBanner from "@/components/emanuel/PromoBanner";
import LocationSection from "@/components/emanuel/LocationSection";
import GallerySection from "@/components/emanuel/GallerySection";
import TestimonialsSection from "@/components/emanuel/TestimonialsSection";
import Footer from "@/components/emanuel/Footer";
import WhatsAppButton from "@/components/emanuel/WhatsAppButton";
import CartSidebar from "@/components/emanuel/CartSidebar";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-emanuel-black">
      {/* Navegación fija */}
      <Header />

      {/* Sección Hero - Pantalla completa */}
      <Hero />

      {/* Sobre Nosotros */}
      <About />

      {/* Menú Completo */}
      <MenuSection />

      {/* Promociones del Día */}
      <PromoBanner />

      {/* Ubicación y Horarios */}
      <LocationSection />

      {/* Galería */}
      <GallerySection />

      {/* Testimonios */}
      <TestimonialsSection />

      {/* Footer */}
      <Footer />

      {/* Carrito lateral */}
      <CartSidebar />

      {/* Botón flotante WhatsApp */}
      <WhatsAppButton />
    </div>
  );
}
