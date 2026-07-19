import { motion } from 'framer-motion';
import { Calendar, ArrowRight, Star } from 'lucide-react';
import { whatsappLink } from '../data';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-[100svh] flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg"
          alt="Luxury salon interior"
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink-900/80 via-ink-900/60 to-ink-900" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-900/80 via-transparent to-ink-900/40" />
      </div>

      {/* Floating gold orbs */}
      <div className="absolute top-1/4 left-10 w-40 h-40 rounded-full bg-gold-500/20 blur-3xl animate-float" />
      <div className="absolute bottom-1/4 right-10 w-56 h-56 rounded-full bg-gold-400/10 blur-3xl animate-float" style={{ animationDelay: '2s' }} />

      <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 text-center pt-24 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="heading-eyebrow justify-center mb-5"
        >
          <span className="h-px w-8 bg-gold-400/60" />
          Dehradun's Premier Unisex Salon
          <span className="h-px w-8 bg-gold-400/60" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-serif text-4xl sm:text-6xl md:text-7xl leading-[1.05] font-medium text-beige-50"
        >
          Luxury Hair, Beauty & <br className="hidden sm:block" />
          <span className="gold-text italic">Bridal Studio</span> in Dehradun
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="mt-6 max-w-2xl mx-auto text-base sm:text-lg text-beige-100/85 leading-relaxed"
        >
          Experience premium hair styling, skincare, makeup, bridal beauty, and grooming services by expert professionals.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href={whatsappLink('Hi Hair Glamour! I would like to book an appointment.')}
            target="_blank"
            rel="noreferrer"
            className="btn-gold w-full sm:w-auto"
          >
            <Calendar className="w-5 h-5" /> Book Appointment
          </a>
          <a href="#services" className="btn-ghost w-full sm:w-auto">
            View Services <ArrowRight className="w-4 h-4" />
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-10 flex items-center justify-center gap-2 text-beige-100/80 text-sm"
        >
          <div className="flex">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-gold-400 text-gold-400" />
            ))}
          </div>
          <span>5.0 · 783+ Happy Reviews</span>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10"
      >
        <div className="w-6 h-10 rounded-full border border-beige-50/40 flex justify-center pt-2">
          <motion.span
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.6, repeat: Infinity }}
            className="w-1 h-1 rounded-full bg-gold-400"
          />
        </div>
      </motion.div>
    </section>
  );
}
