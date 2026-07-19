import { motion } from 'framer-motion';
import { Calendar } from 'lucide-react';
import { whatsappLink } from '../data';

export default function BookingCTA({ eyebrow = 'Ready to Glow?', title, subtitle }: { eyebrow?: string; title: string; subtitle?: string }) {
  return (
    <section className="px-5 sm:px-8 lg:px-16 py-12 md:py-16">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
        className="relative max-w-5xl mx-auto rounded-3xl overflow-hidden glass border-gold-500/30 p-8 sm:p-12 text-center"
      >
        <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-gold-500/10 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full bg-gold-500/10 blur-3xl" />
        <div className="relative">
          <span className="heading-eyebrow justify-center">{eyebrow}</span>
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl text-beige-50 mt-3">
            {title}
          </h2>
          {subtitle && <p className="mt-3 text-beige-100/75 max-w-xl mx-auto">{subtitle}</p>}
          <a
            href={whatsappLink('Hi Hair Glamour! I would like to book an appointment.')}
            target="_blank"
            rel="noreferrer"
            className="btn-gold mt-7"
          >
            <Calendar className="w-5 h-5" /> Book Appointment
          </a>
        </div>
      </motion.div>
    </section>
  );
}
