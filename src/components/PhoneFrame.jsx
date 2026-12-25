// A phone screenshot in a dark rounded frame.
const PhoneFrame = ({
  src,
  alt,
  width,
  height,
  rotate = 1.6,
  padding = 9,
  outerRadius = "32px 29px 33px 28px",
  innerRadius = "23px 21px 24px 20px",
  shadow = "0 5px 16px rgba(27,42,99,0.35)",
  className = "",
  loading = "lazy",
}) => (
  <div
    style={{ transform: `rotate(${rotate}deg)`, padding: `${padding}px`, borderRadius: outerRadius, boxShadow: shadow }}
    className={`bg-text ${className}`}
  >
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={loading}
      style={{ borderRadius: innerRadius }}
      className="block w-full"
    />
  </div>
);

export default PhoneFrame;
