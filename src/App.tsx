import { useEffect, useState } from 'react';
import Loader from './components/Loader';
import ScrollProgress from './components/ScrollProgress';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Gallery from './components/Gallery';
import Bridal from './components/Bridal';
import WhyChooseUs from './components/WhyChooseUs';
import BeforeAfter from './components/BeforeAfter';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import BackToTop from './components/BackToTop';
import BookingCTA from './components/BookingCTA';

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1400);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <Loader show={loading} />
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <BookingCTA
          title="Your Transformation Awaits"
          subtitle="Book a slot with our expert stylists today — your hair and skin will thank you."
        />
        <Gallery />
        <WhyChooseUs />
        <BeforeAfter />
        <BookingCTA
          eyebrow="Bridal Season"
          title="Make Your Big Day Unforgettable"
          subtitle="Limited bridal slots each month — reserve yours before they're gone."
        />
        <Bridal />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
      <BackToTop />
    </>
  );
}
