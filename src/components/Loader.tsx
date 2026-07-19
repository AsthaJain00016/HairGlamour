import { motion, AnimatePresence } from 'framer-motion';

export default function Loader({ show }: { show: boolean }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="fixed inset-0 z-[100] bg-ink-900 flex flex-col items-center justify-center"
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-script text-5xl gold-text mb-6"
          >
            Hair Glamour
          </motion.div>
          <div className="relative w-40 h-px bg-white/10 overflow-hidden">
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: '100%' }}
              transition={{ repeat: Infinity, duration: 1.4, ease: 'easeInOut' }}
              className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-gold-400 to-transparent"
            />
          </div>
          <p className="mt-4 text-xs uppercase tracking-[0.3em] text-beige-100/50">Unisex Salon</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
