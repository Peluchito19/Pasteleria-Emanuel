'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const WHATSAPP_LINK =
  'https://wa.me/569XXXXXXXX?text=Hola%20Emanuel!%20Me%20gustar%C3%ADa%20hacer%20un%20pedido.';

// Logo oficial de WhatsApp como SVG inline
function WhatsAppLogo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Círculo exterior (el bubble) */}
      <path
        d="M16.003 0C7.165 0 0 7.168 0 16.003c0 2.825.737 5.577 2.138 7.996L.736 31.245a.5.5 0 00.613.613l7.246-1.402A15.904 15.904 0 0016.003 32C24.835 32 32 24.832 32 15.997S24.835 0 16.003 0zm0 29.196a13.14 13.14 0 01-6.834-1.902l-.466-.282-4.933.955.955-4.933-.282-.466A13.14 13.14 0 012.808 16c0-7.275 5.918-13.196 13.196-13.196S29.2 8.725 29.2 16s-5.922 13.196-13.196 13.196z"
        fill="currentColor"
      />
      {/* Teléfono dentro del bubble */}
      <path
        d="M22.398 17.834c-.385-.192-2.278-1.124-2.632-1.253-.354-.128-.612-.192-.87.192-.258.385-1.0 1.253-1.226 1.511-.225.258-.451.29-.836.096-.385-.192-1.625-.599-3.095-1.91-1.144-1.02-1.915-2.28-2.14-2.665-.226-.385-.024-.594.169-.786.173-.173.385-.451.577-.677.193-.225.258-.385.386-.642.129-.258.065-.483-.032-.677-.096-.192-.87-2.097-1.193-2.872-.314-.753-.633-.652-.87-.664-.225-.011-.483-.013-.74-.013a1.42 1.42 0 00-1.032.483c-.354.385-1.352 1.32-1.352 3.222s1.384 3.738 1.576 3.995c.193.258 2.727 4.162 6.607 5.835.923.398 1.643.636 2.204.814.927.295 1.77.254 2.437.154.743-.112 2.278-.931 2.6-1.831.322-.9.322-1.669.225-1.831-.096-.163-.354-.258-.74-.451z"
        fill="currentColor"
      />
    </svg>
  );
}

export default function WhatsAppButton() {
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-40">
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, x: 10, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 10, scale: 0.9 }}
            transition={{ duration: 0.2 }}
            className="absolute right-full mr-3 top-1/2 -translate-y-1/2 whitespace-nowrap bg-emanuel-black text-white text-sm px-3 py-2 rounded-lg shadow-lg"
          >
            Pedir por WhatsApp
            <div className="absolute top-1/2 -translate-y-1/2 -right-1 w-2 h-2 bg-emanuel-black rotate-45" />
          </motion.div>
        )}
      </AnimatePresence>

      <motion.a
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 2, duration: 0.4, type: 'spring', stiffness: 200 }}
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        className="flex items-center justify-center w-14 h-14 bg-[#25D366] rounded-full shadow-lg hover:scale-110 transition-transform duration-200 relative group"
        aria-label="Pedir por WhatsApp"
      >
        {/* Anillo de pulso verde */}
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-20" />

        {/* Logo oficial de WhatsApp */}
        <WhatsAppLogo className="size-8 text-white relative z-10" />
      </motion.a>
    </div>
  );
}
