import { useEffect, useRef } from 'react';
import Navbar from '../Navbar/Navbar';
import RotatingText from '../RotatingText/RotatingText';
import heroPoster from '../../assets/hero.png';
import bgVideo from '../../assets/background/bg-vdo.mp4';
import brandLogo from '../../assets/logo/Brand-logo.png';

const PARALLAX_RANGE = 32;
const LERP_FACTOR = 0.08;

/**
 * Full-viewport hero section with background video, dark shade overlay,
 * top Navbar, and centered editorial typography with smooth lerp cursor parallax.
 */
const HeroSection = ({ videoSrc = bgVideo }) => {
  const contentRef = useRef(null);
  const targetRef = useRef({ x: 0, y: 0 });
  const currentRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let rafId = 0;

    const tick = () => {
      const target = targetRef.current;
      const current = currentRef.current;

      current.x += (target.x - current.x) * LERP_FACTOR;
      current.y += (target.y - current.y) * LERP_FACTOR;

      if (contentRef.current) {
        contentRef.current.style.transform = `translate3d(${current.x.toFixed(2)}px, ${current.y.toFixed(2)}px, 0)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handlePointerMove = event => {
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    targetRef.current = {
      x: -nx * PARALLAX_RANGE * 2,
      y: -ny * PARALLAX_RANGE * 2,
    };
  };

  const handlePointerLeave = () => {
    targetRef.current = { x: 0, y: 0 };
  };

  return (
    <section
      id="home"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-zinc-950 text-white"
    >
      {/* Background Video */}
      <video
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        src={videoSrc}
        poster={heroPoster}
        autoPlay
        loop
        muted
        playsInline
        aria-hidden="true"
      />

      {/* Black Shade Overlay Layer */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/75 via-black/55 to-black/80"
        aria-hidden="true"
      />

      {/* Mobile Static Top Logo */}
      <a
        href="#home"
        aria-label="Shambhavi Holiday Inn Home"
        className="absolute top-6 left-8 z-30 md:hidden"
      >
        <img
          src={brandLogo}
          alt="Shambhavi Holiday Inn Logo"
          className="h-12 w-auto object-contain"
        />
      </a>

      {/* Top Navigation */}
      <Navbar />

      {/* Centered Hero Content */}
      <div
        ref={contentRef}
        className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 pt-16 text-center will-change-transform"
      >
        <div className="mb-6 flex items-center gap-4 text-[11px] font-medium tracking-[0.35em] text-white/75 uppercase sm:text-xs">
          <span className="h-px w-8 bg-white/35 sm:w-12" />
          <span>Welcome to Sambavin</span>
          <span className="h-px w-8 bg-white/35 sm:w-12" />
        </div>

        <h1 className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 font-sans text-[46px] leading-[1.12] font-medium tracking-normal text-[#FAFAFA]">
          <span>CURATED</span>
          <RotatingText
            texts={['RESORT', 'HOMESTAY', 'APARTMENT', 'RETREAT']}
            effect="slide"
            direction="up"
            highlight={true}
            highlightColor="#FACC15"
            staggerFrom="last"
            staggerDuration={0.025}
            splitLevelClassName="overflow-hidden pb-0.5 sm:pb-1"
            rotationInterval={2200}
            mainClassName="font-semibold"
          />
          <span className="basis-full">STAYS.</span>
        </h1>

        <p className="mt-6 text-xs font-medium tracking-[0.28em] text-white/80 uppercase sm:text-sm">
          Sambavin Rooms
        </p>
        <p className="mt-2 max-w-md text-xs tracking-[0.16em] text-white/60 uppercase sm:text-sm">
          Resorts, homestays &amp; serviced apartments crafted for comfort
        </p>
      </div>

      {/* Bottom Scroll Indicator */}
      <div className="pointer-events-none absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1.5 text-[10px] tracking-[0.3em] text-white/60 uppercase">
        <span>Scroll</span>
        <svg
          className="h-3.5 w-3.5 animate-bounce text-white/60"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;
