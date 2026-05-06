import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { navbarLinks } from '../data/content';
import { HiMenuAlt4, HiX } from 'react-icons/hi';
import logoImg from '../assets/logo.png';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 ${
        isScrolled ? 'py-4 bg-white/80 backdrop-blur-lg border-b border-black/5' : 'py-8 bg-transparent'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center space-x-3"
        >
          <img src={logoImg} alt="Bareja Logo" className="h-10 w-auto" />
          <div className="flex flex-col">
            <span className="text-xl font-luxury font-bold tracking-tighter text-[#1d1d1f]">BAREJA</span>
            <span className="text-[10px] tracking-[0.3em] text-[#4a90e2] uppercase -mt-1 font-bold">Elevators</span>
          </div>
        </motion.div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          {navbarLinks.map((link, index) => (
            <motion.a
              key={link.name}
              href={link.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`text-xs uppercase tracking-widest font-bold transition-colors duration-300 ${
                isScrolled ? 'text-[#1d1d1f] hover:text-[#4a90e2]' : 'text-white hover:text-[#4a90e2]'
              }`}
            >
              {link.name}
            </motion.a>
          ))}
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`luxury-button-outline text-[6px] py-2 px-6 border-[#4a90e2] text-[#4a90e2] hover:bg-[#4a90e2] hover:text-white ${
              !isScrolled && 'border-white text-white hover:bg-white hover:text-[#4a90e2]'
            }`}
          >
            Get a Quote
          </motion.button>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-white text-3xl focus:outline-none"
          >
            {isMobileMenuOpen ? <HiX /> : <HiMenuAlt4 />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[110] bg-luxury-black flex flex-col items-center justify-center space-y-8"
          >
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="absolute top-8 right-8 text-white text-4xl"
            >
              <HiX />
            </button>
            {navbarLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-2xl font-luxury tracking-widest text-white hover:text-luxury-gold"
              >
                {link.name}
              </a>
            ))}
            <button className="luxury-button-primary mt-4">
              Book Consultation
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
