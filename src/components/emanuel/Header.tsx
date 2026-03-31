'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Menu, ExternalLink, X } from 'lucide-react';
import { isOpen } from '@/lib/emanuel-data';
import { useCartStore } from '@/store/cart-store';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetClose,
} from '@/components/ui/sheet';

const navLinks = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Menú', href: '#menu' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Ubicación', href: '#ubicacion' },
  { label: 'Contacto', href: '#contacto' },
] as const;

export default function Header() {
  const [openStatus, setOpenStatus] = useState(() => isOpen());
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const totalItems = useCartStore((s) => s.totalItems);
  const toggleCart = useCartStore((s) => s.toggleCart);

  useEffect(() => {
    // Refresh open status every minute
    const interval = setInterval(() => {
      setOpenStatus(isOpen());
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = useCallback((href: string) => {
    setMobileMenuOpen(false);
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-emanuel-black/95 backdrop-blur-md shadow-lg'
          : 'bg-emanuel-black'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <motion.button
            onClick={() => scrollToSection('#inicio')}
            className="flex items-center gap-2 group cursor-pointer"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="flex flex-col">
              <span className="font-display text-xl md:text-2xl font-bold text-white tracking-wide group-hover:text-emanuel-gold transition-colors">
                EMANUEL
              </span>
              <span className="text-[10px] md:text-xs text-white/60 tracking-widest uppercase hidden sm:block">
                Gastronomía Urbana
              </span>
            </div>
          </motion.button>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollToSection(link.href)}
                className="gold-underline text-sm text-white/80 hover:text-white transition-colors cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Right Section */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Open/Closed Status Badge */}
            <Badge
              variant="secondary"
              className={`hidden sm:inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full ${
                openStatus
                  ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                  : 'bg-red-500/10 text-red-400 border border-red-500/20'
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  openStatus ? 'bg-emerald-400' : 'bg-red-400'
                } ${openStatus ? 'animate-pulse' : ''}`}
              />
              {openStatus ? 'Abierto' : 'Cerrado'}
            </Badge>

            {/* Uber Eats Button */}
            <Button
              variant="ghost"
              size="sm"
              className="hidden md:inline-flex text-white/70 hover:text-white hover:bg-white/10 gap-1.5"
              asChild
            >
              <a
                href="https://www.ubereats.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="text-xs font-medium">Uber Eats</span>
                <ExternalLink className="size-3" />
              </a>
            </Button>

            {/* Cart Button */}
            <Button
              variant="ghost"
              size="icon"
              className="relative text-white hover:text-emanuel-gold hover:bg-white/10"
              onClick={toggleCart}
            >
              <ShoppingCart className="size-5" />
              {totalItems() > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 bg-emanuel-gold text-emanuel-black text-[10px] font-bold rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1"
                >
                  {totalItems()}
                </motion.span>
              )}
            </Button>

            {/* Mobile Hamburger Menu */}
            <div className="lg:hidden">
              <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
                <SheetTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-white hover:text-emanuel-gold hover:bg-white/10"
                  >
                    <Menu className="size-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent
                  side="right"
                  className="bg-emanuel-black border-white/10 w-full sm:max-w-sm"
                >
                  <SheetHeader className="pt-2">
                    <SheetTitle className="text-white font-display text-2xl">
                      EMANUEL
                    </SheetTitle>
                    <p className="text-white/50 text-xs tracking-widest uppercase">
                      Gastronomía Urbana
                    </p>
                  </SheetHeader>

                  <nav className="flex flex-col gap-1 mt-8 px-4">
                    {navLinks.map((link, index) => (
                      <motion.button
                        key={link.href}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.08 }}
                        onClick={() => scrollToSection(link.href)}
                        className="text-left text-white/80 hover:text-emanuel-gold hover:bg-white/5 px-4 py-3 rounded-lg transition-colors text-base font-medium cursor-pointer"
                      >
                        {link.label}
                      </motion.button>
                    ))}
                  </nav>

                  <div className="mt-auto px-4 pb-6 flex flex-col gap-3">
                    {/* Mobile Status */}
                    <div className="flex items-center gap-2 px-4 py-2">
                      <span
                        className={`w-2.5 h-2.5 rounded-full ${
                          openStatus ? 'bg-emerald-400 animate-pulse' : 'bg-red-400'
                        }`}
                      />
                      <span
                        className={`text-sm font-medium ${
                          openStatus ? 'text-emerald-400' : 'text-red-400'
                        }`}
                      >
                        {openStatus ? 'Abierto ahora' : 'Cerrado'}
                      </span>
                    </div>

                    {/* Mobile Uber Eats */}
                    <Button
                      variant="outline"
                      className="w-full justify-center gap-2 border-white/20 text-white hover:bg-white/10 hover:text-white"
                      asChild
                    >
                      <a
                        href="https://www.ubereats.com"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Pedir por Uber Eats
                        <ExternalLink className="size-4" />
                      </a>
                    </Button>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </div>
    </motion.header>
  );
}
