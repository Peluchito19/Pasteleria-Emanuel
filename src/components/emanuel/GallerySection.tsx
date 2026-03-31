'use client';

import { motion } from 'framer-motion';

const galleryItems = [
  {
    id: 1,
    emoji: '🍰',
    title: 'Pastelería Artesanal',
    description: 'Nuestras tortas tradicionales elaboradas con recetas de autor',
    gradient: 'from-pink-200 via-rose-100 to-amber-50',
    tall: true,
  },
  {
    id: 2,
    emoji: '🥖',
    title: 'Pan de Masa Madre',
    description: 'Fermentación natural de 24 horas para el pan perfecto',
    gradient: 'from-amber-200 via-yellow-100 to-orange-50',
    tall: false,
  },
  {
    id: 3,
    emoji: '🍕',
    title: 'Pizza Napolitana',
    description: 'Masa artesanal horneada a leña con ingredientes frescos',
    gradient: 'from-red-200 via-orange-100 to-amber-50',
    tall: true,
  },
  {
    id: 4,
    emoji: '☕',
    title: 'Café de Especialidad',
    description: 'Latte art y sabores únicos en cada taza',
    gradient: 'from-amber-300 via-amber-100 to-yellow-50',
    tall: false,
  },
  {
    id: 5,
    emoji: '🥪',
    title: 'Sándwiches Gourmet',
    description: 'Ingredientes premium en cada bocado de nuestros sándwiches',
    gradient: 'from-green-200 via-emerald-100 to-lime-50',
    tall: true,
  },
  {
    id: 6,
    emoji: '🎂',
    title: 'Tortas Personalizadas',
    description: 'Creaciones únicas para cada ocasión especial',
    gradient: 'from-yellow-200 via-amber-100 to-amber-50',
    tall: false,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function GallerySection() {
  return (
    <section id="galeria" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-emanuel-gold text-xs font-semibold uppercase tracking-widest">
            Galería
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-emanuel-black mt-3">
            Momentos de Emanuel
          </h2>
        </motion.div>

        {/* Masonry Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="columns-2 md:columns-3 gap-4 space-y-4"
        >
          {galleryItems.map((item) => (
            <motion.div
              key={item.id}
              variants={itemVariants}
              className="break-inside-avoid group cursor-pointer"
            >
              <div
                className={`relative rounded-xl overflow-hidden ${
                  item.tall ? 'aspect-[3/4]' : 'aspect-square'
                } bg-gradient-to-br ${item.gradient} transition-all duration-500 group-hover:shadow-xl`}
              >
                {/* Emoji & content */}
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                  <span className="text-6xl md:text-7xl mb-4 drop-shadow-sm transition-transform duration-500 group-hover:scale-110">
                    {item.emoji}
                  </span>
                </div>

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-emanuel-black/0 group-hover:bg-emanuel-black/60 transition-all duration-500 flex items-end">
                  <div className="p-5 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                    <h3 className="text-white font-display font-bold text-lg mb-1">
                      {item.title}
                    </h3>
                    <p className="text-white/80 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
