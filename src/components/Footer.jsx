import { LEGAL_LINKS, SOCIAL_LINKS } from '../data/landingData';
import { assetUrl } from '../utils/assetUrl';

export default function Footer() {
  return (
    <footer className="grid grid-cols-1 items-center justify-items-center gap-[18px] bg-footer px-[7%] py-7 text-center text-[10px] tracking-[1px] text-white sm:grid-cols-[1fr_auto] sm:justify-items-stretch sm:gap-7 sm:text-left lg:grid-cols-[auto_1fr_auto]">
      <a className="inline-flex items-center" href="#" aria-label="Atenas, inicio">
        <img
          src={assetUrl('assets/atenaslogo.png')}
          alt="Atenas"
          className="max-h-[40px] w-[clamp(105px,11vw,145px)] object-contain"
        />
      </a>

      <div className="text-center leading-[1.9] sm:col-span-2 sm:row-start-2 lg:col-span-1 lg:row-start-auto">
        <div>© 2026 ATENAS. TODOS LOS DERECHOS RESERVADOS.</div>
        <div className="mt-[5px] flex flex-wrap justify-center gap-3 min-[381px]:gap-5">
          {LEGAL_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="opacity-75 transition-opacity hover:opacity-100"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-[15px] sm:justify-self-end" aria-label="Redes sociales">
        {SOCIAL_LINKS.map((social) => (
          <a
            key={social.name}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={social.name}
            className="grid h-[22px] w-[22px] place-items-center opacity-85 transition-opacity duration-200 hover:opacity-100"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[19px] w-[19px] fill-current">
              <path d={social.iconPath} />
            </svg>
          </a>
        ))}
      </div>
    </footer>
  );
}
