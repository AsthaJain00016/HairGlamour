import { motion } from 'framer-motion';
import { ShieldCheck, Sparkles, HeartHandshake } from 'lucide-react';

const points = [
  { icon: Sparkles, title: 'Experienced Stylists', text: 'A team of certified professionals with years of expertise in hair, beauty & bridal artistry.' },
  { icon: ShieldCheck, title: 'Hygienic Environment', text: 'Sanitized tools, premium products, and a spotless studio for your safety and comfort.' },
  { icon: HeartHandshake, title: 'Personalized Care', text: 'Every visit starts with a one-on-one consultation tailored to your hair and skin.' },
];

export default function About() {
  return (
    <section id="about" className="section-pad bg-ink-900 relative overflow-hidden">
      <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-gold-500/5 blur-3xl" />
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div className="relative rounded-2xl overflow-hidden gold-border">
            <img
              src="https://images.pexels.com/photos/3993455/pexels-photo-3993455.jpeg"
              alt="Hair Glamour salon interior"
              className="w-full h-[420px] md:h-[520px] object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-900/60 to-transparent" />
          </div>
          <div className="absolute -bottom-6 -right-4 sm:-right-6 glass rounded-2xl px-6 py-4 shadow-xl">
            <p className="font-serif text-3xl gold-text leading-none">15+</p>
            <p className="text-xs tracking-widest uppercase text-beige-100/70 mt-1">Years of Glamour</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <span className="heading-eyebrow mb-4">About Hair Glamour</span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-beige-50 leading-tight mt-3">
            Where Beauty Meets <span className="gold-text italic">Luxury</span>
          </h2>
          <p className="mt-5 text-beige-100/80 leading-relaxed">
            Hair Glamour is a premium unisex salon in the heart of Dehradun, offering professional beauty and grooming
            services for women and men. From precision haircuts and radiant skincare to breathtaking bridal makeup,
            our expert team brings artistry and care to every appointment.
          </p>
          <p className="mt-4 text-beige-100/70 leading-relaxed">
            We blend modern techniques with timeless elegance — using only premium, salon-grade products in a
            hygienic, welcoming space designed for your complete relaxation.
          </p>

          <div className="mt-8 space-y-4">
            {points.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex gap-4 items-start glass-light rounded-xl p-4"
              >
                <div className="shrink-0 w-11 h-11 rounded-full bg-gold-500/15 flex items-center justify-center text-gold-300">
                  <p.icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-beige-50 font-medium">{p.title}</h3>
                  <p className="text-sm text-beige-100/70 mt-1">{p.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
