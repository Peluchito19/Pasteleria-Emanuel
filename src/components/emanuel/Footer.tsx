'use client';

import { Instagram, Facebook, MapPin, Clock, Phone, Heart } from 'lucide-react';

const INSTAGRAM_URL = 'https://www.instagram.com/emanuel.culinaria/';

const navLinks = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Menú', href: '#menu' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Ubicación', href: '#ubicacion' },
  { label: 'Contacto', href: '#contacto' },
];

export default function Footer() {
  return (
    <footer id="contacto" className="bg-emanuel-black text-white">
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
          {/* Column 1: Brand */}
          <div className="sm:col-span-2 md:col-span-1">
            <h3 className="font-display text-2xl font-bold text-emanuel-gold mb-1">
              EMANUEL
            </h3>
            <p className="text-emanuel-warm text-sm mb-3">Gastronomía Urbana</p>
            <p className="text-emanuel-warm/70 text-xs leading-relaxed mb-4">
              Tradición y sabor en cada bocado. Panadería artesanal, pastelería criolla
              y cocina gourmet en el corazón de Bajos de Mena.
            </p>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-emanuel-gold hover:text-white transition-colors text-sm"
            >
              <Instagram className="size-4" />
              @emanuel.culinaria
            </a>
          </div>

          {/* Column 2: Navigation */}
          <div>
            <h4 className="font-semibold text-white text-sm uppercase tracking-wider mb-4">
              Navegación
            </h4>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-emanuel-warm/70 hover:text-emanuel-gold transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Hours & Orders */}
          <div>
            <h4 className="font-semibold text-white text-sm uppercase tracking-wider mb-4">
              Horarios
            </h4>
            <div className="flex items-start gap-2 mb-3">
              <Clock className="size-4 text-emanuel-gold mt-0.5 shrink-0" />
              <div>
                <p className="text-emanuel-warm text-sm">Lun-Sáb 10:00-21:00</p>
                <p className="text-emanuel-warm/60 text-xs">Domingo Cerrado</p>
              </div>
            </div>

            <h4 className="font-semibold text-white text-sm uppercase tracking-wider mb-3 mt-6">
              Pedidos
            </h4>
            <ul className="space-y-2">
              <li className="text-emanuel-warm/70 text-sm">Uber Eats</li>
              <li className="text-emanuel-warm/70 text-sm">WhatsApp</li>
              <li className="text-emanuel-warm/70 text-sm">Retiro en local</li>
            </ul>
          </div>

          {/* Column 4: Social */}
          <div>
            <h4 className="font-semibold text-white text-sm uppercase tracking-wider mb-4">
              Síguenos
            </h4>
            <div className="flex flex-col gap-3">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-emanuel-warm/70 hover:text-emanuel-gold transition-colors text-sm group"
              >
                <span className="p-2 bg-white/5 rounded-lg group-hover:bg-emanuel-gold/10 transition-colors">
                  <Instagram className="size-4" />
                </span>
                Instagram
              </a>
              <div className="inline-flex items-center gap-2.5 text-emanuel-warm/40 text-sm">
                <span className="p-2 bg-white/5 rounded-lg">
                  <Facebook className="size-4" />
                </span>
                Facebook (Próximamente)
              </div>
            </div>

            {/* Contact */}
            <div className="mt-6">
              <h4 className="font-semibold text-white text-sm uppercase tracking-wider mb-3">
                Contacto
              </h4>
              <div className="flex items-start gap-2 mb-2">
                <MapPin className="size-4 text-emanuel-gold mt-0.5 shrink-0" />
                <p className="text-emanuel-warm/70 text-xs leading-relaxed">
                  Estación Los Muermos #3194,
                  <br />
                  Puente Alto, Santiago
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-2 text-center">
            <p className="text-emanuel-warm/50 text-xs">
              © 2024 Emanuel Gastronomía Urbana. Todos los derechos reservados.
            </p>
            <span className="hidden sm:inline text-emanuel-warm/20">|</span>
            <p className="text-emanuel-warm/50 text-xs inline-flex items-center gap-1">
              Hecho con <Heart className="size-3 text-red-400 fill-red-400" /> en
              Puente Alto
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
