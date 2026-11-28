import { assetUrl } from '../utils/assetUrl';

export default function Hero() {
  return (
    <section
      className="relative grid h-[82svh] min-h-[540px] max-h-[1000px] place-items-center bg-cover bg-center bg-no-repeat p-0 text-center text-white sm:h-svh sm:min-h-[650px]"
      style={{
        backgroundImage: `linear-gradient(rgba(23, 23, 23, 0.31), rgba(23, 23, 23, 0.19)), url('${assetUrl('assets/atenasheader.png')}')`,
      }}
    >
      <div className="px-5 pt-[90px] pb-5">
        <h1 className="text-[clamp(25px,7vw,36px)] font-light leading-[1.4] tracking-[4px] uppercase sm:text-[clamp(27px,4vw,52px)] sm:tracking-[clamp(4px,0.8vw,10px)]">
          Vive frente a un
          <br />
          parque privado
        </h1>
        <p className="mt-[22px] text-[9px] tracking-[2.5px] uppercase sm:text-[11px] sm:tracking-[4px]">
          Un espacio para vivir mejor
        </p>
      </div>
    </section>
  );
}
