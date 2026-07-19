import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone } from 'lucide-react';
import { whatsappLink, PHONE_DISPLAY } from '../data';

const links = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Bridal', href: '#bridal' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? 'glass shadow-lg shadow-black/40' : 'bg-transparent'
      }`}
    >
      <nav className="flex items-center justify-between px-5 sm:px-8 lg:px-16 h-16 md:h-20">
        <a href="#home" className="flex items-center gap-2 group">
          <span className="font-script text-2xl md:text-3xl gold-text leading-none">Hair Glamour</span>
          <span className="hidden sm:inline text-[10px] tracking-[0.3em] uppercase text-beige-100/70 border-l border-gold-500/30 pl-2">
            Unisex Salon
          </span>
        </a>

        <ul className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="relative text-sm tracking-wide text-beige-50/85 hover:text-gold-300 transition-colors after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-gold-400 hover:after:w-full after:transition-all after:duration-300"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href={`tel:${PHONE_DISPLAY.replace(/\s/g, '')}`}
            className="inline-flex items-center gap-2 text-sm text-beige-50/85 hover:text-gold-300 transition-colors"
          >
            <Phone className="w-4 h-4" /> {PHONE_DISPLAY}
          </a>
          <a
            href={whatsappLink('Hi Hair Glamour! I would like to book an appointment.')}
            target="_blank"
            rel="noreferrer"
            className="btn-gold text-sm"
          >
            Book Appointment
          </a>
        </div>

        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden p-2 text-beige-50"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden overflow-hidden glass border-t border-gold-500/15"
          >
            <ul className="flex flex-col px-5 py-4 gap-1">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block py-3 text-beige-50/90 hover:text-gold-300 border-b border-white/5"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li className="pt-3 flex flex-col gap-3">
                <a href={`tel:${PHONE_DISPLAY.replace(/\s/g, '')}`} className="btn-ghost w-full">
                  <Phone className="w-4 h-4" /> Call Now
                </a>
                <a
                  href={whatsappLink('Hi Hair Glamour! I would like to book an appointment.')}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-gold w-full"
                  onClick={() => setOpen(false)}
                >
                  Book Appointment
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
