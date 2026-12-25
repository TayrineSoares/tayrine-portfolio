import { projects } from "../data/projects";
import ProjectCard from "./ProjectCard";

const Projects = () => (
  <section id="projects" className="mx-auto max-w-[1160px] px-6 pt-14 pb-14">
    <h2 className="font-handwriting text-ink text-[clamp(56px,6vw,84px)] leading-[0.9] font-normal">
      Things I’ve made
    </h2>
    <p className="mt-3.5 text-xl">Pick one and I’ll tell you more about it.</p>

    <div className="mt-11 grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-x-9 gap-y-12">
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
  </section>
);

export default Projects;
