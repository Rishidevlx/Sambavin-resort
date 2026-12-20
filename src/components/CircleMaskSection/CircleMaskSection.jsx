import ScrollExpand from '../ScrollExpand/ScrollExpand';
import aboutImage from '../../assets/background/about.png';

/**
 * Circle mask scroll-reveal section directly below the Hero section.
 */
const CircleMaskSection = () => {
  return (
    <section aria-label="Studio Showcase" className="relative w-full bg-black">
      <ScrollExpand
        src={aboutImage}
        alt="YFP Creative Space"
        maskShape="circle"
        scrollHint="Scroll ↓"
        mediaZoom={1.12}
        scrollDistance={1.1}
        holdDistance={0.3}
        smoothing={0.12}
        overlayScrim={0.35}
        useWindowScroll={true}
      />
    </section>
  );
};

export default CircleMaskSection;
