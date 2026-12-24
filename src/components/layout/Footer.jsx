import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, ChevronDown, Instagram, Youtube, Linkedin, Phone } from 'lucide-react';
import { BrandLogo } from '../common/BrandLogo';
import { Container } from '../common/Container';
import { brandConfig } from '../../config/brand.config';
import { navigationConfig } from '../../config/navigation.config';
import { useStore } from '../../context/StoreContext';

export function Footer() {
  const [email, setEmail] = useState('');
  const [openGroup, setOpenGroup] = useState('SHOP');
  const { showToast } = useStore();

  const handleNewsletter = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    showToast('Subscribed to COLOR NOVA updates (Demo)');
    setEmail('');
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#101426] text-white relative">
      {/* Subtle 2px Color Nova Gradient Top Accent */}
      <div className="h-[2px] w-full bg-gradient-brand" aria-hidden="true" />

      <Container className="pt-16 pb-10">
        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Left: COLOR NOVA Logo + Tagline */}
          <div className="lg:col-span-4 space-y-4">
            <BrandLogo inverted />
            <p className="font-display uppercase tracking-wider text-xl text-gradient-brand block w-fit">
              {brandConfig.tagline}
            </p>
            <p className="text-sm text-[#98A2B3] max-w-xs leading-relaxed">
              {brandConfig.subTagline}
            </p>
          </div>

          {/* Middle: SHOP / SUPPORT / ABOUT (Collapsible on Mobile) */}
          <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
            {navigationConfig.footerGroups.map((group) => {
              const isOpen = openGroup === group.title;
              return (
                <div
                  key={group.title}
                  className="border-b border-white/10 sm:border-none pb-3 sm:pb-0"
                >
                  <button
                    type="button"
                    onClick={() => setOpenGroup(isOpen ? '' : group.title)}
                    className="w-full sm:pointer-events-none flex items-center justify-between text-left font-mono-spec text-xs uppercase tracking-[0.2em] text-white mb-2 sm:mb-4"
                  >
                    <span>{group.title}</span>
                    <ChevronDown
                      className={`w-4 h-4 sm:hidden transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <ul
                    className={`space-y-2.5 text-sm text-[#98A2B3] ${
                      isOpen ? 'block' : 'hidden sm:block'
                    }`}
                  >
                    {group.links.map((link) => (
                      <li key={`${group.title}-${link.label}`}>
                        <Link
                          to={link.path}
                          className="hover:text-[#00C6F7] transition-colors"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          {/* Right: Newsletter + Social Icons */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="font-mono-spec text-xs uppercase tracking-[0.2em] text-white">
              Join Our Newsletter
            </h3>
            <p className="text-sm text-[#98A2B3]">
              Get exclusive updates &amp; offers.
            </p>
            <form
              onSubmit={handleNewsletter}
              className="flex items-center bg-white rounded-full p-1 focus-within:ring-2 focus-within:ring-[#6B35DB]"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="flex-1 min-w-0 px-4 py-2 bg-transparent text-xs sm:text-sm text-[#101426] placeholder:text-[#667085] focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Subscribe to newsletter"
                className="w-10 h-9 rounded-full btn-brand-primary font-bold flex items-center justify-center shrink-0"
              >
                →
              </button>
            </form>

            <div className="flex items-center gap-3 pt-2">
              <a
                href="#instagram"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#E600A9] text-white flex items-center justify-center transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#youtube"
                aria-label="YouTube"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#FF3D57] text-white flex items-center justify-center transition-colors"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href="#linkedin"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#087CF0] text-white flex items-center justify-center transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal + Credits + Scroll-to-Top */}
        <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-[#98A2B3]">
          <div className="flex flex-col gap-2">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <span>
                Copyright © {brandConfig.legal.copyrightYear} {brandConfig.name}.
              </span>
              <Link to="/about#policies" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link to="/about#policies" className="hover:text-white transition-colors">
                Terms &amp; Conditions
              </Link>
            </div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[#98A2B3]">
              <span>
                Designed &amp; Developed by{' '}
                <a
                  href="https://www.futuremindstudio.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-[#00C6F7] font-medium transition-colors"
                >
                  FutureMindstudio
                </a>
              </span>
              <span className="text-white/25" aria-hidden="true">|</span>
              <a
                href="tel:+919894389653"
                className="inline-flex items-center gap-1.5 text-white/90 hover:text-[#00C6F7] transition-colors"
                aria-label="Call FutureMindstudio at 98943 89653"
              >
                <Phone className="w-3 h-3" />
                <span>98943 89653</span>
              </a>
            </div>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/15 hover:border-[#6B35DB] text-white/80 hover:text-white transition-colors text-xs"
            aria-label="Scroll to top"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </Container>
    </footer>
  );
}
