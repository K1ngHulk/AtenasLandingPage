import { useState } from 'react';
import { LOCATION_CATEGORIES, LOCATION_INFO } from '../data/landingData';
import PillLink from './ui/PillLink';
import SectionHeading from './ui/SectionHeading';

const CATEGORY_ICONS = {
  supermercados: (
    <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zm10 0c-1.1 0-1.99.9-1.99 2S15.9 22 17 22s2-.9 2-2-.9-2-2-2zM7.16 14.26l.03-.12.9-1.64h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49A1 1 0 0 0 20 3.5H5.21l-.94-2H1v2h2l3.6 7.59-1.35 2.44C4.52 14.37 5.48 16 7 16h12v-2H7.42c-.14 0-.25-.11-.26-.24z" />
  ),
  'centros-comerciales': (
    <path d="M18 6h-2c0-2.21-1.79-4-4-4S8 3.79 8 6H6c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-6-2c1.1 0 2 .9 2 2h-4c0-1.1.9-2 2-2zm6 16H6V8h2v2c0 .55.45 1 1 1s1-.45 1-1V8h4v2c0 .55.45 1 1 1s1-.45 1-1V8h2v12z" />
  ),
  colegios: (
    <path d="M12 3 1 9l4 2.18v6L12 21l7-3.82v-6l2-1.09V17h2V9L12 3zm6.82 6L12 12.72 5.18 9 12 5.28 18.82 9zM17 15.99l-5 2.73-5-2.73v-3.72L12 15l5-2.73v3.72z" />
  ),
  salud: (
    <path d="M19 3H5c-1.1 0-1.99.9-1.99 2L3 19c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-1 11h-4v4h-4v-4H6v-4h4V6h4v4h4v4z" />
  ),
  entretenimiento: (
    <path d="M18 4l2 4h-3l-2-4h-2l2 4h-3l-2-4H8l2 4H7L5 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V4h-4z" />
  ),
};

function CategoryIcon({ categoryId, className = 'h-3.5 w-3.5' }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={`${className} fill-current`}>
      {CATEGORY_ICONS[categoryId]}
    </svg>
  );
}

function buildPlaceMapsUrl(query) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export default function LocationSection() {
  const [imageError, setImageError] = useState(false);
  const [activeCategoryId, setActiveCategoryId] = useState(LOCATION_CATEGORIES[0].id);

  const activeCategory = LOCATION_CATEGORIES.find((cat) => cat.id === activeCategoryId);

  const handleSelectCategory = (categoryId) => {
    setActiveCategoryId((prev) => (prev === categoryId ? null : categoryId));
  };

  return (
    <section id="ubicacion" className="pt-[55px] pb-0 text-center sm:pt-[70px]">
      <SectionHeading
        eyebrow="Una ubicación privilegiada"
        titlePrefix="Vive más"
        titleBold="cerca de todo"
        className="mb-6 px-[7%]"
      />

      <div
        role="tablist"
        aria-label="Puntos de interés cercanos"
        className="mx-auto mb-7 flex max-w-[1120px] flex-wrap items-center justify-center gap-2 px-[5%] sm:gap-3"
      >
        {LOCATION_CATEGORIES.map((category) => {
          const isActive = category.id === activeCategoryId;
          return (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => handleSelectCategory(category.id)}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-[30px] px-4 py-2 text-[10px] tracking-[1.5px] uppercase transition-colors duration-200 sm:px-5 sm:py-2.5 sm:text-[11px] sm:tracking-[1.8px] ${
                isActive
                  ? 'border border-salmon bg-salmon text-white shadow-[0_4px_14px_rgba(206,148,133,0.35)]'
                  : 'border border-[#cfc8c2] bg-transparent text-muted hover:border-coral hover:text-dark'
              }`}
            >
              <CategoryIcon categoryId={category.id} className="h-3.5 w-3.5 shrink-0" />
              <span>{category.label}</span>
            </button>
          );
        })}
      </div>

      <div className="relative w-full bg-cream leading-none">
        <PillLink
          href={LOCATION_INFO.mapsUrl}
          className="absolute top-3 right-[5%] z-30 px-[18px] py-[11px] text-[9px] shadow-[0_5px_20px_rgba(0,0,0,0.13)] sm:top-[22px] sm:right-[6%] sm:px-7 sm:py-[13px] sm:text-[11px]"
        >
          Ver ubicación ↗
        </PillLink>

        {!imageError ? (
          <div className="relative w-full">
            <img
              src={LOCATION_INFO.mapImageSrc}
              alt={LOCATION_INFO.mapImageAlt}
              onError={() => setImageError(true)}
              className="mx-auto block h-auto w-full object-contain select-none"
            />

            {activeCategory && (
              <div
                aria-label={`Marcadores de ${activeCategory.label}`}
                className="pointer-events-none absolute inset-0 z-20"
              >
                {activeCategory.places.map((place, index) => {
                  const isBottomLabel = place.labelPosition === 'bottom';
                  return (
                    <a
                      key={place.id}
                      href={buildPlaceMapsUrl(place.mapsQuery)}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        left: `${place.xPct}%`,
                        top: `${place.yPct}%`,
                        animationDelay: `${index * 40}ms`,
                      }}
                      aria-label={`Abrir ${place.name} en Google Maps`}
                      title={`${place.name} — Abrir en Google Maps`}
                      className="map-pin-enter group pointer-events-auto absolute z-10 -translate-x-1/2 -translate-y-1/2 hover:z-30 focus-visible:z-30"
                    >
                      <span
                        className={`pointer-events-none absolute left-1/2 hidden -translate-x-1/2 whitespace-nowrap rounded-full bg-white/95 px-2.5 py-1 text-[9.5px] font-medium tracking-[0.7px] text-dark shadow-[0_3px_12px_rgba(37,37,34,0.18)] transition-colors duration-150 group-hover:block group-hover:bg-dark group-hover:text-white group-focus-visible:block sm:block sm:text-[10.5px] ${
                          isBottomLabel ? 'top-full mt-1.5' : 'bottom-full mb-1.5'
                        }`}
                      >
                        {place.name} ↗
                      </span>

                      <span className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-coral text-white shadow-[0_3px_10px_rgba(0,0,0,0.28)] transition-colors duration-150 group-hover:bg-dark group-focus-visible:bg-dark sm:h-7 sm:w-7">
                        <CategoryIcon categoryId={activeCategory.id} className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                      </span>
                    </a>
                  );
                })}
              </div>
            )}
          </div>
        ) : (
          <p className="bg-dark px-5 py-10 text-[14px] leading-[1.6] text-cream">
            No se encontró <strong>public/assets/mapa-atenas.png</strong>. Verifica que el archivo
            tenga exactamente ese nombre y extensión dentro de la carpeta <strong>public/assets</strong>.
          </p>
        )}
      </div>
    </section>
  );
}
