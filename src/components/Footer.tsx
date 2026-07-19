import { Phone, MapPin, Clock, Instagram, MessageCircle, Heart } from 'lucide-react';
import { PHONE_DISPLAY, INSTAGRAM_URL, whatsappLink } from '../data';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Bridal', href: '#bridal' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  return (
    <footer className="bg-ink-900 border-t border-gold-500/15 pt-16 pb-8 px-5 sm:px-8 lg:px-16">
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-10">
        <div>
          <p className="font-script text-3xl gold-text">Hair Glamour</p>
          <p className="mt-3 text-sm text-beige-100/70 max-w-xs">
            Luxury hair, beauty & bridal studio in Dehradun. Where every visit is a celebration of you.
          </p>
          <div className="flex gap-3 mt-5">
            <a
              href={whatsappLink('Hi Hair Glamour!')}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
              className="w-10 h-10 rounded-full glass-light flex items-center justify-center text-gold-300 hover:bg-gold-500/20 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="w-10 h-10 rounded-full glass-light flex items-center justify-center text-gold-300 hover:bg-gold-500/20 transition-colors"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href={`tel:${PHONE_DISPLAY.replace(/\s/g, '')}`}
              aria-label="Call"
              className="w-10 h-10 rounded-full glass-light flex items-center justify-center text-gold-300 hover:bg-gold-500/20 transition-colors"
            >
              <Phone className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-beige-50 font-medium mb-4 uppercase tracking-widest text-xs">Explore</h4>
          <ul className="grid grid-cols-2 gap-2">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-sm text-beige-100/70 hover:text-gold-300 transition-colors">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-beige-50 font-medium mb-4 uppercase tracking-widest text-xs">Reach Us</h4>
          <p className="flex items-start gap-2 text-sm text-beige-100/70 mb-2">
            <MapPin className="w-4 h-4 text-gold-300 shrink-0 mt-0.5" />
            Kamla Palace, Chowk, GMS Road, Dehradun – 248001
          </p>
          <p className="flex items-center gap-2 text-sm text-beige-100/70 mb-2">
            <Phone className="w-4 h-4 text-gold-300" /> {PHONE_DISPLAY}
          </p>
          <p className="flex items-center gap-2 text-sm text-beige-100/70">
            <Clock className="w-4 h-4 text-gold-300" /> Open Daily · 10 AM – 9 PM
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-12 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-beige-100/50">
        <p>© {new Date().getFullYear()} Hair Glamour Unisex Salon. All rights reserved.</p>
        <p className="flex items-center gap-1.5">
          Crafted with <Heart className="w-3 h-3 text-gold-400 fill-gold-400" /> in Dehradun
        </p>
        <a href="#" className="hover:text-gold-300 transition-colors">Privacy Policy</a>
      </div>
    </footer>
  );
}
