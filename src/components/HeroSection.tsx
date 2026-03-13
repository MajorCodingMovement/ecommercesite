import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { TextEffect } from '@/components/ui/text-effect';
import { useCart } from '@/context/CartContext';
import { products } from '@/data/products';
import heroImage from '@/assets/hero-product.png';

const HeroSection = () => {
  const { addToCart } = useCart();
  const flagship = products[0];
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0px', '80px']);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen min-h-[100svh] flex items-center overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-background">
        <div className="absolute inset-0 bg-gradient-to-b from-background/0 via-background/40 to-background z-10" />
        <motion.div style={{ y: backgroundY }} className="w-full h-full">
          <img
            src={heroImage}
            alt="AETHER Pro Elite earbuds floating in dramatic lighting"
            className="w-full h-full object-cover opacity-70"
          />
        </motion.div>
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-24 pb-16">
        <div className="max-w-2xl">
          <TextEffect
            per="char"
            preset="fade"
            className="text-primary font-body text-sm tracking-[0.3em] uppercase mb-4"
          >
            Introducing
          </TextEffect>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="font-display text-[clamp(2.4rem,8vw,4.5rem)] sm:text-5xl sm:text-6xl lg:text-7xl leading-[1.1] mb-6"
          >
            Sound, <br />
            <span className="text-gold-gradient italic">Refined.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="text-muted-foreground font-body text-lg sm:text-xl max-w-lg mb-8 leading-relaxed"
          >
            Studio-grade audio meets obsidian elegance. The AETHER Pro Elite redefines what wireless sound can be.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <button
              onClick={() => addToCart(flagship)}
              className="w-full sm:w-auto px-8 py-4 bg-gold-gradient text-primary-foreground font-body font-semibold tracking-wider uppercase text-sm rounded-sm hover:opacity-90 transition-opacity glow-gold"
            >
              Shop Now — ${flagship.price}
            </button>
            <a
              href="#products"
              className="w-full sm:w-auto px-8 py-4 border border-border text-foreground font-body font-medium tracking-wider uppercase text-sm rounded-sm hover:bg-secondary transition-colors text-center"
            >
              Explore Collection
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
