import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { Menu, X, Phone } from 'lucide-react';
import Container from '../ui/Container';
import Button from '../ui/Button';

const navLinks = [
  { name: 'Properties', href: '#properties' },
  { name: 'Featured', href: '#featured' },
  { name: 'Process', href: '#process' },
  { name: 'About', href: '#about' },
  { name: 'Insights', href: '#insights' },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { scrollY } = useScroll();

  // Header height and background transition based on scroll
  const headerHeight = useTransform(scrollY, [0, 100], ['5rem', '4rem']);
  const headerBackground = useTransform(
    scrollY,
    [0, 100],
    ['rgba(255, 255, 255, 0)', 'rgba(255, 255, 255, 0.8)']
  );
  const headerBorder = useTransform(
    scrollY,
    [0, 100],
    ['rgba(255, 255, 255, 0)', 'rgba(10, 17, 40, 0.1)']
  );
  const textColor = useTransform(
    scrollY,
    [0, 100],
    ['#FFFFFF', '#0A1128']
  );

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isMobileMenuOpen]);

  return (
    <>
      <motion.header
        style={{ 
          height: headerHeight, 
          backgroundColor: headerBackground,
          borderBottomWidth: '1px',
          borderBottomColor: headerBorder,
          color: textColor
        }}
        className={`fixed top-0 left-0 w-full z-50 flex items-center transition-shadow duration-300 ${
          isScrolled ? 'backdrop-blur-md shadow-premium' : ''
        }`}
      >
        <Container className="flex justify-between items-center w-full">
          {/* Logo */}
          <a href="/" className="flex items-center gap-3 group">
            <motion.div 
              className={`w-9 h-9 flex items-center justify-center transition-colors duration-300 ${
                isScrolled ? 'bg-brand-navy' : 'bg-white'
              }`}
            >
               <div className={`w-4 h-4 border rotate-45 transition-colors duration-300 ${
                 isScrolled ? 'border-white' : 'border-brand-navy'
               }`} />
            </motion.div>
            <span className="font-display font-bold text-xl tracking-tight uppercase">Lumina</span>
          </a>
          
          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <a 
                key={link.name}
                href={link.href}
                className="relative text-[11px] font-bold uppercase tracking-[0.2em] group transition-opacity hover:opacity-100 opacity-80"
              >
                {link.name}
                <motion.span 
                  className={`absolute -bottom-1 left-0 w-0 h-[1px] transition-all duration-300 group-hover:w-full ${
                    isScrolled ? 'bg-brand-navy' : 'bg-white'
                  }`}
                />
              </a>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-6">
            <a 
              href="tel:+442079460000" 
              className="hidden xl:flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest opacity-80 hover:opacity-100 transition-opacity"
            >
              <Phone size={14} />
              <span>+44 20 7946 0000</span>
            </a>
            
            <div className="hidden md:block">
              <Button 
                variant={isScrolled ? 'primary' : 'white'} 
                className="!py-2.5 !px-6 text-[10px] uppercase tracking-[0.2em] font-bold"
              >
                Explore Properties
              </Button>
            </div>

            {/* Mobile Toggle */}
            <button 
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden p-2 transition-transform active:scale-95"
            >
              <Menu size={24} />
            </button>
          </div>
        </Container>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[60] bg-brand-navy text-white flex flex-col"
          >
            <Container className="flex justify-between items-center h-20">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-white flex items-center justify-center">
                   <div className="w-4 h-4 border border-brand-navy rotate-45" />
                </div>
                <span className="font-display font-bold text-xl tracking-tight uppercase">Lumina</span>
              </div>
              <button 
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-2 transition-transform active:scale-95"
              >
                <X size={28} />
              </button>
            </Container>

            <div className="flex-grow flex flex-col justify-center px-10">
              <nav className="space-y-8">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.1, duration: 0.5 }}
                  >
                    <a 
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="text-4xl md:text-5xl font-display hover:italic transition-all inline-block"
                    >
                      {link.name}
                    </a>
                  </motion.div>
                ))}
              </nav>
            </div>

            <div className="p-10 border-t border-white/5 space-y-6">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
              >
                <Button className="w-full justify-center !bg-white !text-brand-navy">
                  Schedule a Consultation
                </Button>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
                className="flex justify-center gap-8 text-white/40 text-xs font-bold uppercase tracking-widest"
              >
                <a href="#">Instagram</a>
                <a href="#">LinkedIn</a>
                <a href="#">ArchDaily</a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
