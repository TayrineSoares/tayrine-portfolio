import { useLayoutEffect, useRef, useState } from "react";
import { timeline } from "../data/timeline";
import TimelineStop from "./TimelineStop";

// Builds a smooth connecting path through the center of each doodle icon,
// the same curve-fitting approach used in the design handoff: a straight-ish
// bezier between stops that are roughly stacked, and a wider S-curve when a
// stop zigzags left/right relative to the previous one.
function buildPath(points) {
  if (points.length < 2) return "";
  let d = `M${points[0].x} ${points[0].y}`;

  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1];
    const b = points[i];
    const m = (a.bottom + b.top) / 2;
    const mx = (a.x + b.x) / 2;
    const w = Math.abs(b.x - a.x);

    if (w < 120) {
      d += ` C${a.x - 16} ${m - 20} ${b.x + 20} ${m + 10} ${b.x} ${b.y}`;
      continue;
    }

    const s = b.x > a.x ? 1 : -1;
    d += ` C${a.x} ${m - 10} ${a.x + 40 * s} ${m + 4} ${mx - 20 * s} ${m + 6}`;
    if (i === 2) {
      d += ` c${70 * s} 4 ${78 * s} -50 ${26 * s} -48 c${-46 * s} 2 ${-30 * s} 50 ${34 * s} 48 L${mx + 40 * s} ${m + 6}`;
    }
    d += ` C${b.x - 40 * s} ${m + 2} ${b.x} ${m + 6} ${b.x} ${b.y}`;
  }

  return d;
}

const Timeline = () => {
  const containerRef = useRef(null);
  const doodleRefs = useRef([]);
  const [path, setPath] = useState("");

  useLayoutEffect(() => {
    const measure = () => {
      const points = doodleRefs.current
        .filter(Boolean)
        .map((doodleEl) => {
          const stopEl = doodleEl.parentElement;
          const box = doodleEl.clientWidth || 170;
          const boxHeight = doodleEl.clientHeight || 150;
          return {
            x: stopEl.offsetLeft + box / 2,
            y: stopEl.offsetTop + boxHeight / 2,
            bottom: stopEl.offsetTop + stopEl.offsetHeight,
            top: stopEl.offsetTop,
          };
        });
      setPath(buildPath(points));
    };

    measure();
    const resizeObserver = new ResizeObserver(measure);
    if (containerRef.current) resizeObserver.observe(containerRef.current);
    window.addEventListener("resize", measure);
    // Fonts swapping in can reflow the stops after first paint, so remeasure shortly after mount.
    const fontSettleTimer = setTimeout(measure, 300);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", measure);
      clearTimeout(fontSettleTimer);
    };
  }, []);

  return (
    <section id="story" className="mx-auto max-w-[1160px] px-6 pt-14 pb-14">
      <h2 className="font-handwriting text-ink text-[clamp(56px,6vw,84px)] leading-[0.9] font-normal">
        I took the long way into software
      </h2>
      <p className="mt-3.5 max-w-[32em] text-xl">
        My path isn’t really straight, but I’d draw it the same way again. Every stop taught me
        something I still use, and together they made me who I am.
      </p>

      <div ref={containerRef} className="relative mt-[54px] flex flex-col gap-[104px]">
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d={path} stroke="#a9b8e6" strokeWidth="2.5" strokeDasharray="2 11" />
          <path d={path} stroke="#1c39b0" strokeWidth="4" />
        </svg>

        {timeline.map((stop, i) => (
          <TimelineStop
            key={stop.id}
            stop={stop}
            doodleRef={(el) => {
              doodleRefs.current[i] = el;
            }}
          />
        ))}
      </div>
    </section>
  );
};

export default Timeline;
