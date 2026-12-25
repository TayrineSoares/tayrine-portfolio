// Renders a string, or an array of plain/highlight/link segments, as copy
// that can carry an inline highlighter mark or link without the data file
// needing to know any markup.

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
        <a key={i} href={part.href} className={part.className}>
          {part.text}
        </a>
      );
    }

    return <span key={i}>{part.text}</span>;
  });
};

export default RichText;
