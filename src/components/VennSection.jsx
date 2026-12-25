import VennDiagram from "./VennDiagram";

const VennSection = () => (
  <section className="mx-auto flex max-w-[1160px] flex-wrap items-center gap-x-14 gap-y-10 px-6 pt-14 pb-14">
    <div className="min-w-0 flex-[1_1_340px]">
      <h2 className="font-handwriting text-ink text-[clamp(56px,6vw,84px)] leading-[0.9] font-normal">
        Nothing got left behind
      </h2>
      <p className="mt-5 text-xl">
        Engineering gave me structure. Hospitality taught me to care about the person on the other
        side. Software is where I use both, every day.
      </p>
      <p className="mt-3.5 text-xl">
        These days I pack JavaScript, TypeScript, React, Next.js, Node.js, PostgreSQL, Supabase,
        Tailwind CSS, Stripe, Resend and Vercel.
      </p>
    </div>
    <figure className="m-0 min-w-0 flex-[1_1_560px]">
      <VennDiagram />
    </figure>
  </section>
);

export default VennSection;
