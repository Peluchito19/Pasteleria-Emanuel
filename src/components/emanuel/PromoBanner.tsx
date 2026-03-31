'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  products,
  arePromosActive,
  getPromoMinutesLeft,
  formatPrice,
} from '@/lib/emanuel-data';
import { useCartStore } from '@/store/cart-store';
import { Clock, Flame, ShoppingCart } from 'lucide-react';
import Image from 'next/image';

function formatCountdown(minutesLeft: number): string {
  const hours = Math.floor(minutesLeft / 60);
  const minutes = minutesLeft % 60;
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')} restantes`;
}

export default function PromoBanner() {
  const [isActive, setIsActive] = useState(() => arePromosActive());
  const [minutesLeft, setMinutesLeft] = useState(() => getPromoMinutesLeft());

  useEffect(() => {
    const interval = setInterval(() => {
      setIsActive(arePromosActive());
      setMinutesLeft(getPromoMinutesLeft());
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  const addItem = useCartStore((s) => s.addItem);
  const setCartOpen = useCartStore((s) => s.setCartOpen);
  const promoProducts = products.filter((p) => p.category === 'promociones');

  const handleAdd = (product: (typeof promoProducts)[number]) => {
    addItem({ id: product.id, name: product.name, price: product.price, emoji: product.emoji });
    setCartOpen(true);
  };

  if (!isActive) {
    return (
      <section id="promociones" className="py-12 bg-emanuel-black relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-emanuel-gold/5 via-transparent to-emanuel-gold/5" />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative max-w-6xl mx-auto px-4 text-center"
        >
          <div className="inline-flex items-center gap-2 bg-white/5 border border-emanuel-gold/20 rounded-full px-6 py-3">
            <Clock className="size-4 text-emanuel-gold" />
            <p className="text-emanuel-warm text-sm">
              Promociones disponibles <span className="text-emanuel-gold font-semibold">Lun-Vie 08:00-13:00</span>
            </p>
          </div>
        </motion.div>
      </section>
    );
  }

  return (
    <section
      id="promociones"
      className="py-16 bg-emanuel-black relative overflow-hidden"
    >
      {/* Subtle gold gradient background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-emanuel-gold/10 via-transparent to-emanuel-gold/5" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-emanuel-gold/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-emanuel-gold/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-emanuel-gold/10 border border-emanuel-gold/30 rounded-full px-4 py-1.5 mb-6">
            <Flame className="size-4 text-emanuel-gold" />
            <span className="text-emanuel-gold text-xs font-semibold uppercase tracking-wider">
              Solo Lun-Vie 08:00-13:00
            </span>
          </div>

          <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
            🔥 PROMOCIONES DEL DÍA
          </h2>

          {/* Countdown Timer */}
          <div className="flex items-center justify-center gap-3 mb-2">
            <Clock className="size-5 text-emanuel-gold" />
            <span className="text-emanuel-gold text-4xl md:text-5xl font-bold font-mono animate-pulse-gold rounded-lg px-4 py-2 bg-emanuel-gold/10 border border-emanuel-gold/20">
              {formatCountdown(minutesLeft)}
            </span>
          </div>
          <p className="text-emanuel-warm text-sm">¡Aprovecha antes que se acabe!</p>
        </motion.div>

        {/* Promo Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {promoProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-5 hover:bg-white/10 hover:border-emanuel-gold/30 transition-all duration-300 group"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-white/10">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="48px"
                    className="object-cover"
                  />
                </div>
                {product.bestseller && (
                  <Badge className="bg-emanuel-gold/20 text-emanuel-gold border-emanuel-gold/30 text-[10px]">
                    ⭐ Popular
                  </Badge>
                )}
              </div>
              <h3 className="text-white font-semibold text-base mb-1 group-hover:text-emanuel-gold transition-colors">
                {product.name}
              </h3>
              {product.description && (
                <p className="text-emanuel-warm text-xs mb-3 line-clamp-2">
                  {product.description}
                </p>
              )}
              <div className="flex items-center justify-between mt-auto">
                <span className="text-emanuel-gold text-xl font-bold">
                  {formatPrice(product.price)}
                </span>
                <Button
                  size="sm"
                  onClick={() => handleAdd(product)}
                  className="bg-emanuel-gold hover:bg-emanuel-gold/80 text-emanuel-black font-semibold text-xs gap-1.5"
                >
                  <ShoppingCart className="size-3.5" />
                  Agregar
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
