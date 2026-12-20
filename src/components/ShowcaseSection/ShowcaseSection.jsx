import SectionHeading from '../SectionHeading/SectionHeading';
import GridMotion from '../GridMotion/GridMotion';

const GRID_ITEMS = [
  'https://images.unsplash.com/photo-1579632652768-6cb9dcf85912?w=640&q=75&auto=format&fit=crop',
  'Video Production',
  'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=640&q=75&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=640&q=75&auto=format&fit=crop',
  'Podcast Suites',
  'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=640&q=75&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1585670210693-e7fdd16b142e?w=640&q=75&auto=format&fit=crop',
  'Studio Rental',
  'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=640&q=75&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=640&q=75&auto=format&fit=crop',
  'Color & Sound',
  'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=640&q=75&auto=format&fit=crop',
];

/**
 * Showcase section below Services featuring the React Bits GridMotion wall.
 */
const ShowcaseSection = () => {
  return (
    <section
      id="showcase"
      className="relative w-full bg-black px-6 py-20 text-[#FAFAFA] sm:px-10 sm:py-28 md:px-14"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading text="Featured Work" />
      </div>

      <div className="relative mt-10 h-[520px] w-full sm:mt-12 sm:h-[620px]">
        <GridMotion
          items={GRID_ITEMS}
          rows={4}
          aspectRatio={1.33}
          gap={16}
          radius={14}
          angle={-12}
          tilt={0}
          speed={24}
          direction="alternate"
          parallax={0.5}
          spotlight={0.6}
          dim={0.35}
          fade={0.5}
          grayscale={false}
          theme="dark"
        />
      </div>
    </section>
  );
};

export default ShowcaseSection;
