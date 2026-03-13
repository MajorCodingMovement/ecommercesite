import { motion } from 'framer-motion';
import { TextEffect } from '@/components/ui/text-effect';
import circuitBg from '@/assets/circuit-bg.png';

const stats = [
  { value: '47', label: 'Quality Checks' },
  { value: '24K', label: 'Gold Accents' },
  { value: '10mm', label: 'Beryllium Drivers' },
];

const StorySection = () => {
  return (
    <section id="story" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-0">
        <img src={circuitBg} alt="" className="w-full h-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/70 sm:from-background sm:via-background/80 sm:to-background/40" />
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-xl"
        >
          <p className="text-primary font-body text-sm tracking-[0.3em] uppercase mb-4">Our Craft</p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl mb-6 leading-tight">
            Where Precision <br />Meets <TextEffect per="char" preset="blur" className="italic text-gold-gradient">Obsession</TextEffect>
          </h2>
          <p className="text-muted-foreground font-body text-base sm:text-lg leading-relaxed mb-8">
            Each AETHER piece undergoes 47 individual quality checks. From hand-polished 24K gold accents to custom-tuned 10mm beryllium drivers — we obsess over every detail so you never have to.
          </p>
          <div className="flex flex-wrap gap-6 sm:gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
              >
                <p className="font-display text-2xl sm:text-3xl text-gold-gradient">
                  {stat.value}
                </p>
                <p className="text-xs text-muted-foreground font-body tracking-wider uppercase mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default StorySection;
