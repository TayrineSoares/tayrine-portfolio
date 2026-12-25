import TapedShot from "./TapedShot";
import PhoneFrame from "./PhoneFrame";

// Desktop screenshot with a phone overlapping its bottom-right corner.
// At 760px and below the phone drops under the picture, centered. This is
// always the first thing on the page, so both images load eagerly rather
// than lazily.
const HeroPair = ({ desktop, phone }) => (
  <div className="relative pb-14 max-[760px]:pb-0">
    <div className="w-[88%] max-[760px]:w-auto">
      <TapedShot {...desktop} loading="eager" />
    </div>
    <div className="absolute right-0 bottom-0 w-[20.5%] max-[760px]:static max-[760px]:mx-auto max-[760px]:mt-[30px] max-[760px]:w-[min(230px,70%)]">
      <PhoneFrame {...phone} loading="eager" />
    </div>
  </div>
);

export default HeroPair;
