import { useState } from 'react';
import SectionHeading from '../SectionHeading/SectionHeading';
import RotatingText from '../RotatingText/RotatingText';
import AccordionGallery from '../AccordionGallery/AccordionGallery';
import ScrollVelocity from '../ScrollVelocity/ScrollVelocity';

const GALLERY_ITEMS = [
  {
    image:
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=900&q=80',
    label: 'Deluxe King Suite',
    link: '#contact',
  },
  {
    image:
      'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=900&q=80',
    label: 'Executive Resort Room',
    link: '#contact',
  },
  {
    image:
      'https://images.unsplash.com/photo-1595576508898-0ad5c879a061?auto=format&fit=crop&w=900&q=80',
    label: 'Cozy Homestay Bedroom',
    link: '#contact',
  },
  {
    image:
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=80',
    label: 'Serviced Apartment Living',
    link: '#contact',
  },
  {
    image:
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=900&q=80',
    label: 'Penthouse Studio',
    link: '#contact',
  },
];

const ROOM_SLIDES = [
  {
    title: 'Luxury Poolside Resort',
    category: 'Resorts',
    image:
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Serene Mountain Homestay',
    category: 'Homestays',
    image:
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Modern Serviced Apartment',
    category: 'Serviced Apartments',
    image:
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Boutique Garden Suite',
    category: 'Resorts',
    image:
      'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Cozy Heritage Villa',
    category: 'Homestays',
    image:
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80',
  },
];

/**
 * Dark-themed centered carousel showcasing resorts, homestays, and serviced apartments.
 */
const RoomsCarouselSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const count = ROOM_SLIDES.length;

  const prevSlide = () => setActiveIndex(prev => (prev - 1 + count) % count);
  const nextSlide = () => setActiveIndex(prev => (prev + 1) % count);

  const getOffset = index => {
    let diff = index - activeIndex;
    if (diff > count / 2) diff -= count;
    if (diff < -count / 2) diff += count;
    return diff;
  };

  return (
    <section
      id="work"
      className="relative w-full overflow-hidden bg-black px-6 py-24 text-[#FAFAFA] sm:px-10 sm:py-32 md:px-14"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading text="Our Stays" />

        <div className="mt-10 text-center sm:mt-14">
          <h2 className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 font-sans text-3xl leading-[1.15] font-medium tracking-normal text-[#FAFAFA] sm:text-4xl md:text-5xl">
            <span>Explore Our</span>
            <RotatingText
              texts={['Spaces', 'Resorts', 'Homestays', 'Apartments']}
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
          <p className="mx-auto mt-4 max-w-xl font-sans text-sm text-zinc-400 sm:text-base">
            Handpicked resorts, homestays, and serviced apartments designed for unforgettable stays.
          </p>
        </div>

        {/* Carousel Stage */}
        <div className="relative mx-auto mt-12 flex h-[340px] max-w-6xl items-center justify-center px-14 sm:h-[420px] sm:px-20">
          {ROOM_SLIDES.map((slide, index) => {
            const offset = getOffset(index);
            const isCenter = offset === 0;
            const isAdjacent = Math.abs(offset) === 1;
            const isVisible = Math.abs(offset) <= 1;

            return (
              <div
                key={slide.title}
                onClick={() => setActiveIndex(index)}
                aria-hidden={!isVisible}
                className="absolute w-[68%] max-w-[320px] cursor-pointer transition-all duration-500 ease-out sm:w-[30%] sm:max-w-[340px]"
                style={{
                  transform: `translateX(${offset * 108}%) scale(${isCenter ? 1 : isAdjacent ? 0.85 : 0.68})`,
                  opacity: isCenter ? 1 : isAdjacent ? 0.72 : 0,
                  zIndex: isCenter ? 20 : isAdjacent ? 10 : 0,
                  pointerEvents: isVisible ? 'auto' : 'none',
                }}
              >
                <div className="overflow-hidden rounded-2xl border border-white/10 bg-zinc-900 shadow-2xl">
                  <img
                    src={slide.image}
                    alt={slide.title}
                    className="aspect-[4/3] w-full object-cover"
                    loading="lazy"
                  />
                  <div className="flex items-center justify-between px-5 py-4">
                    <div>
                      <p className="text-[11px] font-medium tracking-[0.2em] text-[#FACC15] uppercase">
                        {slide.category}
                      </p>
                      <h3 className="mt-1 text-base font-semibold text-[#FAFAFA] sm:text-lg">
                        {slide.title}
                      </h3>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Previous / Next Controls */}
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous slide"
            className="absolute left-1 z-30 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-zinc-900/90 text-sm text-white/80 backdrop-blur-md transition hover:border-[#FACC15] hover:text-[#FACC15] sm:left-4 sm:h-10 sm:w-10"
          >
            &lsaquo;
          </button>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next slide"
            className="absolute right-1 z-30 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-zinc-900/90 text-sm text-white/80 backdrop-blur-md transition hover:border-[#FACC15] hover:text-[#FACC15] sm:right-4 sm:h-10 sm:w-10"
          >
            &rsaquo;
          </button>
        </div>

        {/* Dots & Counter */}
        <div className="mt-8 flex flex-col items-center gap-3">
          <div className="flex items-center gap-2">
            {ROOM_SLIDES.map((slide, index) => {
              const active = index === activeIndex;
              return (
                <button
                  key={slide.title}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Go to slide ${index + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    active ? 'w-7 bg-[#FACC15]' : 'w-2 bg-zinc-600 hover:bg-zinc-400'
                  }`}
                />
              );
            })}
          </div>
          <p className="text-xs tracking-[0.2em] text-zinc-400 uppercase">
            Slide {activeIndex + 1} of {count}
          </p>
        </div>

        {/* Scroll Velocity Band */}
        <div className="my-16 sm:my-20">
          <ScrollVelocity
            texts={['Shambhavi Holiday Inn', 'Resorts Homestays Serviced Apartments']}
            velocity={80}
            skewWithVelocity={12}
            scaleWithVelocity={0.14}
            outlineAlternate={true}
            draggable={true}
            fontSize="clamp(2.25rem, 5vw, 4.5rem)"
            fontWeight={700}
            className="font-sans tracking-tight"
          />
        </div>

        {/* 5-Image Accordion Gallery */}
        <div>
          <AccordionGallery
            items={GALLERY_ITEMS}
            defaultIndex={2}
            expandRatio={0.52}
            trigger="hover"
            overlayColor="#0b0b0c"
            accentColor="#FACC15"
          />
        </div>
      </div>
    </section>
  );
};

export default RoomsCarouselSection;
