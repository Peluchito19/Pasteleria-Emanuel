'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Star, Leaf, MapPin, Heart } from 'lucide-react';

const values = [
  {
    icon: Star,
    title: 'Calidad Premium',
    description: 'Ingredientes frescos y seleccionados en cada preparación.',
  },
  {
    icon: Leaf,
    title: 'Sostenibilidad',
    description: 'Compromiso con lo local y el medio ambiente.',
  },
  {
    icon: MapPin,
    title: 'Identidad Urbana',
    description: 'Raíces profundas en la cultura de barrio.',
  },
];

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut', delay: i * 0.12 },
  }),
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.8, ease: 'easeOut' },
  },
};

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section
      id="nosotros"
      ref={sectionRef}
      className="py-24 bg-emanuel-cream relative overflow-hidden"
    >
      {/* Decorative gold line at top */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-0.5 bg-emanuel-gold" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column */}
          <div className="flex flex-col gap-8">
            {/* Section Label */}
            <motion.span
              custom={0}
              variants={fadeInUp}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
              className="text-emanuel-gold uppercase tracking-[0.2em] text-sm font-medium"
            >
              Nuestra Historia
            </motion.span>

            {/* Heading */}
            <motion.h2
              custom={1}
              variants={fadeInUp}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
              className="font-display text-3xl sm:text-4xl text-emanuel-black leading-tight"
            >
              De Barrio para el Barrio
            </motion.h2>

            {/* Main Paragraph */}
            <motion.p
              custom={2}
              variants={fadeInUp}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
              className="text-emanuel-warm leading-relaxed text-base"
            >
              Emanuel Gastronomía Urbana nació como un emprendimiento familiar en
              los Bajos de Mena, Puente Alto. Lo que comenzó como un sueño de
              llevar sabores únicos a nuestra comunidad, hoy se ha convertido en
              un referente de pastelería criolla y gastronomía urbana en Santiago.
            </motion.p>

            {/* Philosophy */}
            <motion.p
              custom={3}
              variants={fadeInUp}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
              className="text-emanuel-warm/80 leading-relaxed text-sm italic border-l-2 border-emanuel-gold/40 pl-4"
            >
              Nuestra filosofía es romper prejuicios: creemos que la alta cocina
              no debe ser un lujo inalcanzable. Por eso trabajamos cada día para
              llevar productos de calidad excepcional a precios accesibles, porque
              el buen comer es un derecho de todos.
            </motion.p>

            {/* Value Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-2">
              {values.map((value, index) => {
                const Icon = value.icon;
                return (
                  <motion.div
                    key={value.title}
                    custom={4 + index}
                    variants={fadeInUp}
                    initial="hidden"
                    animate={isInView ? 'visible' : 'hidden'}
                    className="bg-white rounded-xl p-4 shadow-sm border border-emanuel-gold/10 text-center group hover:shadow-md hover:border-emanuel-gold/30 transition-all duration-300"
                  >
                    <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-emanuel-gold/10 text-emanuel-gold mb-3 group-hover:bg-emanuel-gold/20 transition-colors">
                      <Icon className="size-5" />
                    </div>
                    <h3 className="text-emanuel-black font-semibold text-sm mb-1">
                      {value.title}
                    </h3>
                    <p className="text-emanuel-warm text-xs leading-relaxed">
                      {value.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>

            {/* Stats Row */}
            <motion.div
              custom={8}
              variants={fadeInUp}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
              className="flex flex-wrap items-center gap-6 sm:gap-10 mt-4 pt-6 border-t border-emanuel-warm/20"
            >
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-emanuel-gold/10">
                  <Heart className="size-5 text-emanuel-gold" />
                </div>
                <div>
                  <span className="block text-emanuel-black font-bold text-lg font-display">
                    Desde 2020
                  </span>
                  <span className="text-emanuel-warm text-xs">
                    Sirviendo al barrio
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-emanuel-gold/10">
                  <Star className="size-5 text-emanuel-gold" />
                </div>
                <div>
                  <span className="block text-emanuel-black font-bold text-lg font-display">
                    +1000
                  </span>
                  <span className="text-emanuel-warm text-xs">
                    Clientes Felices
                  </span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column - Image */}
          <motion.div
            variants={scaleIn}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-2 border-emanuel-gold/20">
              {/* Image */}
              <div
                className="aspect-[4/5] bg-cover bg-center bg-no-repeat"
                style={{
                  backgroundImage: "url('/images/bakery-scene.webp')",
                }}
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-emanuel-black/40 via-transparent to-transparent" />

              {/* Bottom Label on Image */}
              <div className="absolute bottom-6 left-6 right-6">
                <div className="bg-white/90 backdrop-blur-sm rounded-xl px-4 py-3 shadow-lg">
                  <p className="text-emanuel-black font-display font-bold text-sm">
                    Hecho con amor
                  </p>
                  <p className="text-emanuel-warm text-xs mt-0.5">
                    En cada preparación, nuestra pasión
                  </p>
                </div>
              </div>
            </div>

            {/* Decorative element behind */}
            <div className="absolute -bottom-4 -right-4 w-full h-full rounded-2xl border-2 border-emanuel-gold/15 -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
