import { motion } from 'framer-motion';
import { Instagram, Mail, Phone } from 'lucide-react';

const BookingSection = () => {
  return (
    <section id="booking" className="relative border-y border-border overflow-hidden">
      {/* Video background — muted, no sound */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="h-full w-full object-cover"
          aria-hidden
        >
          <source src="/morepics/grok-video-99876b8a-3475-4e20-a845-f349f0bea5bc.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
        {/* Frosted panel + text shadow for readability over video */}
        <div className="max-w-3xl mx-auto rounded-2xl bg-black/30 backdrop-blur-md px-6 sm:px-10 py-10 sm:py-14 [text-shadow:0_1px_3px_rgba(0,0,0,0.8),0_0_24px_rgba(0,0,0,0.4)]">
        {/* Part A — Editorial block */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto text-center mb-16 sm:mb-20"
        >
          <p className="text-primary font-body text-sm tracking-[0.3em] uppercase mb-4">
            Harael Major Web Design
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl leading-tight mb-6">
            This site was built to show you{' '}
            <span className="italic text-gold-gradient">what&apos;s possible.</span>
          </h2>
          <div className="space-y-4 font-body text-muted-foreground text-base sm:text-lg leading-relaxed">
            <p>Custom websites. E-commerce stores. AI chatbots. Mobile apps.</p>
            <div className="w-12 h-px bg-primary mx-auto opacity-40" />
            <p>
              Built mobile-first, shipped fast, and designed to convert —
              exactly like what you&apos;re looking at right now.
            </p>
          </div>
        </motion.div>

        {/* Part B — Simple contact block */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-lg mx-auto text-center space-y-8"
        >
          <div className="space-y-2">
            <p className="text-primary font-body text-sm tracking-[0.3em] uppercase">
              Let&apos;s Build
            </p>
            <h2 className="font-display text-3xl sm:text-4xl italic text-gold-gradient">
              Reach Out.
            </h2>
          </div>

          <div className="flex flex-col items-center gap-5">
            <a
              href="https://instagram.com/haraelmajor"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 font-body text-base text-muted-foreground hover:text-primary transition-colors"
            >
              <Instagram className="w-5 h-5 text-primary shrink-0" />
              @haraelmajor
            </a>
            <a
              href="mailto:haraelwebdesign@gmail.com"
              className="flex items-center gap-3 font-body text-base text-muted-foreground hover:text-primary transition-colors"
            >
              <Mail className="w-5 h-5 text-primary shrink-0" />
              haraelwebdesign@gmail.com
            </a>
            <a
              href="tel:+15124344718"
              className="flex items-center gap-3 font-body text-base text-muted-foreground hover:text-primary transition-colors"
            >
              <Phone className="w-5 h-5 text-primary shrink-0" />
              (512) 434-4718
            </a>
          </div>

          <a
            href="mailto:haraelwebdesign@gmail.com"
            className="inline-block px-10 py-4 bg-gold-gradient text-primary-foreground font-body font-semibold tracking-wider uppercase text-sm rounded-sm hover:opacity-90 transition-opacity"
          >
            Book a Website →
          </a>
        </motion.div>
        </div>
      </div>
    </section>
  );
};

export default BookingSection;
