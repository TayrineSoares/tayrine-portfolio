import { Link, Navigate, useParams } from "react-router";
import { getProjectPage } from "../data/projectPages";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import HeroPair from "../components/HeroPair";
import TapedShot from "../components/TapedShot";
import PhoneFrame from "../components/PhoneFrame";
import ProblemRow from "../components/ProblemRow";
import LoopDrawing from "../components/LoopDrawing";
import SectionDivider from "../components/SectionDivider";
import RichText from "../components/RichText";

const h2Class = "text-ink m-0 font-handwriting text-[clamp(50px,5vw,70px)] leading-[0.9] font-normal";

// "problem"/"myPart" are usually one paragraph, but some pages need two.
const Paragraphs = ({ text }) => {
  const paragraphs = Array.isArray(text) ? text : [text];
  return paragraphs.map((paragraph, i) => (
    <p key={paragraph} className={i === 0 ? "mt-[18px] text-xl" : "mt-3.5 text-xl"}>
      {paragraph}
    </p>
  ));
};

const FeatureMedia = ({ feature }) => {
  if (feature.media.type === "phoneRow") {
    return (
      <div className="flex min-w-0 flex-[1.75_1_540px] items-start gap-[clamp(8px,2vw,22px)]">
        {feature.media.phones.map((phone) => (
          <PhoneFrame
            key={phone.src}
            {...phone}
            padding={7}
            outerRadius="26px 23px 27px 22px"
            innerRadius="19px 17px 20px 16px"
            shadow="0 4px 12px rgba(27,42,99,0.3)"
            className="min-w-0 flex-[1_1_0]"
          />
        ))}
      </div>
    );
  }

  return (
    <div className="min-w-0 flex-[1.75_1_540px]">
      <TapedShot {...feature.media} />
    </div>
  );
};

const ProjectPage = () => {
  const { slug } = useParams();
  const project = getProjectPage(slug);

  useDocumentTitle(project ? `${project.title} | Tayrine Soares` : "Tayrine Soares");

  if (!project) return <Navigate to="/" replace />;

  const next = getProjectPage(project.nextId);

  return (
    <div className="overflow-x-clip text-[18px] leading-[1.55]">
      <header className="mx-auto max-w-[1160px] px-6 pt-7">
        <Link to="/#projects" className="inline-block py-2.5">
          Back
        </Link>
      </header>

      <section className="mx-auto max-w-[1160px] px-6 pt-6 pb-14">
        <h1 className="text-ink m-0 font-handwriting text-[clamp(68px,9vw,124px)] leading-[0.85] font-normal">
          {project.title}
        </h1>
        <p className="mt-6 max-w-[36em] text-[23px] leading-[1.45]">{project.tagline}</p>

        <dl className="mt-[34px] grid grid-cols-[repeat(auto-fit,minmax(min(230px,100%),1fr))] gap-x-10 gap-y-5">
          {project.meta.map((item) => (
            <div key={item.label}>
              <dt className="font-handwriting text-red-pen text-[32px] leading-none">{item.label}</dt>
              <dd className="mt-1.5">
                {item.links
                  ? item.links.map((link, i) => (
                      <span key={link.href}>
                        {i > 0 && ", "}
                        <a href={link.href} target="_blank" rel="noreferrer" className="font-bold">
                          {link.text}
                        </a>
                      </span>
                    ))
                  : <RichText parts={item.value} />}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-[54px]">
          <HeroPair desktop={project.hero.desktop} phone={project.hero.phone} />
        </div>
        {project.demoNote && <p className="mt-[18px] text-base">{project.demoNote}</p>}
      </section>

      <SectionDivider />

      <section className="mx-auto grid max-w-[1160px] grid-cols-[repeat(auto-fit,minmax(min(420px,100%),1fr))] gap-x-16 gap-y-11 px-6 pt-14 pb-14">
        <div>
          <h2 className={h2Class}>The problem</h2>
          <Paragraphs text={project.problem} />
        </div>
        <div>
          <h2 className={h2Class}>My part</h2>
          <Paragraphs text={project.myPart} />
        </div>
      </section>

      <SectionDivider />

      <section className="mx-auto max-w-[1160px] px-6 pt-14 pb-14">
        <h2 className={h2Class}>{project.builtHeading}</h2>
        <div className="mt-11 flex flex-col gap-21">
          {project.features.map((feature) => {
            const text = (
              <div key="text" className="min-w-0 flex-[1_1_330px]">
                <h3 className="m-0 mb-2 text-[25px] leading-[1.2] font-bold">{feature.title}</h3>
                {feature.body.map((paragraph) => (
                  <p key={paragraph} className="mb-3.5">
                    {paragraph}
                  </p>
                ))}
              </div>
            );
            const media = <FeatureMedia key="media" feature={feature} />;

            return (
              <div key={feature.title} className="flex flex-wrap items-center gap-x-14 gap-y-[34px]">
                {feature.imageFirst ? [media, text] : [text, media]}
              </div>
            );
          })}
        </div>
      </section>

      <SectionDivider />

      <section className="mx-auto max-w-[1160px] px-6 pt-14 pb-14">
        <h2 className={h2Class}>{project.problemsHeading}</h2>
        <p className="mt-4 max-w-[38em] text-xl">{project.problemsIntro}</p>

        {project.loop && (
          <LoopDrawing ariaLabel={project.loop.ariaLabel} boxes={project.loop.boxes} closingArrowPath={project.loop.closingArrowPath} />
        )}

        <div className="mt-14 flex flex-col gap-10">
          {project.problemRows.map((row) => (
            <ProblemRow key={row.title} title={row.title} problem={row.problem} change={row.change} />
          ))}
        </div>
      </section>

      <SectionDivider />

      <section className="mx-auto grid max-w-[1160px] grid-cols-[repeat(auto-fit,minmax(min(420px,100%),1fr))] gap-x-16 gap-y-11 px-6 pt-14 pb-20">
        {project.closing.map((block) => (
          <div key={block.title}>
            <h2 className={h2Class}>{block.title}</h2>
            <p className="mt-[18px] text-xl">{block.body}</p>
          </div>
        ))}
      </section>

      <footer className="bg-text text-white">
        <div className="mx-auto max-w-[1160px] px-6 py-[54px]">
          <Link
            to={`/projects/${next.id}`}
            className="font-handwriting block text-[clamp(44px,5vw,66px)] leading-[0.95] font-normal text-white no-underline"
          >
            Next one: {next.title}
          </Link>
          <p className="mt-5">
            <Link to="/#projects" className="text-highlighter inline-block py-2 font-bold">
              See all projects
            </Link>
          </p>
        </div>
      </footer>
    </div>
  );
};

export default ProjectPage;
