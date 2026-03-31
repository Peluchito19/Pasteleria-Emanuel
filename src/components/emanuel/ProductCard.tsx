"use client";

import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Product, formatPrice } from "@/lib/emanuel-data";
import { useCartStore } from "@/store/cart-store";
import Image from "next/image";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((s) => s.addItem);

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      emoji: product.emoji,
    });
  };

  return (
    <motion.div
      whileHover={{ scale: 1.02, boxShadow: "0 10px 30px rgba(201,169,97,0.15)" }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="group relative flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-emanuel-gold"
    >
      {/* Imagen del producto */}
      <div className="relative h-36 overflow-hidden sm:h-44 bg-emanuel-cream">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />

        {/* Gradiente inferior para suavizar transición */}
        <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-white/80 to-transparent" />

        {/* Badge de bestseller */}
        {product.bestseller && (
          <Badge className="absolute top-2 right-2 rounded-full bg-emanuel-gold px-2 py-0.5 text-[10px] font-semibold text-emanuel-black border-0 shadow-sm">
            ★ Más vendido
          </Badge>
        )}
      </div>

      {/* Información del producto */}
      <div className="relative flex flex-1 flex-col p-3 sm:p-4">
        <h3 className="text-sm font-semibold leading-tight text-foreground line-clamp-1">
          {product.name}
        </h3>

        {product.description && (
          <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
            {product.description}
          </p>
        )}

        <div className="mt-auto flex items-end justify-between pt-3">
          <span className="font-display text-lg font-bold text-emanuel-gold">
            {formatPrice(product.price)}
          </span>

          <button
            onClick={handleAdd}
            aria-label={`Agregar ${product.name} al carrito`}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-emanuel-black text-white transition-all duration-200 hover:bg-emanuel-gold hover:text-emanuel-black hover:shadow-lg active:scale-90"
          >
            <Plus className="size-4" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
