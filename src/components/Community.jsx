import { community } from "../data/community";
import CommunityBadge from "./CommunityBadge";

const Community = () => (
  <section id="community" className="mx-auto max-w-[1160px] px-6 pt-14 pb-[90px]">
    <h2 className="font-handwriting text-ink text-[clamp(56px,6vw,84px)] leading-[0.9] font-normal">
      I keep showing up
    </h2>
    <p className="mt-4 max-w-[39em] text-xl">
      At a tech event, someone gave me a piece of advice: volunteer. So I did, and that’s how I
      found MyKitchenOps. One conversation can change a lot, so I really value networking and
      connecting with people. You’ll often find me at SOMOS and TechTO events around Toronto.
    </p>

    <div className="mt-10 grid grid-cols-[repeat(auto-fit,minmax(min(290px,100%),1fr))] gap-x-[34px] gap-y-10">
      {community.map((badge) => (
        <CommunityBadge key={badge.id} badge={badge} />
      ))}
    </div>
  </section>
);

export default Community;
