import { ticket } from "../data/site";

// A torn-paper zigzag along the bottom edge of the ticket, built the same
// way as the design handoff: alternating points 10px up / flush with the
// edge, walking right to left.
function tornEdgeClipPath() {
  let polygon = "polygon(0 0, 100% 0";
  for (let k = 0; k <= 24; k++) {
    const x = (100 - (k * 100) / 24).toFixed(2);
    const y = k % 2 ? 0 : 10;
    polygon += `, ${x}% calc(100% - ${y}px)`;
  }
  return polygon + ")";
}

const Ticket = () => {
  const clipPath = tornEdgeClipPath();

  return (
    <div className="mx-auto min-w-0 flex-[0_1_360px]">
      {/* Printer housing */}
      <div className="relative z-[2] h-[46px] rounded-t-lg rounded-b-[3px] bg-[#1d1d1b]">
        <span aria-hidden="true" className="absolute right-3 bottom-[7px] left-3 h-[7px] rounded bg-[#55534e]" />
        <span aria-hidden="true" className="absolute top-3 right-[18px] h-[9px] w-[9px] rounded-full bg-[#6fe08d]" />
      </div>

      {/* Printed ticket */}
      <div className="-mt-2.5 overflow-hidden px-5 pb-3.5">
        <div
          className="font-ticket bg-ticket px-6 py-10 text-[18px] leading-[1.35] text-[#1d1d1b]"
          style={{ clipPath }}
        >
          <p className="m-0 flex justify-between gap-3 font-bold">
            <span>{ticket.location}</span>
            <span>{ticket.date}</span>
          </p>

          <img
            src={ticket.photo.src}
            alt={ticket.photo.alt}
            width={360}
            height={333}
            loading="eager"
            className="my-3.5 block aspect-[1.08] w-full object-cover object-[50%_20%] grayscale contrast-125"
          />

          {ticket.lines.map((line, i) => (
            <p
              key={i}
              className={[
                i > 0 && line.weight === "bold" ? "mt-2.5" : "mt-0",
                line.weight === "bold" && !line.indent ? "text-[21px] font-bold" : "",
                line.indent ? "pl-[26px]" : "",
                line.emphasis ? "font-bold text-[#b3123a]" : "",
                line.nowrap ? "whitespace-nowrap" : "",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              {line.text}
            </p>
          ))}

          <p className="mt-4 border-t-2 border-dashed border-[#1d1d1b] pt-3">{ticket.footer}</p>
        </div>
      </div>
    </div>
  );
};

export default Ticket;
