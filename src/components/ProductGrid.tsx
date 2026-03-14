import { motion } from 'framer-motion';
import { Star, Eye, ShoppingBag } from 'lucide-react';
import { InView } from '@/components/ui/in-view';
import { useCart } from '@/context/CartContext';
import { products } from '@/data/products';
import type { Product } from '@/data/products';
import { useState } from 'react';

const ProductCard = ({ product, index }: { product: Product; index: number }) => {
  const { addToCart } = useCart();
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileTap={{ scale: 0.98 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="group relative"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image */}
      <div className="relative aspect-square bg-secondary rounded-sm overflow-hidden mb-4">
        <img
          src={product.image}
          alt={product.imageAlt ?? product.name}
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Badge */}
        {product.badge && (
          <div className="absolute top-3 left-3 z-10">
            <span className="px-3 py-1 bg-primary text-primary-foreground text-[10px] font-body font-bold tracking-wider uppercase rounded-sm">
              {product.badge}
            </span>
          </div>
        )}

        {/* Low stock */}
        {product.stock <= 10 && (
          <div className="absolute top-3 right-3 z-10">
            <span className="px-2 py-1 bg-destructive/90 text-destructive-foreground text-[10px] font-body font-bold tracking-wider uppercase rounded-sm">
              Only {product.stock} left
            </span>
          </div>
        )}

        {/* Hover overlay */}
        <motion.div
          initial={false}
          animate={{ opacity: hovered ? 1 : 0 }}
          className="absolute inset-0 bg-background/60 backdrop-blur-sm flex flex-col items-center justify-center z-20"
        >
          <button
            onClick={() => addToCart(product)}
            className="px-6 py-3 bg-gold-gradient text-primary-foreground font-body font-semibold text-sm tracking-wider uppercase rounded-sm hover:opacity-90 transition-opacity flex items-center gap-2"
          >
            <ShoppingBag className="w-4 h-4" />
            Quick Add
          </button>
          <button
            onClick={() => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })}
            className="text-xs font-body text-muted-foreground hover:text-foreground transition-colors tracking-wider uppercase mt-2"
          >
            Build something like this →
          </button>
        </motion.div>

        {/* Mobile-only always-visible quick add bar */}
        <div className="md:hidden absolute bottom-0 left-0 right-0 bg-background/80 backdrop-blur-sm py-3 flex justify-between px-4 z-20">
          <button
            onClick={() => addToCart(product)}
            className="text-xs font-body font-semibold tracking-wider uppercase flex items-center gap-2 text-foreground min-h-[44px]"
          >
            <ShoppingBag className="w-3 h-3" />
            Quick Add
          </button>
          <button
            onClick={() => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })}
            className="text-xs font-body text-muted-foreground tracking-wider uppercase min-h-[44px]"
          >
            Build this →
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-base">{product.name}</h3>
          <div className="flex items-center gap-1 text-muted-foreground">
            <Eye className="w-3 h-3" />
            <span className="text-xs font-body">{product.viewers}</span>
          </div>
        </div>
        <p className="text-sm text-muted-foreground font-body line-clamp-1">{product.description}</p>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="font-body font-semibold text-foreground">${product.price}</span>
            {product.comparePrice && (
              <span className="font-body text-sm text-muted-foreground line-through">${product.comparePrice}</span>
            )}
          </div>
          <div className="flex items-center gap-1">
            <Star className="w-3 h-3 fill-primary text-primary" />
            <span className="text-xs font-body text-muted-foreground">{product.rating} ({product.reviews})</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const ProductGrid = () => {
  return (
    <section id="products" className="py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <InView
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0 },
          }}
          transition={{ duration: 0.5 }}
          viewOptions={{ margin: '0px 0px -80px 0px' }}
        >
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="font-display text-3xl sm:text-4xl mb-3">The Collection</h2>
            <p className="text-muted-foreground font-body max-w-md mx-auto">
              Every piece engineered for those who refuse to compromise on sound or style.
            </p>
          </div>
        </InView>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 sm:gap-8">
          {products.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;
