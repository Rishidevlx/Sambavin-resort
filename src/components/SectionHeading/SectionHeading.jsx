import FoldText from '../FoldText/FoldText';

/**
 * Reusable centered section heading powered by FoldText.
 */
const SectionHeading = ({ text, className = '' }) => {
  return (
    <div className={`flex items-center justify-center gap-4 ${className}`.trim()}>
      <span className="h-px w-8 bg-white/30" aria-hidden="true" />
      <FoldText
        text={text}
        foldStyle="paper"
        splitBy="char"
        hinge="top"
        trigger="scroll"
        fontSize="0.875rem"
        fontWeight={600}
        color="#a1a1aa"
        className="font-sans tracking-[0.32em] uppercase"
      />
      <span className="h-px w-8 bg-white/30" aria-hidden="true" />
    </div>
  );
};

export default SectionHeading;
