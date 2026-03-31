"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  products,
  categories,
  ProductCategory,
} from "@/lib/emanuel-data";
import ProductCard from "./ProductCard";

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<
    ProductCategory | "todos"
  >("todos");
  const [searchQuery, setSearchQuery] = useState("");

  // Count products per category
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { todos: products.length };
    for (const cat of categories) {
      counts[cat.id] = products.filter((p) => p.category === cat.id).length;
    }
    return counts;
  }, []);

  // Filter products
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        activeCategory === "todos" || product.category === activeCategory;
      const matchesSearch =
        searchQuery.trim() === "" ||
        product.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <section id="menu" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mb-12 text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-emanuel-gold">
            Nuestro Menú
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-foreground sm:text-4xl">
            Descubre Nuestros Sabores
          </h2>
        </div>

        {/* Search input */}
        <div className="mx-auto mb-8 max-w-md">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Buscar productos..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="border-border pl-10 bg-emanuel-cream/50 focus-visible:border-emanuel-gold focus-visible:ring-emanuel-gold/30"
            />
          </div>
        </div>

        {/* Category tabs - horizontally scrollable on mobile */}
        <div className="-mx-4 mb-10 overflow-x-auto px-4 scrollbar-none">
          <div className="inline-flex min-w-full gap-2 sm:min-w-0 sm:flex-wrap sm:justify-center">
            {/* "Todos" tab */}
            <button
              onClick={() => setActiveCategory("todos")}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
                activeCategory === "todos"
                  ? "bg-emanuel-black text-white shadow-sm"
                  : "bg-emanuel-cream text-foreground hover:bg-emanuel-cream/80"
              }`}
            >
              Todos
              <Badge
                variant="secondary"
                className="ml-0.5 h-5 min-w-5 rounded-full px-1.5 text-[10px]"
              >
                {categoryCounts.todos}
              </Badge>
            </button>

            {/* Category tabs */}
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
                  activeCategory === cat.id
                    ? "bg-emanuel-black text-white shadow-sm"
                    : "bg-emanuel-cream text-foreground hover:bg-emanuel-cream/80"
                }`}
              >
                <span className="text-base">{cat.emoji}</span>
                <span className="hidden sm:inline">{cat.name}</span>
                <Badge
                  variant="secondary"
                  className="ml-0.5 h-5 min-w-5 rounded-full px-1.5 text-[10px]"
                >
                  {categoryCounts[cat.id] ?? 0}
                </Badge>
              </button>
            ))}
          </div>
        </div>

        {/* Product grid */}
        {filteredProducts.length > 0 ? (
          <motion.div
            layout
            className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-6 lg:grid-cols-4"
          >
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.25, type: "spring", stiffness: 300, damping: 25 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <span className="mb-4 text-5xl">🔍</span>
            <h3 className="font-display text-xl font-semibold text-foreground">
              No encontramos resultados
            </h3>
            <p className="mt-2 max-w-sm text-sm text-muted-foreground">
              Intenta con otra búsqueda o explora una categoría diferente
            </p>
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="mt-4 text-sm font-medium text-emanuel-gold hover:underline"
              >
                Limpiar búsqueda
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
