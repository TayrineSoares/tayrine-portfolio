import { contact, footer } from "../data/site";

const Footer = () => (
  <footer id="hello" className="bg-text text-white">
    <div className="mx-auto max-w-[1160px] px-6 pt-[72px] pb-10">
      <h2 className="font-handwriting text-[clamp(64px,8vw,112px)] leading-[0.85] font-normal">
        {footer.heading}
      </h2>
      <p className="mt-5 max-w-[32em] text-xl">{footer.body}</p>
      <p className="mt-[22px]">
        <a
          href={`mailto:${contact.email}`}
          className="text-highlighter font-bold text-[clamp(16px,2.2vw,22px)] [overflow-wrap:anywhere]"
        >
          {contact.email}
        </a>
      </p>

      <div className="mt-[46px] flex flex-wrap gap-x-[30px] gap-y-2.5">
        <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="py-2.5 text-white">
          LinkedIn
        </a>
        <a href={contact.github} target="_blank" rel="noopener noreferrer" className="py-2.5 text-white">
          GitHub
        </a>
        <a href={contact.resume} target="_blank" rel="noopener noreferrer" className="py-2.5 text-white">
          My resume
        </a>
        <span className="ml-auto py-2.5">{footer.copyright}</span>
      </div>
    </div>
  </footer>
);

export default Footer;
