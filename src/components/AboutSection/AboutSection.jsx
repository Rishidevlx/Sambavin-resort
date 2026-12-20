import SectionHeading from '../SectionHeading/SectionHeading';
import ScrollReveal from '../ScrollReveal/ScrollReveal';
import RotatingText from '../RotatingText/RotatingText';
import CurvedLoop from '../CurvedLoop/CurvedLoop';

/**
 * About Us section with a left-aligned ShinyText heading and
 * large, centered ScrollReveal editorial copy.
 */
const AboutSection = () => {
  return (
    <section
      id="about"
      className="relative w-full bg-[#FAFAFA] px-6 py-28 text-zinc-900 sm:px-10 sm:py-36 md:px-14"
    >
      <div className="mx-auto max-w-7xl">
        {/* Left-aligned Section Heading */}
        <SectionHeading text="About Us" />

        {/* Centered Large Editorial Content */}
        <div className="mx-auto mt-16 max-w-5xl text-center sm:mt-24">
          <h2 className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-2xl leading-[1.15] font-semibold tracking-tight text-zinc-900 sm:text-4xl md:text-[2.5rem]">
            <span>Where</span>
            <RotatingText
              texts={['Comfort', 'Serenity', 'Hospitality']}
              effect="slide"
              direction="up"
              highlight={true}
              highlightColor="#FACC15"
              staggerFrom="last"
              staggerDuration={0.025}
              splitLevelClassName="overflow-hidden pb-0.5 sm:pb-1"
              rotationInterval={2400}
              mainClassName="font-semibold"
            />
            <span>Meets Your Stay.</span>
          </h2>

          <ScrollReveal
            mode="scrub"
            splitBy="words"
            effect="fade"
            stagger={0.04}
            smoothing={0.45}
            baseOpacity={0.12}
            baseRotation={0}
            baseOffset={0}
            enableBlur={true}
            blurStrength={4}
            wordAnimationEnd="bottom 65%"
            containerClassName="mt-10 mb-0 sm:mt-14"
            textClassName="!text-2xl sm:!text-4xl md:!text-[2.75rem] !font-medium !leading-[1.28] tracking-tight text-zinc-800"
          >
            Sambavin Rooms is your destination for curated resorts, cozy homestays, and thoughtfully designed serviced apartments. From weekend getaways to extended stays, we provide the comfort, warmth, and seamless booking experience to make every trip unforgettable.
          </ScrollReveal>

          <ScrollReveal
            mode="scrub"
            splitBy="words"
            effect="fade"
            stagger={0.04}
            smoothing={0.45}
            baseOpacity={0.12}
            baseRotation={0}
            baseOffset={0}
            enableBlur={true}
            blurStrength={4}
            wordAnimationEnd="bottom 65%"
            containerClassName="mt-8 mb-0 sm:mt-12"
            textClassName="!text-xl sm:!text-3xl md:!text-4xl !font-normal !leading-[1.32] tracking-tight text-zinc-600"
          >
            Whether you are traveling with family, planning a quiet retreat, or looking for a home away from home, our handpicked properties, modern amenities, and dedicated hospitality team ensure every stay feels effortless.
          </ScrollReveal>

        </div>
      </div>

      <div className="mt-6 sm:mt-8">
        <CurvedLoop
          marqueeText="Resorts ✦ Homestays ✦ Serviced Apartments"
          shape="arc"
          speed={2}
          curveAmount={200}
          direction="left"
          fontSize={72}
          fontWeight={700}
          separator="✦"
          separatorColor="#FACC15"
          color="#18181b"
          edgeFade={0.4}
          interactive={true}
        />
      </div>
    </section>
  );
};

export default AboutSection;
