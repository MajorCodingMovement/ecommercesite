import { useState } from 'react';
import { InView } from '@/components/ui/in-view';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail('');
    }
  };

  return (
    <footer className="border-t border-border bg-card/30">
      {/* Email capture */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <InView
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0 },
          }}
          transition={{ duration: 0.5 }}
        >
          <div className="text-center max-w-lg mx-auto">
            <h2 className="font-display text-2xl sm:text-3xl mb-3">Join the Inner Circle</h2>
            <p className="text-muted-foreground font-body text-sm mb-6">
              Early access to drops, exclusive colorways, and member-only pricing.
            </p>
            {submitted ? (
              <p className="text-primary font-body font-medium">Welcome to the circle. Check your inbox.</p>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2">
                <input
                  id="footer-email"
                  name="email"
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="flex-1 px-4 py-3 bg-secondary border border-border rounded-sm font-body text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                />
                <button
                  type="submit"
                  className="w-full sm:w-auto shrink-0 px-6 py-3 bg-gold-gradient text-primary-foreground font-body font-semibold text-sm tracking-wider uppercase rounded-sm hover:opacity-90 transition-opacity"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </InView>
      </div>

      {/* Bottom */}
      <div className="border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="font-display text-lg tracking-[0.2em] text-gold-gradient">
            AETHER
          </span>
          <div className="flex gap-6 font-body text-xs text-muted-foreground tracking-wider">
            <a href="https://instagram.com/haraelmajor" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">Instagram</a>
            <a href="mailto:haraelwebdesign@gmail.com" className="hover:text-foreground transition-colors">Email</a>
            <a href="tel:+15124344718" className="hover:text-foreground transition-colors">(512) 434-4718</a>
          </div>
          <p className="text-xs text-muted-foreground font-body">© 2026 AETHER Audio. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
