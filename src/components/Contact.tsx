import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, Instagram, MessageCircle, Send, CheckCircle2 } from 'lucide-react';
import { PHONE_DISPLAY, INSTAGRAM_URL, MAPS_QUERY, whatsappLink } from '../data';

const addressLines = [
  'Kamla Palace, Chowk,',
  'GMS Road,',
  'Opposite Jockey Showroom,',
  'Shakti Enclave, Kaonli,',
  'Dehradun, Uttarakhand – 248001',
];

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', message: '' });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hi Hair Glamour!%0AName: ${form.name}%0APhone: ${form.phone}%0AQuery: ${form.message}`;
    window.open(`https://wa.me/919927620609?text=${text}`, '_blank');
    setSent(true);
    setForm({ name: '', phone: '', message: '' });
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="contact" className="section-pad bg-ink-800 relative overflow-hidden">
      <div className="absolute -top-20 left-1/3 w-72 h-72 rounded-full bg-gold-500/5 blur-3xl" />
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto">
          <span className="heading-eyebrow justify-center">Get in Touch</span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-beige-50 mt-3">
            Visit <span className="gold-text italic">Hair Glamour</span>
          </h2>
          <p className="mt-4 text-beige-100/75">Book an appointment or simply drop by — we'd love to pamper you.</p>
        </div>

        <div className="mt-12 grid lg:grid-cols-2 gap-8">
          {/* Info + map */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="space-y-5"
          >
            <div className="glass rounded-2xl p-6">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-full bg-gold-500/15 flex items-center justify-center text-gold-300 shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-beige-50 font-medium mb-1">Our Location</h3>
                  {addressLines.map((l) => (
                    <p key={l} className="text-sm text-beige-100/75 leading-relaxed">{l}</p>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <a
                href={`tel:${PHONE_DISPLAY.replace(/\s/g, '')}`}
                className="glass rounded-2xl p-6 hover:border-gold-500/40 transition-colors group"
              >
                <Phone className="w-5 h-5 text-gold-300 mb-2" />
                <h3 className="text-beige-50 font-medium mb-1">Call Us</h3>
                <p className="text-sm text-beige-100/75 group-hover:text-gold-300 transition-colors">{PHONE_DISPLAY}</p>
              </a>
              <div className="glass rounded-2xl p-6">
                <Clock className="w-5 h-5 text-gold-300 mb-2" />
                <h3 className="text-beige-50 font-medium mb-1">Business Hours</h3>
                <p className="text-sm text-beige-100/75">Open Daily</p>
                <p className="text-sm text-beige-100/75">10:00 AM – 9:00 PM</p>
              </div>
            </div>

            <div className="flex gap-3">
              <a
                href={whatsappLink('Hi Hair Glamour! I would like to book an appointment.')}
                target="_blank"
                rel="noreferrer"
                className="btn-gold flex-1 justify-center"
              >
                <MessageCircle className="w-4 h-4" /> WhatsApp
              </a>
              <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="btn-ghost flex-1 justify-center">
                <Instagram className="w-4 h-4" /> Instagram
              </a>
            </div>

            <div className="rounded-2xl overflow-hidden gold-border h-64">
              <iframe
                title="Hair Glamour location map"
                src={`https://www.google.com/maps?q=${encodeURIComponent(MAPS_QUERY)}&output=embed`}
                className="w-full h-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="glass rounded-2xl p-6 sm:p-8"
          >
            <h3 className="font-serif text-2xl text-beige-50 mb-1">Send a Message</h3>
            <p className="text-sm text-beige-100/70 mb-6">We'll reply on WhatsApp right away.</p>
            <form onSubmit={onSubmit} className="space-y-4">
              <div>
                <label className="block text-xs uppercase tracking-widest text-beige-100/70 mb-2">Name</label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full bg-ink-900/60 border border-gold-500/20 rounded-xl px-4 py-3 text-beige-50 placeholder:text-beige-100/40 focus:outline-none focus:border-gold-500/60 transition-colors"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-beige-100/70 mb-2">Phone</label>
                <input
                  required
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full bg-ink-900/60 border border-gold-500/20 rounded-xl px-4 py-3 text-beige-50 placeholder:text-beige-100/40 focus:outline-none focus:border-gold-500/60 transition-colors"
                  placeholder="+91 ..."
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-beige-100/70 mb-2">Message</label>
                <textarea
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full bg-ink-900/60 border border-gold-500/20 rounded-xl px-4 py-3 text-beige-50 placeholder:text-beige-100/40 focus:outline-none focus:border-gold-500/60 transition-colors resize-none"
                  placeholder="What service are you interested in?"
                />
              </div>
              <button type="submit" className="btn-gold w-full justify-center">
                {sent ? <><CheckCircle2 className="w-4 h-4" /> Sent!</> : <><Send className="w-4 h-4" /> Send Message</>}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
