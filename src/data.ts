import {
  Scissors,
  Sparkles,
  Crown,
  Wind,
  Droplets,
  Layers,
  Flower2,
  Grid3x3,
  Eye,
  CircleDot,
  Hand,
  Heart,
  Gem,
  Brush,
  Sun,
  HandHeart,
  ScissorsLineDashed,
  Palette,
  PartyPopper,
  Footprints,
  type LucideIcon,
} from 'lucide-react';

export type Service = { name: string; icon: LucideIcon };

export const hairServices: Service[] = [
  { name: 'Haircut', icon: Scissors },
  { name: 'Hair Styling', icon: Wind },
  { name: 'Blow Dry', icon: Wind },
  { name: 'Shampoo & Conditioning', icon: Droplets },
  { name: 'Hair Extensions', icon: Layers },
  { name: 'Braids', icon: Flower2 },
  { name: 'Box Braids', icon: Grid3x3 },
];

export const beautyServices: Service[] = [
  { name: 'Eyebrow Threading', icon: Eye },
  { name: 'Hair Threading', icon: CircleDot },
  { name: 'Waxing', icon: Hand },
  { name: 'Brazilian Waxing', icon: Hand },
  { name: 'Body Waxing', icon: Hand },
  { name: 'Eyelash Extensions', icon: Eye },
  { name: 'Pedicure', icon: Footprints },
  { name: 'Manicure', icon: HandHeart },
  { name: 'Facials', icon: Sparkles },
  { name: 'Skin Care', icon: Heart },
  { name: 'Tanning', icon: Sun },
  { name: 'Massage', icon: HandHeart },
  { name: 'Shaving', icon: ScissorsLineDashed },
];

export const bridalServices: Service[] = [
  { name: 'Bridal Makeup', icon: Gem },
  { name: 'Bridal Packages', icon: Crown },
  { name: 'Wedding & Event Preparation', icon: PartyPopper },
  { name: 'Professional Makeup Services', icon: Palette },
];

export const galleryImages = [
  { url: 'https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg', alt: 'Salon interior styling chair', tag: 'Interior' },
  { url: 'https://images.pexels.com/photos/3993455/pexels-photo-3993455.jpeg', alt: 'Stylist working on client hair', tag: 'Styling' },
  { url: 'https://images.pexels.com/photos/3997389/pexels-photo-3997389.jpeg', alt: 'Bridal makeup close up', tag: 'Bridal' },
  { url: 'https://images.pexels.com/photos/3992874/pexels-photo-3992874.jpeg', alt: 'Hair wash basin', tag: 'Interior' },
  { url: 'https://images.pexels.com/photos/3997991/pexels-photo-3997991.jpeg', alt: 'Facial skincare treatment', tag: 'Facial' },
  { url: 'https://images.pexels.com/photos/6621339/pexels-photo-6621339.jpeg', alt: 'Woman with elegant hairstyle', tag: 'Hairstyle' },
  { url: 'https://images.pexels.com/photos/1721934/pexels-photo-1721934.jpeg', alt: 'Bride getting makeup done', tag: 'Bridal' },
  { url: 'https://images.pexels.com/photos/3992876/pexels-photo-3992876.jpeg', alt: 'Salon mirror and counter', tag: 'Interior' },
  { url: 'https://images.pexels.com/photos/853427/pexels-photo-853427.jpeg', alt: 'Manicure nails', tag: 'Beauty' },
  { url: 'https://images.pexels.com/photos/2050994/pexels-photo-2050994.jpeg', alt: 'Happy client after styling', tag: 'Clients' },
  { url: 'https://images.pexels.com/photos/1845534/pexels-photo-1845534.jpeg', alt: 'Bridal jewelry and makeup', tag: 'Bridal' },
  { url: 'https://images.pexels.com/photos/3065171/pexels-photo-3065171.jpeg', alt: 'Hair coloring session', tag: 'Styling' },
];

export const whyChooseUs = [
  '5★ Rated Salon',
  '783+ Happy Reviews',
  'Certified Professionals',
  'Premium Products',
  'Hygienic Environment',
  'Personalized Consultation',
  'Affordable Luxury',
  'Latest Beauty Trends',
];

export const testimonials = [
  { name: 'Ananya Sharma', rating: 5, text: 'Absolutely the best salon experience in Dehradun! The stylists understood exactly what I wanted and my bridal makeup was flawless. Felt like a queen on my wedding day.' },
  { name: 'Rohan Verma', rating: 5, text: 'Came in for a haircut and grooming, left feeling brand new. Super hygienic, premium products, and very professional staff. Highly recommend to all men.' },
  { name: 'Priya Negi', rating: 5, text: 'The facial and skincare treatment transformed my skin. The ambiance is so luxurious and relaxing. I drive across town just to come here.' },
  { name: 'Karan Singh', rating: 5, text: 'Got box braids done and they lasted forever. Clean studio, friendly staff, and they really know their craft. Worth every rupee.' },
  { name: 'Meera Kapoor', rating: 5, text: 'My bridal package was worth every penny. From trial to the wedding day, the team made me feel so special. Photos turned out stunning.' },
  { name: 'Aditya Rawat', rating: 5, text: 'Best unisex salon in Dehradun, hands down. Quick appointment via WhatsApp, no waiting, and the blow dry lasted for days. Will return!' },
];

export const faqs = [
  { q: 'How do I book an appointment?', a: 'Tap the "Book Appointment" button anywhere on the site to chat with us on WhatsApp, or call +91 99276 20609 directly. We confirm your slot within minutes.' },
  { q: 'How early should I book bridal services?', a: 'For bridal makeup and packages, we recommend booking at least 4–6 weeks in advance to secure your date and schedule a trial session.' },
  { q: 'What are your business hours?', a: 'We are open daily from 10:00 AM to 9:00 PM, including weekends and most public holidays.' },
  { q: 'What payment methods do you accept?', a: 'We accept cash, UPI (Google Pay, PhonePe, Paytm), and all major credit/debit cards.' },
  { q: 'Are your products genuine and safe?', a: 'Yes. We use only premium, salon-grade products from trusted brands, and all tools are sanitized between every client for your safety.' },
  { q: 'Do you offer consultations before services?', a: 'Absolutely. Every visit includes a complimentary personalized consultation so your stylist can recommend the best service for your hair and skin type.' },
];

export const packages = [
  {
    name: 'Glamour Essentials',
    price: '₹2,999',
    blurb: 'Perfect for a quick refresh and glow-up.',
    features: ['Haircut & Blow Dry', 'Clean-up / Threading', 'Express Facial', 'Manicure'],
    featured: false,
  },
  {
    name: 'Royal Bridal',
    price: '₹14,999',
    blurb: 'Complete bridal prep for your big day.',
    features: ['Bridal Makeup + Trial', 'Hair Styling & Extensions', 'Full Body Polishing', 'Mehendi Day Look', 'Pre-wedding Facial'],
    featured: true,
  },
  {
    name: 'Grooming Luxe',
    price: '₹3,499',
    blurb: 'Premium grooming for the modern gentleman.',
    features: ['Haircut & Styling', 'Beard Shaping & Shave', 'Facial for Men', 'Head Massage'],
    featured: false,
  },
];

export const beforeAfter = [
  { before: 'https://tse2.mm.bing.net/th/id/OIP.uY2Icu-O4-1x2bDTEeykOAHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3', after: 'https://tse3.mm.bing.net/th/id/OIP.qfeIRt-3iZkrnA1ikhyA0QHaE8?r=0&rs=1&pid=ImgDetMain&o=7&rm=3', label: 'Hair Transformation' },
  { before: 'https://i.pinimg.com/736x/50/f4/b3/50f4b38d9a5e106c9e3c4db730c41735.jpg', after: 'https://tse1.explicit.bing.net/th/id/OIP.X4GQPxf-fjG2DMaopTUJswHaL2?r=0&rs=1&pid=ImgDetMain&o=7&rm=3', label: 'Bridal Makeup' },
];

export const WHATSAPP_NUMBER = '919927620609';
export const PHONE_DISPLAY = '+91 99276 20609';
export const INSTAGRAM_URL = 'https://instagram.com';
export const MAPS_QUERY = 'Hair Glamour Unisex Salon, GMS Road, Dehradun';

export function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
