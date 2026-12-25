// The four-box loop diagram. Box geometry and the first three connecting
// arrows are identical on every page that uses this (MyKitchenOps and Earth
// Table) — only the box labels and the arrow that closes the loop differ,
// so those are the only two things passed in.
const BOX_PATHS = [
  "M12 23L257 19 262 96 9 99z",
  "M377 23L622 19 627 96 374 99z",
  "M742 23L987 19 992 96 739 99z",
  "M377 208L622 204 627 281 374 284z",
];

const BOX_TEXT_POS = [
  { x: 135, titleY: 54, subtitleY: 78 },
  { x: 500, titleY: 54, subtitleY: 78 },
  { x: 865, titleY: 54, subtitleY: 78 },
  { x: 500, titleY: 239, subtitleY: 263 },
];

const SHARED_ARROWS = [
  "M275 60C305 54 330 64 358 59M347 49l12 10-12 11",
  "M640 60C670 54 695 64 723 59M712 49l12 10-12 11",
  "M866 114C862 190 760 240 646 246M659 234l-14 12 15 10",
];

const LoopDrawing = ({ ariaLabel, boxes, closingArrowPath }) => (
  <div className="mt-[34px] overflow-x-auto">
    <div className="min-w-[620px] max-w-[1000px]">
      <svg
        viewBox="0 0 1000 300"
        role="img"
        aria-label={ariaLabel}
        className="block w-full"
        fontFamily="Schibsted Grotesk, system-ui, sans-serif"
      >
        {boxes.map((box, i) => (
          <g key={box.title}>
            <path d={BOX_PATHS[i]} fill={i === 0 ? "#ffe45c" : "#ffffff"} stroke="#1c39b0" strokeWidth="3" strokeLinejoin="round" />
            <text x={BOX_TEXT_POS[i].x} y={BOX_TEXT_POS[i].titleY} textAnchor="middle" fontSize="19" fontWeight="700" fill="#1b2a63">
              {box.title}
            </text>
            <text x={BOX_TEXT_POS[i].x} y={BOX_TEXT_POS[i].subtitleY} textAnchor="middle" fontSize="16" fill="#1b2a63">
              {box.subtitle}
            </text>
          </g>
        ))}
        <g fill="none" stroke="#c21f33" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          {SHARED_ARROWS.map((d) => (
            <path key={d} d={d} />
          ))}
          <path d={closingArrowPath} />
        </g>
      </svg>
    </div>
  </div>
);

export default LoopDrawing;
