
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, Mail, MapPin } from 'lucide-react';

const navItems = [
  { name: 'Startseite', page: 'Home' },
  { name: 'Terrassenüberdachung', page: 'Terrassenueberdachung' },
  { name: 'Kaltwintergarten', page: 'Kaltwintergarten' },
  { name: 'Vordach & Beschattung', page: 'VordachBeschattung' },
  { name: 'Fliegengitter', page: 'Fliegengitter' },
  { name: 'Galerie', page: 'Galerie' },
  { name: 'Kontakt', page: 'Kontakt' },
];

export default function Layout({ children, currentPageName }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <style>{`
        :root {
          --gold: #c9a962;
          --gold-hover: #b8984f;
        }
        
        html {
          scroll-behavior: smooth;
        }
        
        body {
          font-family: 'Inter', sans-serif;
        }
        
        ::selection {
          background: var(--gold);
          color: black;
        }
      `}</style>

      {/* Header */}
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled ? 'bg-[#0a0a0a]/95 backdrop-blur-md py-4' : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <Link 
            to={createPageUrl('Home')}
            className="text-2xl font-light text-white tracking-wider"
          >
            <span className="font-bold">ELMA</span> DACH
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.page}
                to={createPageUrl(item.page)}
                className={`text-sm tracking-wide transition-colors duration-300 ${
                  currentPageName === item.page 
                    ? 'text-[#c9a962]' 
                    : 'text-gray-300 hover:text-white'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden text-white p-2"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-[#0a0a0a]/98 backdrop-blur-md border-t border-white/10"
            >
              <nav className="max-w-7xl mx-auto px-6 py-6 flex flex-col gap-4">
                {navItems.map((item) => (
                  <Link
                    key={item.page}
                    to={createPageUrl(item.page)}
                    className={`text-lg py-2 transition-colors duration-300 ${
                      currentPageName === item.page 
                        ? 'text-[#c9a962]' 
                        : 'text-gray-300 hover:text-white'
                    }`}
                  >
                    {item.name}
                  </Link>
                ))}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Content */}
      <main>
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-[#0a0a0a] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* Brand */}
            <div>
              <h3 className="text-2xl font-light text-white mb-4">
                <span className="font-bold">ELMA</span> DACH
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Ihre Experten für hochwertige Terrassenüberdachungen, 
                Kaltwintergärten und mehr. Qualität aus Moers.
              </p>
            </div>

            {/* Navigation */}
            <div>
              <h4 className="text-white font-semibold mb-4">Navigation</h4>
              <nav className="flex flex-col gap-2">
                {navItems.slice(0, 5).map((item) => (
                  <Link
                    key={item.page}
                    to={createPageUrl(item.page)}
                    className="text-gray-400 text-sm hover:text-[#c9a962] transition-colors"
                  >
                    {item.name}
                  </Link>
                ))}
              </nav>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-white font-semibold mb-4">Kontakt</h4>
              <div className="space-y-3">
                <a 
                  href="tel:015253831017" 
                  className="flex items-center gap-3 text-gray-400 text-sm hover:text-[#c9a962] transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  0152-53831017
                </a>
                <a 
                  href="mailto:elmamontage@gmail.com" 
                  className="flex items-center gap-3 text-gray-400 text-sm hover:text-[#c9a962] transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  elmamontage@gmail.com
                </a>
                <div className="flex items-start gap-3 text-gray-400 text-sm">
                  <MapPin className="w-4 h-4 mt-0.5" />
                  <span>
                    Lintforterstr. 37a<br />
                    47445 Moers
                  </span>
                </div>
              </div>
            </div>

            {/* Legal */}
            <div>
              <h4 className="text-white font-semibold mb-4">Rechtliches</h4>
              <nav className="flex flex-col gap-2">
                <Link
                  to={createPageUrl('Impressum')}
                  className="text-gray-400 text-sm hover:text-[#c9a962] transition-colors"
                >
                  Impressum
                </Link>
                <Link
                  to={createPageUrl('Datenschutz')}
                  className="text-gray-400 text-sm hover:text-[#c9a962] transition-colors"
                >
                  Datenschutzerklärung
                </Link>
              </nav>
            </div>
          </div>

          <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm">
              © {new Date().getFullYear()} ELMA DACH. Alle Rechte vorbehalten.
            </p>
            <div className="flex gap-6">
              <Link
                to={createPageUrl('Impressum')}
                className="text-gray-500 text-sm hover:text-[#c9a962] transition-colors"
              >
                Impressum
              </Link>
              <Link
                to={createPageUrl('Datenschutz')}
                className="text-gray-500 text-sm hover:text-[#c9a962] transition-colors"
              >
                Datenschutz
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
