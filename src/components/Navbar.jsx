import { useEffect, useState } from 'react';
import { NAV_LINKS } from '../data/landingData';
import { assetUrl } from '../utils/assetUrl';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [menuOpen]);

  return (
    <header className="absolute inset-x-0 top-0 z-20 flex h-[66px] items-center justify-between border-b border-white/21 px-[5%] text-white md:h-[70px] md:px-[6%] lg:h-[78px]">
      <a className="inline-flex shrink-0 items-center" href="#" aria-label="Atenas, inicio">
        <img
          src={assetUrl('assets/atenaslogo.png')}
          alt="Atenas"
          className="max-h-[34px] w-[112px] object-contain object-left sm:max-h-[42px] sm:w-[clamp(105px,12vw,155px)]"
        />
      </a>

      <button
        type="button"
        onClick={() => setMenuOpen((prev) => !prev)}
        aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
        aria-expanded={menuOpen}
        aria-controls="mainNav"
        className="flex h-[42px] w-[42px] cursor-pointer items-center justify-center rounded-full border border-white/50 bg-transparent text-[20px] text-white sm:hidden"
      >
        {menuOpen ? '×' : '☰'}
      </button>

      <nav
        id="mainNav"
        className={`${
          menuOpen ? 'flex' : 'hidden'
        } absolute top-[66px] right-0 left-0 flex-col items-stretch gap-5 bg-[#282725f5] px-[6%] py-[22px] sm:static sm:flex sm:flex-row sm:items-center sm:gap-[14px] sm:bg-transparent sm:p-0 md:gap-[clamp(14px,2.5vw,32px)]`}
      >
        {NAV_LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={() => setMenuOpen(false)}
            className={
              link.isButton
                ? 'self-start rounded-[30px] border border-white/56 px-5 py-2.5 text-center text-[11px] tracking-[1.8px] uppercase opacity-90 transition-opacity duration-200 hover:opacity-60 sm:self-auto sm:px-3 sm:py-2 sm:text-[9px] sm:tracking-[1px] lg:px-5 lg:py-2.5 lg:text-[11px] lg:tracking-[1.8px]'
                : 'block text-[11px] tracking-[1.8px] uppercase opacity-90 transition-opacity duration-200 hover:opacity-60 sm:text-[9px] sm:tracking-[1px] lg:text-[11px] lg:tracking-[1.8px]'
            }
          >
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
