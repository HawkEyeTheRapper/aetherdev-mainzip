import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const navItems = [
  { name: 'Origin', href: '#hero' },
  { name: 'The Branches', href: '#branches' },
  { name: 'Mixtape Sessions', href: '#mixtapes' },
  { name: 'AetherAtlas', href: '#atlas' },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#0f0f0f] text-[#f9f9f9] selection:bg-orange-500/30 selection:text-orange-100">
      <div className="noise-overlay" />
      
      {/* Navigation */}
      <nav 
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          isScrolled ? 'bg-[#0f0f0f]/80 backdrop-blur-md border-b border-white/5 py-4' : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          <a href="#hero" className="font-heading font-bold text-xl tracking-widest text-white/90 hover:text-orange-500 transition-colors">
            AETHER<span className="text-orange-500">DEV</span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex gap-8">
            {navItems.map((item) => (
              <a 
                key={item.name} 
                href={item.href}
                className="text-sm font-mono tracking-wider text-white/60 hover:text-white transition-colors"
              >
                {item.name}
              </a>
            ))}
          </div>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden text-white/80"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-30 bg-[#0f0f0f] pt-24 px-6"
          >
            <div className="flex flex-col gap-8">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-heading text-3xl tracking-wider text-white/80"
                >
                  {item.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main>{children}</main>

      {/* Footer */}
      <footer className="border-t border-white/5 bg-[#0a0a0a] py-12 text-center mt-24 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-orange-500/20 to-transparent" />
        <div className="max-w-7xl mx-auto px-6 flex flex-col items-center gap-6">
          <h2 className="font-heading text-2xl tracking-widest text-white/40">
            AETHER<span className="text-orange-500/40">DEV</span>
          </h2>
          <p className="font-mono text-xs text-white/30 tracking-widest">
            THE FIVE BRANCHES ECOSYSTEM
          </p>
          <div className="w-12 h-px bg-white/10" />
          <p className="text-sm text-white/20 font-sans">
            &copy; {new Date().getFullYear()} Reincarnated To Resist. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
