export default function SectionHeading({
  eyebrow,
  titlePrefix,
  titleBold,
  indentBold = false,
  compact = false,
  className = '',
}) {
  const titleSize = compact
    ? 'text-[clamp(25px,3vw,34px)]'
    : 'text-[clamp(26px,3.2vw,40px)]';

  return (
    <div className={className}>
      <p className="text-[11px] font-normal tracking-[4px] text-salmon uppercase">{eyebrow}</p>
      <h2
        className={`mt-1 ${titleSize} font-light leading-[1.35] tracking-[clamp(3px,0.6vw,7px)] uppercase`}
      >
        {titlePrefix}{' '}
        <span className={`block font-medium ${indentBold ? 'ml-[18px] sm:ml-[35px]' : ''}`}>
          {titleBold}
        </span>
      </h2>
    </div>
  );
}

