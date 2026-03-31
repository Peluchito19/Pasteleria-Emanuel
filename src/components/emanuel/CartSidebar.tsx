"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingBag,
  Minus,
  Plus,
  Trash2,
  MessageCircle,
} from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { useCartStore } from "@/store/cart-store";
import { formatPrice, generateWhatsAppMessage } from "@/lib/emanuel-data";

export default function CartSidebar() {
  const items = useCartStore((s) => s.items);
  const isOpen = useCartStore((s) => s.isOpen);
  const setCartOpen = useCartStore((s) => s.setCartOpen);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const clearCart = useCartStore((s) => s.clearCart);
  const totalPrice = useCartStore((s) => s.totalPrice);
  const totalItems = useCartStore((s) => s.totalItems);

  const handleWhatsApp = () => {
    const url = generateWhatsAppMessage(items);
    window.open(url, "_blank");
  };

  const handleViewMenu = () => {
    setCartOpen(false);
    const menuSection = document.getElementById("menu");
    if (menuSection) {
      menuSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <Sheet open={isOpen} onOpenChange={setCartOpen}>
      <SheetContent
        side="right"
        className="flex w-full flex-col sm:max-w-md p-0"
      >
        {/* Header */}
        <SheetHeader className="border-b border-border px-6 py-4">
          <SheetTitle className="font-display text-xl">
            Tu Pedido
          </SheetTitle>
          <SheetDescription className="sr-only">
            Tu carrito de compras
          </SheetDescription>
        </SheetHeader>

        {items.length === 0 ? (
          /* Empty state */
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-emanuel-cream">
              <ShoppingBag className="size-10 text-muted-foreground" />
            </div>
            <h3 className="font-display text-lg font-semibold text-foreground">
              Tu carrito está vacío
            </h3>
            <p className="max-w-[260px] text-sm text-muted-foreground">
              Explora nuestro menú y agrega tus productos favoritos
            </p>
            <Button
              onClick={handleViewMenu}
              className="mt-2 bg-emanuel-black text-white hover:bg-emanuel-gold hover:text-emanuel-black rounded-full px-6"
            >
              Ver Menú
            </Button>
          </div>
        ) : (
          <>
            {/* Items list */}
            <ScrollArea className="flex-1 px-6">
              <div className="py-4">
                <AnimatePresence initial={false}>
                  {items.map((item, index) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20, height: 0, marginBottom: 0 }}
                      transition={{
                        duration: 0.25,
                        delay: index * 0.03,
                        layout: { duration: 0.2 },
                      }}
                      className="mb-3"
                    >
                      <div className="flex items-center gap-3 rounded-lg border border-border/50 bg-emanuel-cream/30 p-3">
                        {/* Emoji */}
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emanuel-cream text-xl">
                          {item.emoji}
                        </span>

                        {/* Info */}
                        <div className="flex min-w-0 flex-1 flex-col">
                          <span className="text-sm font-semibold leading-tight truncate">
                            {item.name}
                          </span>
                          <span className="mt-0.5 text-xs text-emanuel-gold font-medium">
                            {formatPrice(item.price * item.quantity)}
                          </span>
                        </div>

                        {/* Quantity controls */}
                        <div className="flex shrink-0 items-center gap-1">
                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.quantity - 1)
                            }
                            className="flex h-7 w-7 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-emanuel-gold hover:text-emanuel-gold"
                            aria-label="Disminuir cantidad"
                          >
                            <Minus className="size-3" />
                          </button>

                          <span className="w-6 text-center text-sm font-semibold">
                            {item.quantity}
                          </span>

                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.quantity + 1)
                            }
                            className="flex h-7 w-7 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-emanuel-gold hover:text-emanuel-gold"
                            aria-label="Aumentar cantidad"
                          >
                            <Plus className="size-3" />
                          </button>
                        </div>

                        {/* Remove */}
                        <button
                          onClick={() => removeItem(item.id)}
                          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-red-50 hover:text-red-500"
                          aria-label={`Eliminar ${item.name}`}
                        >
                          <Trash2 className="size-3.5" />
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </ScrollArea>

            {/* Order summary & actions */}
            <div className="border-t border-border px-6 py-4">
              <Separator className="mb-4 hidden" />

              <div className="mb-4 flex items-center justify-between">
                <span className="text-sm text-muted-foreground">
                  {totalItems()} {totalItems() === 1 ? "producto" : "productos"}
                </span>
                <span className="font-display text-2xl font-bold text-emanuel-gold">
                  {formatPrice(totalPrice())}
                </span>
              </div>

              <div className="flex flex-col gap-2">
                <Button
                  onClick={handleWhatsApp}
                  className="w-full bg-green-600 text-white hover:bg-green-700 rounded-full"
                >
                  <MessageCircle className="size-4" />
                  Enviar por WhatsApp
                </Button>

                <Button
                  variant="outline"
                  className="w-full rounded-full"
                  asChild
                >
                  <a
                    href="#"
                    onClick={(e) => e.preventDefault()}
                  >
                    Pedir por Uber Eats
                  </a>
                </Button>
              </div>

              <button
                onClick={clearCart}
                className="mt-3 w-full text-center text-xs text-muted-foreground transition-colors hover:text-foreground"
              >
                Vaciar carrito
              </button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
