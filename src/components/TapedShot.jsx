// A screenshot taped to the page: white card, soft shadow, a slight
// rotation, and a yellow tape corner. Used standalone on project pages,
// and reused (with its outer chrome turned off) inside ProjectCard so the
// home page cards keep their exact existing look.
const TapedShot = ({
  src,
  alt,
  width,
  height,
  rotate = 0,
  padding = 12,
  shadow = "0 2px 7px rgba(27,42,99,0.3)",
  tapeTop = -14,
  tapeLeft = "8%",
  tapeOffsetX = 0,
  tapeWidth = 104,
  tapeHeight = 28,
  tapeRotate = -3,
  imgClassName = "block h-auto w-full",
  loading = "lazy",
}) => (
  <figure
    style={{ transform: `rotate(${rotate}deg)`, padding: `${padding}px`, boxShadow: shadow }}
    className="relative m-0 bg-white"
  >
    <span
      aria-hidden="true"
      style={{
        top: `${tapeTop}px`,
        left: tapeLeft,
        marginLeft: tapeOffsetX ? `${tapeOffsetX}px` : undefined,
        width: `${tapeWidth}px`,
        height: `${tapeHeight}px`,
        transform: `rotate(${tapeRotate}deg)`,
      }}
      className="absolute bg-[rgba(255,228,92,0.82)]"
    />
    <img src={src} alt={alt} width={width} height={height} loading={loading} className={imgClassName} />
  </figure>
);

export default TapedShot;
