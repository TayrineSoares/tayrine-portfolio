import { hero } from "../data/site";
import RichText from "./RichText";
import Ticket from "./Ticket";

const Hero = () => (
  <section
    id="top"
    className="mx-auto flex max-w-[1160px] flex-wrap items-center gap-x-14 gap-y-12 px-6 pt-[30px] pb-14"
  >
    <div className="min-w-0 flex-[1_1_520px]">
      <h1 className="m-0 max-w-[13em] text-[clamp(36px,4.1vw,56px)] leading-[1.1] font-bold tracking-[-0.022em] text-balance">
        <RichText parts={hero.heading} />
      </h1>

      <p className="mt-[26px] max-w-[25em] text-[clamp(21px,1.9vw,25px)] leading-[1.5] text-pretty">
        <RichText parts={hero.intro} />
      </p>

      {hero.paragraphs.map((paragraph) => (
        <p key={paragraph} className="mt-[22px] max-w-[32em] text-[19px] text-pretty">
          {paragraph}
        </p>
      ))}

      <p className="mt-3.5 max-w-[32em] text-[19px] text-pretty">
        <RichText parts={hero.currentRole} />
      </p>

      <p className="mt-3.5 max-w-[32em] text-[19px] text-pretty">
        <RichText parts={hero.coFounderNote} />
      </p>

      <div className="mt-7 flex flex-wrap gap-x-7 gap-y-2">
        {hero.links.map((link) => (
          <a key={link.href} href={link.href} className="font-bold">
            {link.label}
          </a>
        ))}
      </div>
    </div>

    <Ticket />
  </section>
);

export default Hero;
