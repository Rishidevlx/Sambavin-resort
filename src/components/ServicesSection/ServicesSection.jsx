import UseAnimations from 'react-useanimations';
import camera from 'react-useanimations/lib/camera';
import SectionHeading from '../SectionHeading/SectionHeading';
import RotatingText from '../RotatingText/RotatingText';
import CircularText from '../CircularText/CircularText';
import ScrollStack, { ScrollStackItem } from '../ScrollStack/ScrollStack';
import videoProductionImg from '../../assets/services/video-productions.png';
import photographyImg from '../../assets/services/photography.png';
import podcastImg from '../../assets/services/podcast.png';
import videoEditingImg from '../../assets/services/video-editing.png';
import studioImg from '../../assets/services/studio.png';

const SERVICES = [
  {
    title: 'Video Production',
    line: 'End-to-end cinema-grade filming for stories that move.',
    image: videoProductionImg,
  },
  {
    title: 'Photography',
    line: 'Editorial portraits, product shoots, and studio campaigns.',
    image: photographyImg,
  },
  {
    title: 'Podcast Production',
    line: 'Multi-cam 4K video and broadcast-ready audio recording.',
    image: podcastImg,
  },
  {
    title: 'Video Editing & Post-Production',
    line: 'Sharp pacing, color grading, and motion graphics.',
    image: videoEditingImg,
  },
  {
    title: 'Studio Rental',
    line: 'Acoustically treated sets, lighting rigs, and cyclorama walls.',
    image: studioImg,
  },
];

/**
 * Our Services section:
 * - Left: sticky SectionHeading, RotatingText headline, and yellow CircularText badge
 * - Right: ScrollStack of 5 service cards
 */
const ServicesSection = () => {
  return (
    <section
      id="work"
      className="relative w-full bg-black px-6 py-20 text-[#FAFAFA] sm:px-10 sm:py-28 md:px-14"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 pt-6 sm:pt-10 lg:grid-cols-12 lg:gap-12">
        {/* Left: Sticky Heading + RotatingText + Yellow CircularText */}
        <div className="lg:col-span-4">
          <div className="flex flex-col items-start lg:sticky lg:top-44">
            <SectionHeading text="What We Do" />

            <h2 className="mt-12 flex flex-wrap items-center gap-x-3 gap-y-2 text-3xl leading-tight font-semibold tracking-tight text-[#FAFAFA] sm:text-5xl">
              <span>OUR</span>
              <RotatingText
                texts={['SERVICES', 'STUDIO', 'CRAFT']}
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

            <div className="mt-10">
              <CircularText
                text="YFP*CREATIVE*SPACE*"
                onHover="speedUp"
                direction="clockwise"
                spinDuration={18}
                size={160}
                fontSize={15}
                fontWeight={900}
                color="#FACC15"
                draggable
                hoverTilt={15}
              >
                <a
                  href="#showcase"
                  aria-label="Explore Featured Work"
                  className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#FACC15]/40 transition-colors hover:bg-[#FACC15]/15"
                >
                  <UseAnimations
                    animation={camera}
                    size={32}
                    strokeColor="#FACC15"
                    autoplay
                    loop
                  />
                </a>
              </CircularText>
            </div>
          </div>
        </div>

        {/* Right: ScrollStack */}
        <div className="lg:col-span-8 lg:mt-24">
          <ScrollStack
            useWindowScroll={true}
            itemDistance={72}
            itemStackDistance={18}
            stackPosition="28%"
            itemScale={0.04}
            baseScale={0.86}
            dimAmount={0.25}
            holdDistance={160}
            smoothScroll={true}
          >
            {SERVICES.map(service => (
              <ScrollStackItem
                key={service.title}
                itemClassName="!h-[19rem] sm:!h-[22rem] !p-0 overflow-hidden border border-white/10 !bg-zinc-900 !shadow-[0_28px_60px_-12px_rgba(0,0,0,0.95)]"
              >
                <img
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                  <h3 className="text-2xl font-medium tracking-tight text-[#FAFAFA] sm:text-3xl">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm text-zinc-300 sm:text-base">
                    {service.line}
                  </p>
                </div>
              </ScrollStackItem>
            ))}
          </ScrollStack>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
