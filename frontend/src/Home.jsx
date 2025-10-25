import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Menu, X, Globe, ShoppingCart, Smartphone, Wrench, Search, Puzzle, 
  Instagram, Mail, MessageCircle, ArrowRight 
} from 'lucide-react';

// Placeholder images for portfolio (use real URLs or import)
const portfolioImages = [
  'https://via.placeholder.com/400x300?text=Project+1',
  'https://via.placeholder.com/400x300?text=Project+2',
  'https://via.placeholder.com/400x300?text=Project+3',
  'https://via.placeholder.com/400x300?text=Project+4',
  'https://via.placeholder.com/400x300?text=Project+5',
  'https://via.placeholder.com/400x300?text=Project+6',
];

const testimonials = [
  { name: 'Client A', quote: 'Webolia transformed our online presence!', role: 'CEO, Company X' },
  { name: 'Client B', quote: 'Amazing service and results.', role: 'Owner, Business Y' },
  { name: 'Client C', quote: 'Highly recommend for any business.', role: 'Manager, Startup Z' },
];

const services = [
  { icon: Globe, title: 'Website Company Profile', desc: 'Professional company websites.' },
  { icon: ShoppingCart, title: 'Website Toko Online', desc: 'E-commerce solutions.' },
  { icon: Smartphone, title: 'Landing Page Produk', desc: 'Product-focused landing pages.' },
  { icon: Wrench, title: 'Maintenance & Support', desc: 'Ongoing website support.' },
  { icon: Search, title: 'SEO Optimization', desc: 'Improve search rankings.' },
  { icon: Puzzle, title: 'Custom Web App', desc: 'Tailored web applications.' },
];

const Home = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="font-inter bg-white text-gray-900 overflow-x-hidden">
      {/* Sticky Header */}
      <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrollY > 50 ? 'bg-white/80 backdrop-blur-md shadow-lg' : 'bg-transparent'}`}>
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Webolia</h1>
          <nav className="hidden md:flex space-x-8">
            <button onClick={() => scrollToSection('hero')} className="hover:text-blue-600 transition">Home</button>
            <button onClick={() => scrollToSection('about')} className="hover:text-blue-600 transition">About</button>
            <button onClick={() => scrollToSection('services')} className="hover:text-blue-600 transition">Services</button>
            <button onClick={() => scrollToSection('portfolio')} className="hover:text-blue-600 transition">Portfolio</button>
            <button onClick={() => scrollToSection('testimonials')} className="hover:text-blue-600 transition">Testimonials</button>
            <button onClick={() => scrollToSection('cta')} className="hover:text-blue-600 transition">Contact</button>
          </nav>
          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        halo

        {/* Mobile Menu */}
        <motion.div 
          initial={{ x: '100%' }} 
          animate={{ x: isMenuOpen ? 0 : '100%' }} 
          transition={{ type: 'tween' }}
          className="md:hidden fixed top-0 right-0 w-64 h-full bg-white shadow-lg p-6"
        >
          <button onClick={() => setIsMenuOpen(false)} className="absolute top-4 right-4"><X size={24} /></button>
          <nav className="mt-12 space-y-4">
            {['hero','about','services','portfolio','testimonials','cta'].map((item) => (
              <button
                key={item}
                onClick={() => { scrollToSection(item); setIsMenuOpen(false); }}
                className="block hover:text-blue-600 transition"
              >
                {item.charAt(0).toUpperCase() + item.slice(1)}
              </button>
            ))}
          </nav>
        </motion.div>
      </header>

      {/* Hero Section */}
      <section id="hero" className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-purple-50 overflow-hidden">
        {/* Floating Shapes */}
        <motion.div animate={{ y: [0, -20, 0] }} transition={{ duration: 4, repeat: Infinity }} className="absolute top-20 left-10 w-20 h-20 bg-blue-200 rounded-full opacity-50" />
        <motion.div animate={{ y: [0, 20, 0] }} transition={{ duration: 5, repeat: Infinity }} className="absolute bottom-20 right-10 w-16 h-16 bg-purple-200 rounded-full opacity-50" />
        
        <div className="container mx-auto px-6 text-center relative z-10">
          <motion.h1 initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="text-4xl md:text-6xl font-bold mb-6">
            Buat Website Profesional untuk Bisnis Anda.
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="text-lg md:text-xl mb-8 text-gray-600">
            Kami bantu UMKM dan perusahaan tampil online dengan website modern dan cepat.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }} className="flex flex-col md:flex-row gap-4 justify-center mb-12">
            <a href="https://wa.me/1234567890" className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-full hover:shadow-lg transition">Konsultasi Gratis</a>
            <button onClick={() => scrollToSection('portfolio')} className="border-2 border-blue-600 text-blue-600 px-8 py-3 rounded-full hover:bg-blue-600 hover:text-white transition">Lihat Portofolio</button>
          </motion.div>
          {/* Animated Mockup */}
          <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: 0.6 }} className="relative mx-auto w-80 h-48 bg-gray-100 rounded-lg shadow-lg overflow-hidden">
            <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-20 h-1 bg-gray-300 rounded-full"></div>
            <div className="p-4">
              <div className="bg-gradient-to-r from-blue-400 to-purple-400 h-32 rounded"></div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About, Services, Portfolio, Testimonials, CTA (same as your code above)... */}

      {/* Footer */}
      <footer className="py-12 px-6 bg-gray-900 text-white">
        <div className="container mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 50 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.8 }}
            className="flex flex-col md:flex-row justify-between items-center"
          >
            <div className="mb-4 md:mb-0">
              <h3 className="text-xl font-bold mb-2">Webolia</h3>
              <p>Website creation service for businesses.</p>
            </div>
            <nav className="flex space-x-6 mb-4 md:mb-0">
              <button onClick={() => scrollToSection('portfolio')} className="hover:text-blue-400 transition">Portofolio</button>
              <button onClick={() => scrollToSection('services')} className="hover:text-blue-400 transition">Layanan</button>
              <button onClick={() => scrollToSection('cta')} className="hover:text-blue-400 transition">Kontak</button>
            </nav>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-blue-400 transition"><Instagram size={24} /></a>
              <a href="mailto:info@webolia.com" className="hover:text-blue-400 transition"><Mail size={24} /></a>
              <a href="https://wa.me/1234567890" className="hover:text-blue-400 transition"><MessageCircle size={24} /></a>
            </div>
          </motion.div>
          <div className="text-center text-sm text-gray-400 mt-8">
            © {new Date().getFullYear()} Webolia. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
