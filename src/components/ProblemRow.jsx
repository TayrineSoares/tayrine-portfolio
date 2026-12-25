// One row in "Problems I/we solved": a title, then "the problem" and "what
// changed" side by side (stacked below ~300px).
const ProblemRow = ({ title, problem, change }) => (
  <article className="border-ink grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-x-11 gap-y-3 border-t-[3px] pt-[18px]">
    <h3 className="m-0 text-[25px] leading-[1.2] font-bold">{title}</h3>
    <div>
      <p className="font-handwriting text-red-pen m-0 text-[32px] leading-none">the problem</p>
      <p className="mt-1.5">{problem}</p>
    </div>
    <div>
      <p className="font-handwriting text-red-pen m-0 text-[32px] leading-none">what changed</p>
      <p className="mt-1.5">{change}</p>
    </div>
  </article>
);

export default ProblemRow;
