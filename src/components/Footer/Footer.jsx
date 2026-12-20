import { useState } from 'react';
import CurvedInput from '../CurvedInput/CurvedInput';
import brandLogo from '../../assets/logo/Brand-logo.png';
import footerBg from '../../assets/Footer-bg.png';

function WhatsAppIcon({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  );
}

function InstagramIcon({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function LinkedInIcon({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function MapPinIcon({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function ArrowUpIcon({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="m5 12 7-7 7 7" />
      <path d="M12 19V5" />
    </svg>
  );
}

export default function Footer() {
  const [subscribed, setSubscribed] = useState(false);

  const leftNavLinks = [
    { label: 'HOME', href: '#home' },
    { label: 'ABOUT', href: '#about' },
    { label: 'SERVICES', href: '#work' },
    { label: 'GALLERY', href: '#gallery' },
    { label: 'CONTACT', href: '#contact' },
  ];

  const rightExperiences = [
    { label: 'VIDEO PRODUCTION', href: '#work' },
    { label: 'PHOTOGRAPHY', href: '#work' },
    { label: 'PODCAST STUDIO', href: '#work' },
    { label: 'POST-PRODUCTION', href: '#work' },
    { label: 'STUDIO RENTAL', href: '#work' },
  ];

  const handleSubscribe = email => {
    if (!email || !email.includes('@')) {
      return;
    }
    setSubscribed(true);
    setTimeout(() => setSubscribed(false), 5000);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="contact"
      className="relative w-full select-none overflow-hidden border-t border-white/10 bg-[#080808] text-[#E9E9E9]"
    >
      <div
        className="pointer-events-none absolute inset-0 h-full w-full bg-cover bg-center bg-no-repeat opacity-80"
        style={{ backgroundImage: `url(${footerBg})` }}
      />
      <div className="relative overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-20 lg:pt-32">
        {/* Arch SVG */}
        <div className="pointer-events-none absolute inset-0 hidden h-full w-full justify-center lg:flex">
          <svg
            viewBox="0 0 1200 520"
            preserveAspectRatio="none"
            className="h-full w-full max-w-[1360px] opacity-60"
          >
            <line
              x1="600"
              y1="0"
              x2="600"
              y2="84"
              stroke="#FFFFFF"
              strokeWidth="1.2"
              strokeOpacity="0.85"
              strokeLinecap="butt"
            />
            <path
              d="M 230 520 A 370 435 0 0 1 970 520"
              fill="none"
              stroke="url(#footerWhiteArchGradient)"
              strokeWidth="1.2"
            />

            <defs>
              <linearGradient id="footerWhiteArchGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.05" />
                <stop offset="20%" stopColor="#ffffff" stopOpacity="0.35" />
                <stop offset="50%" stopColor="#ffffff" stopOpacity="0.85" />
                <stop offset="80%" stopColor="#ffffff" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="0.05" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="order-2 text-center lg:order-1 lg:col-span-3 lg:text-left">
              <ul className="space-y-4 sm:space-y-5">
                {leftNavLinks.map(item => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="block text-xs font-medium tracking-[0.25em] text-white/60 uppercase transition-colors duration-200 hover:text-white sm:text-[13px]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="order-1 flex flex-col items-center space-y-6 pt-2 text-center sm:pt-4 lg:order-2 lg:col-span-6">
              <div className="flex flex-col items-center">
                <img
                  src={brandLogo}
                  alt="Shambhavi Holiday Inn"
                  className="h-24 w-auto object-contain drop-shadow-md sm:h-28"
                />
              </div>

              <p className="max-w-md text-xs font-medium tracking-[0.22em] text-white/75 uppercase sm:text-sm">
                SIGN UP FOR ALL THE LATEST NEWS AND OFFERS
              </p>

              <div className="mx-auto w-full max-w-[460px] px-2">
                {subscribed ? (
                  <div className="rounded-xl border border-white/40 bg-white/5 px-6 py-3 text-xs tracking-[0.2em] text-white uppercase">
                    ✓ Thank you. You are now subscribed to Shambhavi Holiday Inn dispatches.
                  </div>
                ) : (
                  <CurvedInput
                    placeholder="Enter your email"
                    buttonText="SUBSCRIBE"
                    type="email"
                    theme="dark"
                    bend={24}
                    height={58}
                    width="100%"
                    fontSize={14}
                    backgroundColor="#141212"
                    borderColor="rgba(255, 255, 255, 0.22)"
                    buttonColor="#FACC15"
                    buttonTextColor="#000000"
                    textColor="#FFFFFF"
                    fontFamily="Geist, sans-serif"
                    placeholderColor="rgba(255, 255, 255, 0.4)"
                    onSubmit={handleSubscribe}
                  />
                )}
              </div>
            </div>

            <div className="order-3 text-center lg:col-span-3 lg:text-right">
              <ul className="space-y-4 sm:space-y-5">
                {rightExperiences.map(item => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="block text-xs font-medium tracking-[0.25em] text-white/60 uppercase transition-colors duration-200 hover:text-white sm:text-[13px]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto h-[1px] w-[70%] max-w-5xl bg-white/15" />

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center justify-between space-y-4 px-6 py-9 text-xs tracking-[0.15em] text-white/45 sm:px-10 sm:py-10 md:flex-row md:space-y-0 lg:px-14">
        <div className="flex flex-col items-center space-y-1.5 text-center sm:flex-row sm:space-y-0 sm:space-x-3 sm:text-left">
          <p>© {new Date().getFullYear()} Shambhavi Holiday Inn, All Rights Reserved.</p>
        </div>

        <div className="flex items-center space-x-6 sm:space-x-8">
          <div className="flex items-center space-x-3 text-white/60">
            <span
              aria-label="WhatsApp"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-white/60 transition-colors hover:border-white hover:text-white"
            >
              <WhatsAppIcon className="h-3.5 w-3.5" />
            </span>
            <span
              aria-label="Instagram"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-white/60 transition-colors hover:border-white hover:text-white"
            >
              <InstagramIcon className="h-3.5 w-3.5" />
            </span>
            <span
              aria-label="Studio Location"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-white/60 transition-colors hover:border-white hover:text-white"
            >
              <MapPinIcon className="h-3.5 w-3.5 text-white/70 hover:text-white" />
            </span>
            <span
              aria-label="LinkedIn"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-white/60 transition-colors hover:border-white hover:text-white"
            >
              <LinkedInIcon className="h-3.5 w-3.5" />
            </span>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex cursor-pointer items-center space-x-2 text-[11px] tracking-[0.2em] text-white/60 uppercase transition-colors hover:text-white"
          >
            <span>Back to Top</span>
            <ArrowUpIcon className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
