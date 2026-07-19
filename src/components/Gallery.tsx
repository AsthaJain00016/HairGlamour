import { motion } from 'framer-motion';
import { galleryImages } from '../data';

export default function Gallery() {
  return (
    <section id="gallery" className="section-pad bg-ink-900 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto">
          <span className="heading-eyebrow justify-center">Our Gallery</span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-beige-50 mt-3">
            Moments of <span className="gold-text italic">Glamour</span>
          </h2>
          <p className="mt-4 text-beige-100/75">
            A glimpse into our salon interiors, stunning transformations, and happy clients.
          </p>
        </div>

        <div className="mt-12 masonry">
          {galleryImages.map((img, i) => (
            <motion.figure
              key={img.url}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              className="relative overflow-hidden rounded-xl gold-border group"
            >
              <img
                src={img.url}
                alt={img.alt}
                loading="lazy"
                className="w-full object-cover transition-transform duration-700 group-hover:scale-110"
                style={{ aspectRatio: i % 3 === 0 ? '3/4' : '4/3' }}
              />
              <figcaption className="absolute inset-0 bg-gradient-to-t from-ink-900/85 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-4">
                <span className="text-xs uppercase tracking-[0.25em] text-gold-300">{img.tag}</span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
