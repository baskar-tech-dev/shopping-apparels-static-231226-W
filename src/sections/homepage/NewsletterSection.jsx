import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Container } from '../../components/common/Container';
import { RevealSection } from '../../components/common/RevealSection';
import { useStore } from '../../context/StoreContext';

/**
 * SECTION 14: NEWSLETTER & EXCLUSIVE UPDATES
 */
export function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const { showToast } = useStore();

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubscribed(true);
    setEmail('');
    showToast('Subscribed to Color Nova updates (Demo).');
  };

  return (
    <section
      id="newsletter"
      className="py-14 sm:py-20 bg-[#F5F6FA] border-t border-[#E4E7EC]"
    >
      <Container>
        <RevealSection className="max-w-2xl mx-auto text-center space-y-5">
          <span className="font-mono-spec text-[11px] uppercase tracking-[0.22em] text-[#6B35DB] font-bold block">
            STAY CONNECTED
          </span>
          <h2 className="font-sans font-extrabold text-3xl sm:text-4xl leading-[1.08] text-[#101426]">
            Stay Ahead of the Style.
          </h2>
          <p className="text-sm sm:text-base text-[#667085] leading-relaxed">
            Get updates on fresh drops, new collections and exclusive offers.
          </p>

          {subscribed ? (
            <div className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white border border-[#6B35DB]/30 text-sm font-semibold text-[#101426] shadow-xs">
              <CheckCircle2 className="w-4 h-4 text-[#6B35DB]" />
              <span>You&apos;re on the list for Color Nova updates.</span>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="max-w-md mx-auto space-y-2"
            >
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 bg-white rounded-2xl sm:rounded-full p-1.5 border border-[#E4E7EC] focus-within:border-[#6B35DB] focus-within:ring-2 focus-within:ring-[#6B35DB]/20 transition-all shadow-xs">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="Enter your email address"
                  aria-label="Email address"
                  className="flex-1 min-w-0 px-4 py-2.5 bg-transparent text-sm text-[#101426] placeholder:text-[#667085] focus:outline-none"
                />
                <button
                  type="submit"
                  className="btn-brand-primary inline-flex items-center justify-center gap-1.5 px-6 py-2.5 rounded-xl sm:rounded-full text-xs sm:text-sm font-bold shrink-0"
                >
                  <span>Subscribe</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
              {error && (
                <p className="text-xs text-[#E600A9] font-medium" role="alert">
                  {error}
                </p>
              )}
            </form>
          )}

          <p className="text-[11px] text-[#667085]">
            By subscribing, you agree to our{' '}
            <Link to="/about#policies" className="underline hover:text-[#6B35DB]">
              Privacy Policy
            </Link>
            . Unsubscribe anytime.
          </p>
        </RevealSection>
      </Container>
    </section>
  );
}
