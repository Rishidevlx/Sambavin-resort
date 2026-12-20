import { useCallback, useEffect, useRef, useState } from 'react';
import preloaderGif from '../../assets/preloader/preloader.gif';
import brandLogo from '../../assets/logo/Brand-logo.png';
import ShinyText from '../ShinyText/ShinyText';

const GIF_CYCLE_MS = 2800;
const FADE_DURATION_MS = 600;
const LOAD_FALLBACK_MS = 1200;

/**
 * Full-screen preloader displaying the GIF fresh from frame 0 on initial load
 * and on every menu/hash navigation, waiting for one full GIF cycle before
 * revealing the target section.
 */
const Preloader = () => {
  const [fading, setFading] = useState(false);
  const [done, setDone] = useState(false);
  const [runId, setRunId] = useState(1);
  const timersRef = useRef({ fade: 0, remove: 0, scroll: 0, fallback: 0 });
  const cycleStartedRef = useRef(false);

  const clearAllTimers = useCallback(() => {
    window.clearTimeout(timersRef.current.fade);
    window.clearTimeout(timersRef.current.remove);
    window.clearTimeout(timersRef.current.scroll);
    window.clearTimeout(timersRef.current.fallback);
  }, []);

  const scheduleFadeOut = useCallback(() => {
    if (cycleStartedRef.current) return;
    cycleStartedRef.current = true;
    window.clearTimeout(timersRef.current.fallback);

    timersRef.current.fade = window.setTimeout(() => {
      setFading(true);
      document.body.style.overflow = '';
      timersRef.current.remove = window.setTimeout(() => setDone(true), FADE_DURATION_MS);
    }, GIF_CYCLE_MS);
  }, []);

  const startPreloader = useCallback(
    (targetHref = null) => {
      clearAllTimers();
      cycleStartedRef.current = false;
      setDone(false);
      setFading(false);
      setRunId(prev => prev + 1);
      document.body.style.overflow = 'hidden';

      if (targetHref && targetHref.startsWith('#')) {
        timersRef.current.scroll = window.setTimeout(() => {
          const targetEl = document.querySelector(targetHref);
          if (targetEl) {
            targetEl.scrollIntoView({ behavior: 'auto' });
          } else if (targetHref === '#home') {
            window.scrollTo({ top: 0, behavior: 'auto' });
          }
          window.history.replaceState(null, '', targetHref);
        }, 120);
      }

      // Safety fallback in case image onLoad does not fire within LOAD_FALLBACK_MS
      timersRef.current.fallback = window.setTimeout(scheduleFadeOut, LOAD_FALLBACK_MS);
    },
    [clearAllTimers, scheduleFadeOut]
  );

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    timersRef.current.fallback = window.setTimeout(scheduleFadeOut, LOAD_FALLBACK_MS);

    const onHashChange = () => {
      startPreloader();
    };

    const onPreloaderTrigger = event => {
      const href = event?.detail?.href || null;
      startPreloader(href);
    };

    window.addEventListener('hashchange', onHashChange);
    window.addEventListener('preloader:trigger', onPreloaderTrigger);

    return () => {
      window.removeEventListener('hashchange', onHashChange);
      window.removeEventListener('preloader:trigger', onPreloaderTrigger);
      clearAllTimers();
      document.body.style.overflow = '';
    };
  }, [clearAllTimers, scheduleFadeOut, startPreloader]);

  if (done) return null;

  const gifSrc = preloaderGif.startsWith('data:')
    ? preloaderGif
    : `${preloaderGif}${preloaderGif.includes('?') ? '&' : '?'}v=${runId}`;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-white transition-opacity duration-500 ease-out ${
        fading ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <img
        src={brandLogo}
        alt="Shambhavi Holiday Inn Logo"
        className="absolute top-6 left-8 h-12 w-auto object-contain sm:top-7 sm:left-14 sm:h-[88px]"
      />
      <img
        key={runId}
        src={gifSrc}
        onLoad={scheduleFadeOut}
        onError={scheduleFadeOut}
        alt="Loading Shambhavi Holiday Inn"
        className="h-32 w-32 object-contain sm:h-40 sm:w-40"
      />
      <div className="mt-5 flex items-center gap-4">
        <span className="h-px w-8 bg-zinc-300" aria-hidden="true" />
        <ShinyText
          text="Shambhavi Holiday Inn"
          color="#18181b"
          shineColor="#ffffff"
          speed={2.5}
          shineWidth={40}
          softness={0.8}
          trigger="loop"
          className="text-xs font-medium tracking-[0.32em] uppercase sm:text-sm"
        />
        <span className="h-px w-8 bg-zinc-300" aria-hidden="true" />
      </div>
    </div>
  );
};

export default Preloader;
