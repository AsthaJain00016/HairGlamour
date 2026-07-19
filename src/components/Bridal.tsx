import { motion } from 'framer-motion';
import { Crown, Check, ArrowRight } from 'lucide-react';
import { packages, whatsappLink } from '../data';

export default function Bridal() {
  return (
    <section id="bridal" className="section-pad relative overflow-hidden">
      {/* Parallax bg */}
      <div
        className="absolute inset-0 parallax-bg"
        style={{ backgroundImage: "url('https://images.pexels.com/photos/3997389/pexels-photo-3997389.jpeg')" }}
      />
      <div className="absolute inset-0 bg-ink-900/85" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto">
          <span className="heading-eyebrow justify-center">Bridal Packages</span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-beige-50 mt-3">
            Your Wedding Day, <span className="gold-text italic">Perfected</span>
          </h2>
          <p className="mt-4 text-beige-100/80">
            Curated packages for brides, grooms, and the entire wedding party — designed to make you shine.
          </p>
        </div>

        <div className="mt-14 grid md:grid-cols-3 gap-6 lg:gap-8">
          {packages.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className={`relative rounded-2xl p-7 sm:p-8 transition-all duration-500 hover:-translate-y-2 ${
                p.featured
                  ? 'glass border-gold-500/50 shadow-2xl shadow-gold-500/10 md:scale-105'
                  : 'glass border-gold-500/20'
              }`}
            >
              {p.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 px-4 py-1 rounded-full text-xs font-medium uppercase tracking-widest text-ink-900 bg-gradient-to-r from-gold-200 to-gold-500">
                  <Crown className="w-3 h-3" /> Most Popular
                </span>
              )}
              <h3 className="font-serif text-2xl text-beige-50">{p.name}</h3>
              <p className="text-sm text-beige-100/70 mt-2">{p.blurb}</p>
              <p className="mt-5 font-serif text-4xl gold-text">{p.price}</p>
              <ul className="mt-6 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-3 text-sm text-beige-100/85">
                    <span className="w-5 h-5 rounded-full bg-gold-500/20 flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 text-gold-300" />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href={whatsappLink(`Hi Hair Glamour! I'm interested in the "${p.name}" package (${p.price}).`)}
                target="_blank"
                rel="noreferrer"
                className={`mt-7 w-full ${p.featured ? 'btn-gold' : 'btn-ghost'} justify-center`}
              >
                Book This Package <ArrowRight className="w-4 h-4" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
