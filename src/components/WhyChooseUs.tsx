import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Star, Award, Sparkles, ShieldCheck, HeartHandshake, TrendingUp, Gem, BadgeCheck } from 'lucide-react';
import { whyChooseUs } from '../data';

const stats = [
  { value: 5, suffix: '★', label: 'Rated Salon' },
  { value: 783, suffix: '+', label: 'Happy Reviews' },
  { value: 15, suffix: '+', label: 'Years Experience' },
  { value: 5000, suffix: '+', label: 'Clients Served' },
];

const icons = [Star, Award, BadgeCheck, Gem, ShieldCheck, HeartHandshake, TrendingUp, Sparkles];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const start = performance.now();
    const dur = 1600;
    const tick = (t: number) => {
      const p = Math.min((t - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.round(eased * value));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return (
    <span ref={ref} className="font-serif text-4xl md:text-5xl gold-text">
      {n.toLocaleString('en-IN')}
      {suffix}
    </span>
  );
}

export default function WhyChooseUs() {
  return (
    <section className="section-pad bg-ink-800 relative overflow-hidden">
      <div className="absolute -bottom-32 -left-20 w-96 h-96 rounded-full bg-gold-500/5 blur-3xl" />
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto">
          <span className="heading-eyebrow justify-center">Why Choose Us</span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-beige-50 mt-3">
            The Hair Glamour <span className="gold-text italic">Difference</span>
          </h2>
        </div>

        {/* Stats */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass rounded-2xl p-6 text-center"
            >
              <Counter value={s.value} suffix={s.suffix} />
              <p className="mt-2 text-xs sm:text-sm uppercase tracking-widest text-beige-100/70">{s.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Features grid */}
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {whyChooseUs.map((w, i) => {
            const Icon = icons[i % icons.length];
            return (
              <motion.div
                key={w}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: (i % 4) * 0.08 }}
                className="glass-light rounded-xl p-5 flex items-center gap-3 hover:border-gold-500/40 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-full bg-gold-500/15 flex items-center justify-center text-gold-300 shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-sm text-beige-50/90 font-medium">{w}</span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
