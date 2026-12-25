import RichText from "./RichText";
import { CrossedFlags } from "./Doodles";

const CommunityBadge = ({ badge }) => (
  <article
    style={{ "--rotate": `${badge.rotate}deg` }}
    className="hover-badge flex flex-col items-center"
  >
    <CrossedFlags color={badge.flagColor} className="-mb-2 block h-24 w-[120px]" />
    <div className="border-ink box-border w-full flex-1 border-[3px] bg-white px-[26px] pt-6 pb-7">
      <p className="text-red-pen font-handwriting m-0 text-[36px] leading-none">{badge.label}</p>
      <h3 className="mt-2.5 mb-2 text-2xl leading-[1.2] font-bold">{badge.title}</h3>
      <p className="m-0">
        <RichText parts={badge.body} />
      </p>
    </div>
  </article>
);

export default CommunityBadge;
