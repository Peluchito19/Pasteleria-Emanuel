'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { isOpen } from '@/lib/emanuel-data';
import { MapPin, Clock, Navigation, Instagram, ExternalLink } from 'lucide-react';

const GOOGLE_MAPS_EMBED =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3332.5!2d-70.5800!3d-33.5850!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzPCsDM1JzA2LjAiUyA3MMKwMzQnNDguMCJX!5e0!3m2!1ses!2scl!4v1700000000000!5m2!1ses!2scl';

const GOOGLE_MAPS_DIRECTIONS =
  'https://www.google.com/maps/dir/?api=1&destination=Estación+Los+Muermos+3194,+Puente+Alto,+Chile';

const INSTAGRAM_URL = 'https://www.instagram.com/emanuel.culinaria/';

export default function LocationSection() {
  const [open, setOpen] = useState(() => isOpen());

  useEffect(() => {
    const interval = setInterval(() => setOpen(isOpen()), 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="ubicacion" className="py-24 bg-emanuel-cream">
      <div className="max-w-6xl mx-auto px-4">
        {/* Section Label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <span className="text-emanuel-gold text-xs font-semibold uppercase tracking-widest">
            Nuestra Ubicación
          </span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="rounded-2xl overflow-hidden shadow-lg border border-emanuel-gold/10 h-[400px] lg:h-full min-h-[400px]"
          >
            <iframe
              src={GOOGLE_MAPS_EMBED}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación Emanuel Gastronomía Urbana"
              className="w-full h-full"
            />
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col justify-center"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-emanuel-black mb-6">
              Visítanos en{' '}
              <span className="text-emanuel-gold">Bajos de Mena</span>
            </h2>

            {/* Address */}
            <div className="flex items-start gap-3 mb-6">
              <div className="mt-1 p-2 bg-white rounded-lg shadow-sm">
                <MapPin className="size-5 text-emanuel-gold" />
              </div>
              <div>
                <p className="font-semibold text-emanuel-black text-sm">Dirección</p>
                <p className="text-emanuel-warm text-sm leading-relaxed">
                  Estación Los Muermos #3194, Bajos de Mena,
                  <br />
                  Puente Alto, Santiago
                </p>
              </div>
            </div>

            {/* Hours */}
            <div className="flex items-start gap-3 mb-6">
              <div className="mt-1 p-2 bg-white rounded-lg shadow-sm">
                <Clock className="size-5 text-emanuel-gold" />
              </div>
              <div>
                <p className="font-semibold text-emanuel-black text-sm mb-1">Horarios</p>
                <p className="text-emanuel-warm text-sm">Lunes a Sábado: 10:00 - 21:00</p>
                <p className="text-emanuel-warm text-sm">Domingo: Cerrado</p>
                {/* Open/Closed Status */}
                <div className="flex items-center gap-2 mt-2">
                  <span
                    className={`inline-block size-2.5 rounded-full ${
                      open ? 'bg-green-500 animate-pulse' : 'bg-red-400'
                    }`}
                  />
                  <span
                    className={`text-xs font-semibold ${
                      open ? 'text-green-600' : 'text-red-500'
                    }`}
                  >
                    {open ? 'Abierto ahora' : 'Cerrado'}
                  </span>
                </div>
              </div>
            </div>

            {/* Instagram */}
            <div className="flex items-start gap-3 mb-8">
              <div className="mt-1 p-2 bg-white rounded-lg shadow-sm">
                <Instagram className="size-5 text-emanuel-gold" />
              </div>
              <div>
                <p className="font-semibold text-emanuel-black text-sm">Instagram</p>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emanuel-warm text-sm hover:text-emanuel-gold transition-colors inline-flex items-center gap-1 group"
                >
                  @emanuel.culinaria
                  <ExternalLink className="size-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </div>
            </div>

            {/* CTA Button */}
            <div className="flex flex-wrap gap-3">
              <Button
                asChild
                className="bg-emanuel-gold hover:bg-emanuel-gold/80 text-emanuel-black font-semibold gap-2"
              >
                <a href={GOOGLE_MAPS_DIRECTIONS} target="_blank" rel="noopener noreferrer">
                  <Navigation className="size-4" />
                  Cómo Llegar
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="border-emanuel-black/20 hover:bg-emanuel-black/5 gap-2"
              >
                <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
                  <Instagram className="size-4" />
                  Instagram
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
