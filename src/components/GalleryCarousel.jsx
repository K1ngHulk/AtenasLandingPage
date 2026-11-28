import { useState } from 'react';
import SectionHeading from './ui/SectionHeading';

function GalleryTrack({ items, interactive, onSelectImage }) {
  return (
    <div className="flex shrink-0 gap-[10px] sm:gap-[14px]" aria-hidden={!interactive}>
      {items.map((item, index) => (
        <figure
          key={`${item.caption}-${index}`}
          className="group relative w-[76vw] flex-none max-[380px]:w-[82vw] sm:w-[clamp(220px,40vw,330px)] lg:w-[clamp(220px,29vw,390px)]"
        >
          <img
            src={item.src}
            alt={item.alt}
            loading="lazy"
            className="aspect-square w-full object-cover transition-transform duration-600 group-hover:scale-[1.025]"
          />
          {interactive && (
            <button
              type="button"
              onClick={() => onSelectImage(item)}
              aria-label={`Ampliar ${item.alt.toLowerCase()}`}
              className="absolute inset-0 w-full cursor-zoom-in border-0 bg-transparent"
            />
          )}
          <figcaption className="pt-[13px] pb-[3px] text-[10px] tracking-[3px] text-muted uppercase">
            {item.caption}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

export default function GalleryCarousel({
  id,
  label,
  titlePrefix,
  titleBold,
  items,
  direction = 'right',
  tinted = false,
  ariaLabel,
  onSelectImage,
}) {
  const [isPaused, setIsPaused] = useState(false);

  const animationClass =
    direction === 'left' ? 'carousel-track-animate-left' : 'carousel-track-animate-right';

  return (
    <section
      id={id}
      className={`overflow-hidden py-[60px] sm:py-[70px] sm:pb-[75px] ${tinted ? 'bg-sand' : ''}`}
    >
      <SectionHeading
        eyebrow={label}
        titlePrefix={titlePrefix}
        titleBold={titleBold}
        indentBold
        compact
        className="mx-auto mb-7 max-w-[1120px] px-[7%] sm:mb-[38px] sm:px-[8%]"
      />

      <div
        className={`carousel-wrap relative overflow-hidden ${isPaused ? 'is-paused' : ''}`}
        onTouchStart={() => setIsPaused(true)}
        onTouchEnd={() => setIsPaused(false)}
      >
        <div
          className={`carousel-marquee flex w-max gap-[10px] px-[8%] pb-4 will-change-transform sm:gap-[14px] ${animationClass}`}
          aria-label={ariaLabel}
        >
          <GalleryTrack items={items} interactive onSelectImage={onSelectImage} />
          <GalleryTrack items={items} interactive={false} onSelectImage={onSelectImage} />
        </div>
      </div>
    </section>
  );
}
