import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '@/context/CartContext';
import { ShoppingBag, Menu, X } from 'lucide-react';

const StickyNav = () => {
  const { count, toggleCart } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${scrolled ? 'bg-background/95 backdrop-blur-md border-b border-border' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <a href="/" className="font-display text-xl sm:text-2xl tracking-[0.2em] text-gold-gradient">
            AETHER
          </a>

          <div className="hidden md:flex items-center gap-8 font-body text-sm tracking-wider">
            <a href="#products" className="text-muted-foreground hover:text-foreground transition-colors">Shop</a>
            <a href="#story" className="text-muted-foreground hover:text-foreground transition-colors">Story</a>
            <a href="#trust" className="text-muted-foreground hover:text-foreground transition-colors">Support</a>
            <button
              onClick={() => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-4 py-2 bg-gold-gradient text-primary-foreground font-body text-sm font-semibold tracking-wider uppercase rounded-sm hover:opacity-90 transition-opacity"
            >
              Book Now
            </button>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={toggleCart}
              className="relative p-2 hover:bg-secondary rounded-sm transition-colors"
            >
              <ShoppingBag className="w-5 h-5" />
              {count > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-primary-foreground text-[10px] font-body font-bold rounded-full flex items-center justify-center">
                  {count}
                </span>
              )}
            </button>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 hover:bg-secondary rounded-sm transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="md:hidden overflow-hidden bg-card border-t border-border"
          >
            <div className="px-4 py-6 space-y-4 font-body">
              {[
                { label: 'Shop', href: '#products' },
                { label: 'Story', href: '#story' },
                { label: 'Support', href: '#trust' },
              ].map(({ label, href }, i) => (
                <motion.a
                  key={label}
                  href={href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 }}
                  className="block text-sm tracking-wider text-muted-foreground hover:text-foreground"
                  onClick={() => setMobileOpen(false)}
                >
                  {label}
                </motion.a>
              ))}
              <motion.div
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 3 * 0.07 }}
              >
                <button
                  onClick={() => {
                    setMobileOpen(false);
                    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="w-full py-3 px-4 bg-gold-gradient text-primary-foreground font-body text-sm font-semibold tracking-wider uppercase rounded-sm hover:opacity-90 transition-opacity text-center"
                >
                  Book Now
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default StickyNav;
