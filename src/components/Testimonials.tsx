import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { testimonials } from '../data';

export default function Testimonials() {
  return (
    <section className="section-pad bg-ink-800 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-72 h-72 rounded-full bg-gold-500/5 blur-3xl" />
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto">
          <span className="heading-eyebrow justify-center">Testimonials</span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-beige-50 mt-3">
            Loved by Our <span className="gold-text italic">Clients</span>
          </h2>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.figure
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
              className="glass rounded-2xl p-6 sm:p-7 relative hover:border-gold-500/40 transition-all duration-500 hover:-translate-y-1"
            >
              <Quote className="w-8 h-8 text-gold-500/40 mb-3" />
              <blockquote className="text-beige-100/85 text-sm leading-relaxed">"{t.text}"</blockquote>
              <div className="mt-5 flex items-center justify-between">
                <figcaption>
                  <p className="text-beige-50 font-medium">{t.name}</p>
                  <div className="flex mt-1">
                    {Array.from({ length: t.rating }).map((_, s) => (
                      <Star key={s} className="w-3.5 h-3.5 fill-gold-400 text-gold-400" />
                    ))}
                  </div>
                </figcaption>
                <div className="w-11 h-11 rounded-full bg-gradient-to-br from-gold-300 to-gold-600 flex items-center justify-center text-ink-900 font-serif text-lg">
                  {t.name.charAt(0)}
                </div>
              </div>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
