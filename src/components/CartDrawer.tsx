import { useCart } from '@/context/CartContext';
import { ShoppingBag, X, Plus, Minus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const CartDrawer = () => {
  const { items, isOpen, setIsOpen, total, removeFromCart, updateQuantity } = useCart();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 z-50 h-full w-full max-w-md bg-card border-l border-border flex flex-col"
          >
            <div className="flex items-center justify-between p-6 border-b border-border">
              <h2 className="font-display text-xl tracking-wide">Your Bag</h2>
              <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-secondary rounded-sm transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            {items.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center gap-4 p-6">
                <ShoppingBag className="w-12 h-12 text-muted-foreground" />
                <p className="text-muted-foreground">Your bag is empty</p>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                  {items.map(item => (
                    <div key={item.product.id} className="flex gap-4">
                      <div className="w-20 h-20 bg-secondary rounded-sm flex items-center justify-center shrink-0">
                        <span className="text-xs text-muted-foreground font-body">{item.product.category}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-display text-sm truncate">{item.product.name}</h3>
                        <p className="text-primary font-body font-semibold mt-1">${item.product.price}</p>
                        <div className="flex items-center gap-3 mt-2">
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                            className="p-1 hover:bg-secondary rounded-sm transition-colors"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-sm font-body w-6 text-center">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                            className="p-1 hover:bg-secondary rounded-sm transition-colors"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                          <button
                            onClick={() => removeFromCart(item.product.id)}
                            className="ml-auto text-xs text-muted-foreground hover:text-foreground transition-colors font-body"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="p-6 border-t border-border space-y-4">
                  <div className="flex justify-between font-display text-lg">
                    <span>Total</span>
                    <span className="text-gold-gradient">${total.toFixed(2)}</span>
                  </div>
                  <p className="text-center text-xs text-muted-foreground font-body pb-2">
                    This store is a live portfolio demo by{' '}
                    <span className="text-primary">Harael Major Web Design</span>
                  </p>
                  <button
                    onClick={() => {
                      setIsOpen(false);
                      setTimeout(() => {
                        document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
                      }, 300);
                    }}
                    className="w-full py-4 bg-gold-gradient text-primary-foreground font-body font-semibold tracking-wider uppercase text-sm rounded-sm hover:opacity-90 transition-opacity"
                  >
                    Book a Website Like This →
                  </button>
                  <p className="text-center text-xs text-muted-foreground font-body">Free shipping on orders over $200</p>
                </div>
              </>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
