import { useEffect, useRef, useState } from 'react';
import CircularGallery from '../CircularGallery/CircularGallery';
import ShinyText from '../ShinyText/ShinyText';
import RotatingText from '../RotatingText/RotatingText';

const GALLERY_ITEMS = [
  {
    image: 'https://images.unsplash.com/photo-1579632652768-6cb9dcf85912?auto=format&fit=crop&w=900&q=80',
    description: 'Cinema-grade video production',
    alt: 'Video Production',
  },
  {
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=80',
    description: 'Editorial & studio photography',
    alt: 'Studio Photography',
  },
  {
    image: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=900&q=80',
    description: '4K multi-cam podcast suites',
    alt: 'Podcast Production',
  },
  {
    image: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=900&q=80',
    description: 'Color grading & post-production',
    alt: 'Video Editing',
  },
  {
    image: 'https://images.unsplash.com/photo-1585670210693-e7fdd16b142e?auto=format&fit=crop&w=900&q=80',
    description: 'Acoustically treated studio sets',
    alt: 'Studio Rental',
  },
  {
    image: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=900&q=80',
    description: 'Broadcast audio & sound design',
    alt: 'Audio Recording',
  },
  {
    image: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=900&q=80',
    description: 'Commercial & brand campaigns',
    alt: 'Commercial Films',
  },
  {
    image: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=900&q=80',
    description: 'Narrative & documentary filmmaking',
    alt: 'Filmmaking',
  },
  {
    image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=900&q=80',
    description: 'Corporate & leadership storytelling',
    alt: 'Brand Videos',
  },
  {
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=900&q=80',
    description: 'Social-first reels & short-form',
    alt: 'Content Creation',
  },
  {
    image: 'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?auto=format&fit=crop&w=900&q=80',
    description: 'Multi-angle interview setups',
    alt: 'Talk Show Production',
  },
  {
    image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=900&q=80',
    description: 'Dedicated creative atmosphere',
    alt: 'YFP Creative Space',
  },
];

/**
 * GallerySection matching the reference 320vh sticky CircularGallery layout
 * with 12 scroll-driven cards.
 */
export default function GallerySection() {
  const sectionRef = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const section = sectionRef.current;
          if (section) {
            const rect = section.getBoundingClientRect();
            const trackDistance = section.offsetHeight - window.innerHeight;
            if (trackDistance > 0) {
              const scrolled = -rect.top;
              const p = Math.min(1, Math.max(0, scrolled / trackDistance));
              setProgress(p);
            }
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="relative h-[320vh] w-full bg-black selection:bg-[#FACC15] selection:text-black"
    >
      <div className="sticky top-0 z-20 flex h-screen w-full flex-col justify-start overflow-hidden pt-6 pb-4 sm:pt-8">
        <div className="mx-auto mb-2 max-w-[1440px] shrink-0 px-6 text-center sm:mb-4 sm:px-10">
          <div className="mb-3 inline-flex items-center justify-center space-x-3">
            <span className="h-[1px] w-8 bg-white/30" />
            <ShinyText
              text="Visual Showcase"
              color="#a1a1aa"
              shineColor="#ffffff"
              speed={2.5}
              shineWidth={40}
              softness={0.8}
              trigger="loop"
              className="text-xs font-medium tracking-[0.32em] uppercase sm:text-sm"
            />
            <span className="h-[1px] w-8 bg-white/30" />
          </div>

          <h2 className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-3xl leading-[1.1] font-semibold tracking-tight text-[#FAFAFA] uppercase sm:text-5xl">
            <span>STUDIO</span>
            <RotatingText
              texts={['GALLERY', 'FRAMES', 'MOMENTS']}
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
          </h2>
        </div>

        <div className="relative min-h-0 w-full flex-1">
          <CircularGallery
            items={GALLERY_ITEMS}
            externalProgress={progress}
            bend={3}
            textColor="#FFFFFF"
            borderRadius={0.06}
            scrollEase={0.06}
            scrollSpeed={1.8}
            itemSize={1.15}
            itemAspect={0.78}
            gap={0.3}
            wave={0.8}
            shadow={0.35}
            autoScroll={0}
            openOnClick={true}
            showTitles={false}
            font="500 16px 'Geist', sans-serif"
          />
        </div>
      </div>
    </section>
  );
}
