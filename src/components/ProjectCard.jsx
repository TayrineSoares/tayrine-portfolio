// Static for now — Phase 3 turns this into a link to the project's own page
// once routing is wired up, so clicking does something.
const ProjectCard = ({ project }) => (
  <div
    style={{ transform: `rotate(${project.tilt}deg)` }}
    className="relative bg-white px-3.5 pt-3.5 pb-5 text-left shadow-[0_2px_5px_rgba(27,42,99,0.28)]"
  >
    <span
      aria-hidden="true"
      style={{ transform: `rotate(${project.tape}deg)` }}
      className="absolute top-[-13px] left-1/2 h-[27px] w-[92px] -ml-[46px] bg-[rgba(255,228,92,0.82)]"
    />
    <img
      src={project.img}
      alt=""
      loading="lazy"
      className="block aspect-video w-full object-cover object-top"
    />
    <strong className="mt-4 block text-xl">{project.name}</strong>
    <span className="mt-0.5 block">{project.short}</span>
    <span className="text-red-pen font-handwriting mt-2.5 block text-[30px] leading-none">
      {project.note}
    </span>
  </div>
);

export default ProjectCard;
