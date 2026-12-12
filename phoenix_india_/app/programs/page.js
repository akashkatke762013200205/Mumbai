
import Link from "next/link";

const programs = [
  {
    title: "NAPS Apprenticeship",
    tag: "Apprenticeship",
    description:
      "Apprenticeship opportunities and support for employers and candidates under the National Apprenticeship Promotion Scheme.",
  },
  {
    title: "NATS Apprenticeship",
    tag: "Apprenticeship",
    description:
      "Support for graduate, diploma and eligible vocational apprentices through the National Apprenticeship Training Scheme.",
  },
  {
    title: "Banking & BFSI Programs",
    tag: "Professional Training",
    description:
      "Career-oriented training opportunities for candidates interested in banking, financial services and insurance.",
  },
  {
    title: "Skill Development",
    tag: "Skill Development",
    description:
      "Training focused on communication, professional behaviour, interview skills and workplace readiness.",
  },
];

export default function ProgramsPage() {
  return (
    <>
      <section className="bg-slate-950 px-6 py-20 text-white">
        <div className="mx-auto max-w-7xl">
          <p className="font-bold uppercase tracking-[3px] text-orange-400">
            Learning & Opportunities
          </p>
          <h1 className="mt-4 text-4xl font-black md:text-5xl">
            Our Programs
          </h1>
          <p className="mt-6 max-w-2xl leading-8 text-slate-300">
            Explore apprenticeship, professional training and skill development
            opportunities.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-7 md:grid-cols-2">
          {programs.map((program) => (
            <div
              key={program.title}
              className="rounded-2xl border border-slate-200 p-8"
            >
              <span className="rounded-full bg-orange-100 px-4 py-2 text-xs font-bold text-orange-700">
                {program.tag}
              </span>
              <h2 className="mt-6 text-2xl font-bold">{program.title}</h2>
              <p className="mt-4 leading-8 text-slate-600">
                {program.description}
              </p>
              <Link
                href="/contact"
                className="mt-6 inline-block font-bold text-orange-600 hover:text-orange-700"
              >
                Enquire Now →
              </Link>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
