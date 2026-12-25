import { hero } from "../data/site";
import RichText from "./RichText";
import Ticket from "./Ticket";

const Hero = () => (
  <section
    id="top"
    className="mx-auto flex max-w-[1160px] flex-wrap items-center gap-x-14 gap-y-12 px-6 pt-[30px] pb-14"
  >
    <div className="min-w-0 flex-[1_1_520px]">
      <h1 className="text-ink m-0 font-handwriting leading-[0.9] font-normal">
        <span className="block text-[clamp(60px,8vw,110px)]">{hero.heading[0]}</span>
        <span className="mt-2 block text-[clamp(40px,5vw,68px)]">{hero.heading[1]}</span>
      </h1>

      <p className="mt-[34px] max-w-[33em] text-[21px]">
        <RichText parts={hero.intro} />
      </p>

      <p className="mt-4 max-w-[36em]">{hero.body}</p>

      <p className="mt-5">
        <a
          href={hero.cta.href}
          className="text-red-pen font-handwriting inline-block py-2 text-[36px] leading-none"
        >
          {hero.cta.label}
        </a>
      </p>
    </div>

    <Ticket />
  </section>
);

export default Hero;
