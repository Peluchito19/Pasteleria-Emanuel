'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.3,
    },
  },
};

const childVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: 'easeOut' },
  },
};

const btnContainerVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.9,
    },
  },
};

const btnChildVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
};

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true });

  const scrollToMenu = () => {
    const el = document.getElementById('menu');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const openWhatsApp = () => {
    const phone = '569XXXXXXXX'; // Replace with real number
    const message = encodeURIComponent(
      '¡Hola Emanuel! Me gustaría hacer un pedido 🍰'
    );
    window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
  };

  return (
    <section
      id="inicio"
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/hero-pastries.webp')" }}
      />

      {/* Dark Overlay Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-emanuel-black" />

      {/* Content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center"
      >
        {/* Subtitle */}
        <motion.p
          variants={childVariants}
          className="text-emanuel-gold text-xs sm:text-sm uppercase tracking-[0.25em] font-medium mb-6"
        >
          Pastelería Criolla &amp; Gastronomía Urbana
        </motion.p>

        {/* Main Heading */}
        <motion.h1
          variants={childVariants}
          className="font-display text-white leading-tight"
        >
          <span className="block text-5xl sm:text-6xl md:text-8xl font-bold tracking-tight">
            Emanuel
          </span>
          <span className="block text-2xl sm:text-3xl md:text-5xl text-emanuel-gold font-semibold mt-2">
            Gastronomía Urbana
          </span>
        </motion.h1>

        {/* Tagline */}
        <motion.p
          variants={childVariants}
          className="text-lg sm:text-xl text-white/80 font-light mt-6 max-w-2xl mx-auto"
        >
          Pastelería de barrio para el barrio
        </motion.p>

        {/* Eslogan */}
        <motion.p
          variants={childVariants}
          className="text-emanuel-gold italic text-base sm:text-lg mt-3 font-light"
        >
          &ldquo;Acercando la alta cocina al barrio&rdquo;
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={btnContainerVariants}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10"
        >
          <motion.div variants={btnChildVariants}>
            <Button
              size="lg"
              onClick={scrollToMenu}
              className="bg-emanuel-gold text-emanuel-black hover:bg-white font-semibold px-8 py-6 text-base rounded-lg transition-all duration-300 shadow-lg shadow-emanuel-gold/20 hover:shadow-emanuel-gold/40 h-auto"
            >
              Ver Menú
            </Button>
          </motion.div>
          <motion.div variants={btnChildVariants}>
            <Button
              size="lg"
              variant="outline"
              onClick={openWhatsApp}
              className="border border-white/60 text-white hover:bg-white hover:text-black font-semibold px-8 py-6 text-base rounded-lg transition-all duration-300 bg-transparent h-auto"
            >
              <MessageCircle className="size-5 mr-2" />
              Pedir por WhatsApp
            </Button>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll Down Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.button
          onClick={scrollToMenu}
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-2 text-white/50 hover:text-white/80 transition-colors cursor-pointer"
          aria-label="Scroll down"
        >
          <span className="text-xs tracking-widest uppercase">Explorar</span>
          <ChevronDown className="size-5" />
        </motion.button>
      </motion.div>
    </section>
  );
}
