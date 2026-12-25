import { Link } from "react-router";
import TapedShot from "./TapedShot";
import RichText from "./RichText";

const ProjectCard = ({ project }) => (
  <Link
    to={`/projects/${project.id}`}
    style={{ "--rotate": `${project.tilt}deg` }}
    className="hover-card relative block w-[calc(33.333%-24px)] bg-white px-3.5 pt-3.5 pb-5 text-left no-underline shadow-[0_2px_5px_rgba(27,42,99,0.28)] max-[980px]:w-[calc(50%-18px)] max-[660px]:w-full"
  >
    <TapedShot
      src={project.img}
      alt=""
      rotate={0}
      padding={0}
      shadow="none"
      tapeTop={-13}
      tapeLeft="50%"
      tapeOffsetX={-46}
      tapeWidth={92}
      tapeHeight={27}
      tapeRotate={project.tape}
      imgClassName="block aspect-video w-full object-cover object-top"
    />
    <strong className="mt-4 block text-xl">{project.name}</strong>
    <span className="mt-0.5 block">{project.short}</span>
    <span className="text-red-pen font-handwriting mt-2.5 block text-[30px] leading-none">
      <RichText parts={project.note} />
    </span>
  </Link>
);

export default ProjectCard;
