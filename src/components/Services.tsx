import { motion } from 'framer-motion';
import { Scissors, Sparkles, Crown, ArrowRight } from 'lucide-react';
import { hairServices, beautyServices, bridalServices, whatsappLink } from '../data';

const groups = [
  { title: 'Hair Services', icon: Scissors, services: hairServices, msg: "I'd like to book a hair service." },
  { title: 'Beauty Services', icon: Sparkles, services: beautyServices, msg: "I'd like to book a beauty service." },
  { title: 'Bridal & Makeup', icon: Crown, services: bridalServices, msg: "I'd like to book a bridal / makeup service." },
];

export default function Services() {
  return (
    <section id="services" className="section-pad bg-ink-800 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-px shimmer-line" />
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto">
          <span className="heading-eyebrow justify-center">Our Services</span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-beige-50 mt-3">
            Crafted for Every <span className="gold-text italic">Beauty</span> Need
          </h2>
          <p className="mt-4 text-beige-100/75">
            From everyday grooming to your wedding day — explore our full range of premium services.
          </p>
        </div>

        <div className="mt-14 grid lg:grid-cols-3 gap-6 lg:gap-8">
          {groups.map((g, gi) => (
            <motion.div
              key={g.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: gi * 0.1 }}
              className="glass rounded-2xl p-6 sm:p-8 hover:border-gold-500/40 transition-all duration-500 group"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-gold-500/15 flex items-center justify-center text-gold-300 group-hover:bg-gold-500/25 transition-colors">
                  <g.icon className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-2xl text-beige-50">{g.title}</h3>
              </div>

              <ul className="space-y-2.5">
                {g.services.map((s, si) => (
                  <motion.li
                    key={s.name}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: si * 0.04 }}
                    className="flex items-center gap-3 text-beige-100/85 hover:text-gold-300 transition-colors group/item cursor-pointer"
                  >
                    <s.icon className="w-4 h-4 text-gold-400/80 shrink-0" />
                    <span className="text-sm">{s.name}</span>
                    <span className="flex-1 h-px bg-white/5" />
                  </motion.li>
                ))}
              </ul>

              <a
                href={whatsappLink(`Hi Hair Glamour! ${g.msg}`)}
                target="_blank"
                rel="noreferrer"
                className="mt-7 inline-flex items-center gap-2 text-sm text-gold-300 hover:text-gold-200 transition-colors"
              >
                Book this service <ArrowRight className="w-4 h-4" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
