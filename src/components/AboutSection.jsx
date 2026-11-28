import { PROJECT_FACTS } from '../data/landingData';
import { assetUrl } from '../utils/assetUrl';

export default function AboutSection() {
  return (
    <section
      id="proyecto"
      className="grid min-h-[350px] grid-cols-1 items-center gap-[35px] px-[7%] py-[65px] sm:grid-cols-[1.3fr_0.7fr] sm:gap-[6%] sm:px-[max(7%,calc((100%-1120px)/2))] sm:py-[clamp(65px,8vw,110px)] lg:gap-[10%]"
    >
      <div>
        <a className="mb-6 inline-flex items-center" href="#" aria-label="Atenas, inicio">
          <img
            src={assetUrl('assets/atenaslogo color.png')}
            alt="Atenas"
            className="max-h-[34px] w-[112px] object-contain object-left sm:max-h-[42px] sm:w-[clamp(105px,12vw,155px)]"
          />
        </a>
        <p className="max-w-[540px] text-[13px] leading-[2] text-muted">
          Un proyecto pensado para quienes buscan equilibrio, tranquilidad y una nueva forma de
          vivir. Arquitectura contemporánea, espacios funcionales y una ubicación privilegiada frente
          a un entorno natural.
        </p>
        <div className="mt-[25px] flex flex-wrap gap-3">
          {PROJECT_FACTS.map((fact) => (
            <div
              key={fact.label}
              className="min-w-[100px] flex-1 bg-fact px-2 py-3 text-center min-[381px]:flex-none min-[381px]:px-5 min-[381px]:py-[15px]"
            >
              <strong className="block text-[18px] font-normal">{fact.value}</strong>
              <small className="mt-[5px] block text-[9px] tracking-[1px] text-muted">
                {fact.label}
              </small>
            </div>
          ))}
        </div>
      </div>

      <img
        src={assetUrl('assets/Layer 5.png')}
        alt="Plano del edificio Atenas"
        className="w-full max-w-[170px] justify-self-center object-contain opacity-80 sm:max-w-[220px]"
      />
    </section>
  );
}

