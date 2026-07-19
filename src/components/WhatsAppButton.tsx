import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { whatsappLink } from '../data';

export default function WhatsAppButton() {
  return (
    <motion.a
      href={whatsappLink('Hi Hair Glamour! I would like to book an appointment.')}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.2, type: 'spring', stiffness: 200, damping: 15 }}
      className="fixed bottom-5 right-5 sm:bottom-8 sm:right-8 z-50 group"
    >
      <span className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-30" />
      <span className="relative w-14 h-14 rounded-full bg-green-500 flex items-center justify-center text-white shadow-lg shadow-green-500/40 group-hover:scale-110 transition-transform">
        <MessageCircle className="w-7 h-7" />
      </span>
    </motion.a>
  );
}
