import { photos } from "../data/photos";
import { fridgeDoor } from "../data/site";
import RichText from "./RichText";

const FridgeDoor = () => (
  <section id="about" className="bg-fridge text-text border-t-[10px] border-t-[#7fbdd8]">
    <div className="relative mx-auto max-w-[1160px] px-6 pt-[84px] pb-[100px]">
      <div
        aria-hidden="true"
        className="border-text absolute top-[58px] right-6 box-border h-[190px] w-[30px] rounded-[15px] border-[3px] bg-white shadow-[-7px_8px_0_#7fbdd8] max-[820px]:hidden"
      />

      <h2 className="font-handwriting text-text text-[clamp(56px,6vw,84px)] leading-[0.9] font-normal">
        {fridgeDoor.heading}
      </h2>
      <p className="mt-4 max-w-[40em] text-xl">
        <RichText parts={fridgeDoor.body} />
      </p>

      <div className="mt-[50px] grid grid-cols-[repeat(auto-fit,minmax(min(160px,100%),1fr))] gap-x-[26px] gap-y-[34px]">
        {photos.map((photo) => (
          <figure
            key={photo.src}
            style={{ marginTop: `${photo.top}px`, "--rotate": `${photo.rotate}deg` }}
            className="hover-mag relative bg-white px-2 pt-2 pb-3.5 shadow-[0_3px_0_rgba(0,0,0,0.22)]"
          >
            <img
              src={photo.src}
              alt={photo.alt}
              loading="lazy"
              className="block aspect-[3/4] w-full object-cover"
            />
            <figcaption className="font-handwriting text-ink mt-3 px-1 text-[29px] leading-[0.95] text-balance">
              {photo.caption}
            </figcaption>
            <span
              aria-hidden="true"
              style={{ background: photo.magnet }}
              className="absolute top-[-11px] left-1/2 h-[30px] w-[30px] -ml-[15px] rounded-full shadow-[inset_0_-5px_0_rgba(0,0,0,0.22)]"
            />
          </figure>
        ))}
      </div>
    </div>
  </section>
);

export default FridgeDoor;
