// A quiet, hand-drawn line between home page sections. Purely decorative —
// the heading text on either side already tells you where you are.
const SectionDivider = () => (
  <div className="mx-auto max-w-[1160px] px-6">
    <svg
      viewBox="0 0 1160 24"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
      className="text-ink block h-6 w-full opacity-[0.35]"
    >
      <path
        d="M4 13C120 7 214 18 330 12S560 6 676 13s226 6 330-1 100-3 150 1"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  </div>
);

export default SectionDivider;
