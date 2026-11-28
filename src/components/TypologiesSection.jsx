import { useEffect, useState } from 'react';
import { TYPOLOGIES } from '../data/landingData';
import PillLink from './ui/PillLink';
import SectionHeading from './ui/SectionHeading';

export default function TypologiesSection() {
  const [selectedId, setSelectedId] = useState(TYPOLOGIES[0].id);
  const [displayed, setDisplayed] = useState(TYPOLOGIES[0]);
  const [isFading, setIsFading] = useState(false);
  const [imageMissing, setImageMissing] = useState(false);

  useEffect(() => {
    const target = TYPOLOGIES.find((item) => item.id === selectedId) || TYPOLOGIES[0];
    if (target.id === displayed.id) return undefined;

    setIsFading(true);
    const timer = window.setTimeout(() => {
      setDisplayed(target);
      setImageMissing(false);
      setIsFading(false);
    }, 160);

    return () => window.clearTimeout(timer);
  }, [selectedId, displayed.id]);

  const activeTypology = TYPOLOGIES.find((item) => item.id === selectedId) || TYPOLOGIES[0];

  return (
    <section
      id="tipologias"
      className="grid grid-cols-1 items-center gap-[30px] px-[7%] py-[65px] sm:grid-cols-2 sm:gap-[8%] sm:px-[max(7%,calc((100%-1120px)/2))] sm:py-[clamp(65px,8vw,110px)]"
    >
      <div className="grid min-h-[240px] min-w-0 place-items-center bg-surface p-3 sm:min-h-[320px] sm:p-5">
        {!imageMissing ? (
          <img
            src={displayed.src}
            alt={displayed.alt}
            onError={() => setImageMissing(true)}
            className={`max-h-[340px] w-full max-w-[540px] object-contain transition-opacity duration-200 sm:max-h-[480px] ${
              isFading ? 'opacity-0' : 'opacity-100'
            }`}
          />
        ) : (
          <div className="px-4 py-8 text-center text-[13px] leading-[1.7] text-muted">
            Plano de <strong>{displayed.label}</strong> pendiente de carga en{' '}
            <code className="text-dark">{displayed.src}</code>.
          </div>
        )}
      </div>

      <div className="text-left sm:text-right">
        <SectionHeading
          eyebrow="Encuentra tu espacio"
          titlePrefix="Espacios"
          titleBold="para ti"
        />

        <p className="my-[18px] max-w-[540px] text-[13px] leading-[2] text-muted sm:mt-5 sm:mb-6 sm:ml-auto">
          Ambientes diseñados para adaptarse a tu estilo de vida. Selecciona una tipología y
          descubre su distribución.
        </p>

        <label
          htmlFor="typologySelect"
          className="mb-[9px] block text-[11px] font-normal tracking-[4px] text-salmon uppercase"
        >
          Selecciona una tipología
        </label>
        <select
          id="typologySelect"
          value={selectedId}
          onChange={(e) => setSelectedId(e.target.value)}
          className="w-full border border-[#c9bdb5] bg-transparent px-4 py-[13px] text-[12px] tracking-[1px] text-dark outline-offset-3 sm:w-[min(100%,340px)]"
        >
          {TYPOLOGIES.map((typology) => (
            <option key={typology.id} value={typology.id}>
              {typology.label}
            </option>
          ))}
        </select>

        <div>
          <PillLink href={activeTypology.brochureUrl} className="mt-[22px]">
            Ver brochure ↗
          </PillLink>
        </div>
      </div>
    </section>
  );
}
