// Renders a string, or an array of plain/highlight/link/nowrap/underline
// segments, as copy that can carry inline styling or links without the data
// file needing to know any markup.

const RichText = ({ parts }) => {
  if (typeof parts === "string") return parts;

  return parts.map((part, i) => {
    if (typeof part === "string") return <span key={i}>{part}</span>;

    if (part.type === "highlight") {
      return (
        <span key={i} className="highlight-mark">
          {part.text}
        </span>
      );
    }

    if (part.type === "link") {
      // Color/underline/hover come from the base `a` styles by default.
      // Only pass a className when this link needs to diverge from that
      // (e.g. a link that keeps one fixed color and never turns red-pen).
      return (
        <a key={i} href={part.href} target={part.target} rel={part.rel} className={part.className}>
          {part.text}
        </a>
      );
    }

    if (part.type === "nowrap") {
      return (
        <span key={i} className="whitespace-nowrap">
          {part.text}
        </span>
      );
    }

    // Same yellow marker as "highlight", but forced to stay on one line even
    // where highlight-mark's own mobile override would otherwise allow it to
    // wrap — for a phrase that must never break (an inline style always wins
    // here, so it isn't at the mercy of utility source order).
    if (part.type === "highlightNowrap") {
      return (
        <span key={i} className="highlight-mark" style={{ whiteSpace: "nowrap" }}>
          {part.text}
        </span>
      );
    }

    // Same yellow marker, but for a phrase meant to wrap across lines (a
    // full sentence) instead of staying on one — see the highlight-mark-wrap
    // utility. `text` can itself be a nested parts array, e.g. so a word
    // inside the sentence can still be individually nowrap-protected.
    if (part.type === "highlightWrap") {
      return (
        <span key={i} className="highlight-mark-wrap">
          {typeof part.text === "string" ? part.text : <RichText parts={part.text} />}
        </span>
      );
    }

    // A hand-drawn underline under a phrase that must stay on one line.
    if (part.type === "underline") {
      return (
        <span key={i} className="relative inline-block whitespace-nowrap">
          {part.text}
          <svg
            aria-hidden="true"
            viewBox="0 0 300 18"
            preserveAspectRatio="none"
            className="pointer-events-none absolute bottom-[-0.2em] left-[-1%] h-[0.34em] w-[102%] overflow-visible"
          >
            <path
              d="M3 8C52 3 96 11 148 7S248 2 297 6C240 9 176 10 118 14"
              fill="none"
              stroke="#c21f33"
              strokeWidth="3.4"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </span>
      );
    }

    return <span key={i}>{part.text}</span>;
  });
};

export default RichText;
