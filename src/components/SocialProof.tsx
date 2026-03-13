import { Star } from 'lucide-react';
import { InView } from '@/components/ui/in-view';

const pressLogos = ['WIRED', 'The Verge', 'Forbes', 'TechCrunch', 'GQ'];

const SocialProof = () => {
  return (
    <section className="border-y border-border bg-card/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <InView
          variants={{
            hidden: { opacity: 0, y: 16 },
            visible: { opacity: 1, y: 0 },
          }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Rating */}
            <div className="flex items-center gap-3">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>
              <span className="font-body text-sm text-muted-foreground">
                <span className="text-foreground font-semibold">4.9</span> from 12,400+ reviews
              </span>
            </div>

            {/* Divider */}
            <div className="hidden md:block w-px h-8 bg-border" />

            {/* Press */}
            <div className="flex items-center gap-6 sm:gap-8 overflow-x-auto [&::-webkit-scrollbar]:hidden scroll-smooth snap-x snap-mandatory pb-1">
              <span className="text-xs text-muted-foreground font-body tracking-wider uppercase shrink-0">As seen in</span>
              {pressLogos.map(logo => (
                <span key={logo} className="font-display text-sm sm:text-base text-muted-foreground/60 tracking-wider shrink-0 snap-start">
                  {logo}
                </span>
              ))}
            </div>
          </div>
        </InView>
      </div>
    </section>
  );
};

export default SocialProof;
