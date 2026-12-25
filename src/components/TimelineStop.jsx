import RichText from "./RichText";
import { SparkIcon, StarIcon } from "./Doodles";
import { doodles } from "./doodleMap";

const alignClass = {
  left: "",
  mid: "ml-[22%] max-[820px]:ml-0",
  right: "ml-[44%] max-[820px]:ml-0",
};

const awardIcons = {
  spark: { Icon: SparkIcon, sizeClass: "h-10 w-10" },
  star: { Icon: StarIcon, sizeClass: "h-11 w-11" },
};

const TimelineStop = ({ stop, doodleRef }) => {
  const Doodle = doodles[stop.doodle];
  const award = stop.award ? awardIcons[stop.award.icon] : null;

  return (
    <article
      className={`stop relative flex max-w-[680px] items-start gap-[30px] max-[820px]:gap-4 ${alignClass[stop.align]}`}
    >
      <Doodle
        ref={doodleRef}
        aria-label={stop.doodleAlt}
        aria-hidden={stop.doodleAlt ? undefined : true}
        className="h-[168px] w-[190px] flex-none max-[820px]:h-[84px] max-[820px]:w-[92px]"
      />

      <div className="min-w-0 flex-1 pt-[14px] text-[19px]">
        {stop.when && (
          <p className="font-handwriting text-[32px] leading-none text-red-pen">{stop.when}</p>
        )}
        <h3 className="mt-1 mb-1.5 text-[26px] leading-[1.15] font-bold">{stop.title}</h3>
        <p>
          <RichText parts={stop.body} />
        </p>
        {award && (
          <p className="mt-2.5 flex items-center gap-3 font-handwriting text-[32px] leading-none text-red-pen">
            <award.Icon className={`${award.sizeClass} flex-none`} />
            <span>{stop.award.label}</span>
          </p>
        )}
      </div>
    </article>
  );
};

export default TimelineStop;
