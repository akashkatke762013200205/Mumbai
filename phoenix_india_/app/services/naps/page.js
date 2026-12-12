
const napsBenefits = [
  {
    number: "01",
    title: "Apprenticeship Opportunities",
    description:
      "Connect eligible candidates with apprenticeship opportunities across participating establishments and industries.",
  },
  {
    number: "02",
    title: "Practical Industry Exposure",
    description:
      "Gain workplace experience through structured on-the-job training under the applicable apprenticeship framework.",
  },
  {
    number: "03",
    title: "Skill Development",
    description:
      "Develop occupational skills, workplace discipline and professional capabilities through practical learning.",
  },
  {
    number: "04",
    title: "Learn While You Work",
    description:
      "Combine practical workplace learning with an opportunity to earn a stipend as per applicable rules and contract terms.",
  },
];

const industries = [
  "Banking and Financial Services",
  "Hospitals and Healthcare",
  "Retail and Sales",
  "Restaurants and Hospitality",
  "Manufacturing",
  "Information Technology and BPO",
  "Logistics and Warehousing",
  "Education and Office Administration",
];

const process = [
  {
    number: "01",
    title: "Candidate Registration",
    description:
      "Candidate registration and profile information collection, subject to applicable scheme requirements.",
  },
  {
    number: "02",
    title: "Eligibility Verification",
    description:
      "Review candidate qualifications and eligibility against the relevant apprenticeship requirements.",
  },
  {
    number: "03",
    title: "Establishment Matching",
    description:
      "Identify suitable apprenticeship opportunities with participating establishments.",
  },
  {
    number: "04",
    title: "Apprenticeship Contract",
    description:
      "Complete the applicable documentation and apprenticeship contract process.",
  },
  {
    number: "05",
    title: "On-the-Job Training",
    description:
      "Undertake practical workplace training according to the approved training plan.",
  },
  {
    number: "06",
    title: "Completion and Certification",
    description:
      "Complete the apprenticeship requirements and applicable assessment or certification process.",
  },
];

const candidateRequirements = [
  "Meet the educational and age requirements applicable to the selected apprenticeship opportunity.",
  "Provide valid identity and educational documents.",
  "Complete the required candidate registration process.",
  "Meet the establishment's role-specific selection criteria.",
  "Comply with the applicable apprenticeship contract and training requirements.",
];

const establishmentBenefits = [
  "Access to candidates for structured apprenticeship engagement.",
  "Support with apprenticeship coordination and documentation.",
  "Assistance with candidate mobilisation and onboarding.",
  "Coordination of training progress and related records.",
  "Support in understanding applicable apprenticeship processes.",
];

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mb-12 text-center">
      <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-[#A67C00]">
        {eyebrow}
      </p>

      <h2 className="text-3xl font-extrabold text-slate-800 md:text-4xl">
        {title}
      </h2>

      {description && (
        <p className="mx-auto mt-4 max-w-3xl leading-7 text-slate-600">
          {description}
        </p>
      )}
    </div>
  );
}

export default function NAPSPage() {
  return (
    <main className="overflow-hidden bg-white text-slate-700">

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-white py-24 md:py-32">
        <div className="absolute -right-20 top-0 h-80 w-80 rounded-full bg-[#E5B82E]/15 blur-3xl" />
        <div className="absolute -bottom-20 left-0 h-72 w-72 rounded-full bg-[#FF7043]/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6">
          <div className="max-w-4xl">
            <p className="mb-5 font-bold uppercase tracking-[0.25em] text-[#A67C00]">
              Pheenix India Apprenticeship Services
            </p>

            <h1 className="text-4xl font-extrabold leading-tight text-slate-800 md:text-6xl">
              National Apprenticeship
              <span className="block text-[#FF7043]">
                Promotion Scheme
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-600">
              Supporting apprenticeship engagement by connecting eligible
              candidates and participating establishments through structured
              coordination, skill development and workplace learning.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="/contact"
                className="inline-block rounded-full bg-[#E5B82E] px-8 py-4 font-bold text-slate-900 transition hover:bg-[#FF7043] hover:text-white"
              >
                Enquire About NAPS →
              </a>

              <a
                href="#how-it-works"
                className="inline-block rounded-full border border-slate-300 px-8 py-4 font-bold text-slate-700 transition hover:border-[#E5B82E] hover:text-[#A67C00]"
              >
                Explore the Process
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="bg-[#F8FAFC] py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 md:grid-cols-2">
          <div>
            <p className="font-bold uppercase tracking-widest text-[#A67C00]">
              About NAPS
            </p>

            <h2 className="mt-5 text-3xl font-extrabold text-slate-800 md:text-4xl">
              Learn Skills Through Practical Experience
            </h2>

            <p className="mt-6 leading-8 text-slate-600">
              The National Apprenticeship Promotion Scheme (NAPS) is a
              Government of India initiative designed to promote
              apprenticeship training and encourage establishments to engage
              apprentices in accordance with applicable rules.
            </p>

            <p className="mt-5 leading-8 text-slate-600">
              Apprenticeship training combines practical workplace exposure
              with structured learning to help individuals develop skills
              relevant to industry requirements.
            </p>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm md:p-10">
            <p className="text-sm font-bold uppercase tracking-widest text-[#A67C00]">
              Our Focus
            </p>

            <h3 className="mt-5 text-2xl font-extrabold text-slate-800">
              Connecting Talent with Industry
            </h3>

            <div className="mt-7 space-y-5">
              {[
                "Candidate mobilisation",
                "Apprenticeship coordination",
                "Establishment support",
                "Documentation assistance",
                "Training progress coordination",
              ].map((item, index) => (
                <div key={item} className="flex items-center gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E5B82E]/20 font-bold text-[#A67C00]">
                    {index + 1}
                  </span>
                  <p className="font-semibold text-slate-700">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="Apprenticeship Advantages"
            title="Benefits of Apprenticeship Training"
            description="A practical learning pathway that supports skill development and workplace readiness."
          />

          <div className="grid gap-6 md:grid-cols-2">
            {napsBenefits.map((benefit) => (
              <div
                key={benefit.number}
                className="rounded-2xl border border-slate-200 bg-white p-8 transition hover:-translate-y-1 hover:border-[#E5B82E] hover:shadow-lg"
              >
                <p className="text-4xl font-extrabold text-[#FF7043]">
                  {benefit.number}
                </p>

                <h3 className="mt-5 text-xl font-bold text-slate-800">
                  {benefit.title}
                </h3>

                <p className="mt-4 leading-7 text-slate-600">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="bg-[#F8FAFC] py-20">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="Industry Opportunities"
            title="Apprenticeship Across Sectors"
            description="Apprenticeship opportunities may be available across different sectors, depending on establishment participation and approved trades or roles."
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {industries.map((industry, index) => (
              <div
                key={industry}
                className="rounded-xl border border-slate-200 bg-white p-6 transition hover:border-[#E5B82E] hover:shadow-md"
              >
                <p className="text-3xl font-extrabold text-[#FF7043]">
                  {String(index + 1).padStart(2, "0")}
                </p>

                <h3 className="mt-4 font-bold text-slate-800">
                  {industry}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section id="how-it-works" className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="How It Works"
            title="Apprenticeship Process"
            description="A structured coordination process from candidate registration to apprenticeship completion."
          />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {process.map((item) => (
              <div
                key={item.number}
                className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:border-[#E5B82E] hover:shadow-lg"
              >
                <p className="text-4xl font-extrabold text-[#FF7043]">
                  {item.number}
                </p>

                <h3 className="mt-5 text-xl font-bold text-slate-800">
                  {item.title}
                </h3>

                <p className="mt-4 leading-7 text-slate-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CANDIDATE ELIGIBILITY */}
      <section className="bg-[#F8FAFC] py-20">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="Candidate Information"
            title="Eligibility and Documentation"
            description="Requirements depend on the applicable apprenticeship category, trade, establishment and current scheme rules."
          />

          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-8">
              <h3 className="text-2xl font-bold text-slate-800">
                Candidate Requirements
              </h3>

              <div className="mt-7 space-y-5">
                {candidateRequirements.map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <span className="mt-1 text-[#FF7043]">✓</span>
                    <p className="leading-7 text-slate-600">{item}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-8">
              <h3 className="text-2xl font-bold text-slate-800">
                Common Documents
              </h3>

              <div className="mt-7 space-y-5 text-slate-600">
                <p>01. Aadhaar or other accepted identity proof</p>
                <p>02. Educational certificates and marksheets</p>
                <p>03. Bank account details, where required</p>
                <p>04. Recent photograph</p>
                <p>05. Other documents required by the establishment</p>
              </div>

              <p className="mt-6 text-xs leading-6 text-slate-500">
                The exact documents depend on the candidate category and
                applicable registration requirements.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* EMPLOYER SUPPORT */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="For Establishments"
            title="Apprenticeship Support for Employers"
            description="Support for organizations interested in structured apprenticeship engagement."
          />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {establishmentBenefits.map((item, index) => (
              <div
                key={item}
                className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-7"
              >
                <span className="text-3xl font-extrabold text-[#FF7043]">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <p className="mt-5 font-semibold leading-7 text-slate-800">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* IMPORTANT INFORMATION */}
      <section className="bg-[#F8FAFC] py-16">
        <div className="mx-auto max-w-5xl px-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-8">
            <h2 className="text-xl font-bold text-slate-800">
              Important Scheme Information
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              Apprenticeship engagement is subject to the Apprentices Act,
              applicable rules, current Government of India guidelines,
              establishment eligibility and the relevant apprenticeship
              contract. Stipend, duration, eligibility, reimbursement and
              other benefits are governed by the applicable provisions.
              Scheme benefits are not guaranteed merely by registering
              interest.
            </p>

            <p className="mt-4 text-sm leading-7 text-slate-500">
              For official information, refer to the Government of India's
              Apprenticeship India portal:
              {" "}
              <a
                href="https://www.apprenticeshipindia.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-orange-600 hover:underline"
              >
                www.apprenticeshipindia.gov.in
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-5xl rounded-3xl border border-[#E5B82E]/40 bg-[#F8FAFC] px-6 py-16 text-center md:px-12">
          <p className="font-bold uppercase tracking-widest text-[#A67C00]">
            Pheenix India
          </p>

          <h2 className="mt-5 text-3xl font-extrabold text-slate-800 md:text-5xl">
            Start Your Apprenticeship Journey
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-slate-600">
            Connect with our team to explore apprenticeship opportunities,
            candidate registration support and establishment services.
          </p>

          <a
            href="/contact"
            className="mt-9 inline-block rounded-full bg-[#E5B82E] px-9 py-4 font-bold text-slate-900 transition hover:bg-[#FF7043] hover:text-white"
          >
            Contact Us →
          </a>
        </div>
      </section>

    </main>
  );
}
