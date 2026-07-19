import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { MoveHorizontal } from 'lucide-react';
import { beforeAfter } from '../data';

export default function BeforeAfter() {
  return (
    <section className="section-pad bg-ink-900 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto">
          <span className="heading-eyebrow justify-center">Transformations</span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-beige-50 mt-3">
            Before & <span className="gold-text italic">After</span>
          </h2>
          <p className="mt-4 text-beige-100/75">Drag the slider to reveal the magic our stylists create.</p>
        </div>

        <div className="mt-12 grid md:grid-cols-2 gap-8">
          {beforeAfter.map((item, i) => (
            <BeforeAfterCard key={i} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function BeforeAfterCard({ item, index }: { item: { before: string; after: string; label: string }; index: number }) {
  const [pos, setPos] = useState(50);
  const ref = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const update = (clientX: number) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const p = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(0, Math.min(100, p)));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="relative"
    >
      <div
        ref={ref}
        className="relative rounded-2xl overflow-hidden gold-border select-none cursor-ew-resize aspect-[4/3]"
        onMouseDown={(e) => { dragging.current = true; update(e.clientX); }}
        onMouseMove={(e) => dragging.current && update(e.clientX)}
        onMouseUp={() => (dragging.current = false)}
        onMouseLeave={() => (dragging.current = false)}
        onTouchStart={(e) => { dragging.current = true; update(e.touches[0].clientX); }}
        onTouchMove={(e) => dragging.current && update(e.touches[0].clientX)}
        onTouchEnd={() => (dragging.current = false)}
      >
        {/* After (full) */}
        <img src={item.after} alt={`${item.label} after`} loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
        <span className="absolute top-3 right-3 text-xs uppercase tracking-widest text-beige-50 glass-light px-3 py-1 rounded-full">After</span>

        {/* Before (clipped) */}
        <div className="absolute inset-0 overflow-hidden" style={{ width: `${pos}%` }}>
          <img
            src={item.before}
            alt={`${item.label} before`}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
            style={{ width: `${(100 / pos) * 100}%`, maxWidth: 'none' }}
          />
          <span className="absolute top-3 left-3 text-xs uppercase tracking-widest text-beige-50 glass-light px-3 py-1 rounded-full">Before</span>
        </div>

        {/* Handle */}
        <div className="absolute top-0 bottom-0 w-0.5 bg-gold-400" style={{ left: `${pos}%` }}>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-gold-400 text-ink-900 flex items-center justify-center shadow-lg">
            <MoveHorizontal className="w-4 h-4" />
          </div>
        </div>
      </div>
      <p className="mt-3 text-center text-sm uppercase tracking-widest text-gold-300">{item.label}</p>
    </motion.div>
  );
}
