'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Star } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'María G.',
    initials: 'MG',
    rating: 5,
    text: 'Las mejores tortas de Puente Alto. La Mil Hojas es increíble, recuerdo de mi abuela pero con un toque gourmet.',
  },
  {
    id: 2,
    name: 'Carlos R.',
    initials: 'CR',
    rating: 5,
    text: 'Descubrí este lugar por Uber Eats y ahora vengo todas las semanas. El sándwich Ave Palta y el café capuccino son lo mejor.',
  },
  {
    id: 3,
    name: 'Andrea M.',
    initials: 'AM',
    rating: 5,
    text: 'La pizza Margarita es auténticamente napolitana. No puedo creer encontrar esta calidad en Bajos de Mena. Un tesoro.',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5 mb-4">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`size-4 ${
            i < rating
              ? 'fill-emanuel-gold text-emanuel-gold'
              : 'fill-transparent text-gray-300'
          }`}
        />
      ))}
    </div>
  );
}

function TestimonialCard({
  testimonial,
}: {
  testimonial: (typeof testimonials)[number];
}) {
  return (
    <motion.div variants={cardVariants}>
      <div className="bg-white rounded-xl p-6 shadow-sm border border-transparent hover:border-emanuel-gold/20 transition-all duration-300 hover:shadow-md h-full flex flex-col">
        <StarRating rating={testimonial.rating} />
        <p className="text-emanuel-warm italic text-sm leading-relaxed flex-1 mb-6">
          &ldquo;{testimonial.text}&rdquo;
        </p>
        <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
          <div className="w-10 h-10 rounded-full bg-emanuel-gold/10 flex items-center justify-center">
            <span className="text-emanuel-gold text-xs font-bold">
              {testimonial.initials}
            </span>
          </div>
          <span className="font-semibold text-emanuel-black text-sm">
            {testimonial.name}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export default function TestimonialsSection() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
    rootMargin: '-50px',
  });

  return (
    <section className="py-24 bg-emanuel-cream">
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
            Testimonios
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-emanuel-black mt-3">
            Lo que dicen nuestros clientes
          </h2>
        </motion.div>

        {/* Testimonials Grid */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
