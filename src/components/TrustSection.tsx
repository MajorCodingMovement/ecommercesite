import { motion } from 'framer-motion';
import { Truck, RotateCcw, Shield, Headphones } from 'lucide-react';

const trustItems = [
  { icon: Truck, title: 'Free Shipping', desc: 'Complimentary on orders $200+' },
  { icon: RotateCcw, title: '30-Day Returns', desc: 'No questions asked' },
  { icon: Shield, title: '2-Year Warranty', desc: 'Full coverage guaranteed' },
  { icon: Headphones, title: '24/7 Support', desc: 'Expert audio concierge' },
];

const TrustSection = () => {
  return (
    <section id="trust" className="py-20 border-y border-border bg-card/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {trustItems.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              className="text-center space-y-3"
            >
              <div className="inline-flex p-3 rounded-sm bg-secondary min-w-[44px] min-h-[44px] items-center justify-center">
                <item.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-display text-sm sm:text-base">{item.title}</h3>
              <p className="text-xs sm:text-sm text-muted-foreground font-body">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustSection;
