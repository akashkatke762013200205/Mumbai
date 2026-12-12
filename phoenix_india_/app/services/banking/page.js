
const trainingTopics = [
  "Aptitude and Logical Reasoning",
  "Communication and Spoken English",
  "General Knowledge and Current Affairs",
  "Banking and Financial Products",
  "Professional Behaviour and Workplace Skills",
  "Resume Preparation and Interview Skills",
  "Career Planning and Future Growth",
];

const trainingMethods = [
  "Online Live Classes",
  "Offline Classes at Campus",
  "On-the-Job Training (OJT)",
  "Training in Financial Institutions",
  "Internship Opportunities",
  "Practical Career Development",
];

const careerRoles = [
  "Channel Sales Head",
  "Senior Branch Banking Professional",
  "Senior Operations Head",
  "Branch Head",
  "Vice President",
];

const certifications = [
  "University Certification",
  "NSDC Certification, where applicable",
  "BFSI Industry Certification",
];

const clientLogos = [
  { name: "HDFC Bank", logo: "/images/hdfc-bank.png" },
  { name: "Axis Bank", logo: "/logos/axis-bank.png" },
  { name: "ICICI Bank", logo: "/logos/icici-bank.png" },
  { name: "IDFC FIRST Bank", logo: "/logos/idfc-first-bank.png" },
  { name: "Bandhan Bank", logo: "/logos/bandhan-bank.png" },
  { name: "AU Small Finance Bank", logo: "/logos/au-small-finance-bank.png" },
  { name: "Kotak Mahindra Bank", logo: "/logos/kotak-bank.png" },
  { name: "Utkarsh Small Finance Bank", logo: "/logos/utkarsh-bank.png" },
  { name: "IndusInd Bank", logo: "/logos/indusind-bank.png" },
  { name: "DCB Bank", logo: "/logos/dcb-bank.png" },
  { name: "Equitas Small Finance Bank", logo: "/logos/equitas-bank.png" },
  { name: "Ujjivan Small Finance Bank", logo: "/logos/ujjivan-bank.png" },
  { name: "Jana Small Finance Bank", logo: "/logos/jana-bank.png" },
  { name: "SBI General", logo: "/logos/sbi-general.png" },
  { name: "TATA AIG", logo: "/logos/tata-aig.png" },
  { name: "Muthoot Fincorp", logo: "/logos/muthoot-fincorp.png" },
  { name: "Bajaj Finserv", logo: "/logos/bajaj-finserv.png" },
  { name: "Mahindra Finance", logo: "/logos/mahindra-finance.png" },
  { name: "Tata Capital", logo: "/logos/tata-capital.png" },
  { name: "Aditya Birla Capital", logo: "/logos/aditya-birla-capital.png" },
  { name: "Annapurna Finance", logo: "/logos/annapurna-finance.png" },
  { name: "L&T Finance", logo: "/logos/l-and-t-finance.png" },
  { name: "Grihum Housing Finance", logo: "/logos/grihum-housing-finance.png" },
  { name: "Care Health Insurance", logo: "/logos/care-health-insurance.png" },
  { name: "Universal Sompo", logo: "/logos/universal-sompo.png" },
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

function ClientLogoSection() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Industry Network"
          title="Banking & Financial Institutions"
          description="Explore organizations across the banking, finance and insurance sectors."
        />

        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {clientLogos.map((client) => (
            <div
              key={client.name}
              className="flex h-28 items-center justify-center rounded-xl border border-slate-200 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-[#E5B82E] hover:shadow-lg"
            >
              <img
                src={client.logo}
                alt={`${client.name} logo`}
                className="max-h-16 w-full object-contain"
                loading="lazy"
              />
            </div>
          ))}
        </div>

        <p className="mt-8 text-center text-xs leading-6 text-slate-500">
          All logos belong to their respective owners. Their display does not
          establish a formal partnership, endorsement, recruitment commitment
          or placement agreement.
        </p>
      </div>
    </section>
  );
}

export const metadata = {
  title: "Banking Training Program | PHEENIX INDIA",
  description:
    "Explore PHEENIX INDIA Banking Academy training, BFSI skills, interview preparation and career development programs.",
};

export default function BankingPage() {
  return (
    <main className="overflow-hidden bg-white text-slate-700">

      {/* HERO */}
      <section className="relative overflow-hidden bg-white py-24 md:py-32">
        <div className="absolute -right-20 top-0 h-80 w-80 rounded-full bg-[#E5B82E]/15 blur-3xl" />
        <div className="absolute -bottom-20 left-0 h-72 w-72 rounded-full bg-[#FF7043]/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6">
          <div className="max-w-4xl">
            <p className="mb-5 font-bold uppercase tracking-[0.25em] text-[#A67C00]">
              Pheenix India Banking Academy
            </p>

            <h1 className="text-4xl font-extrabold leading-tight text-slate-800 md:text-6xl">
              Banking & Financial Services
              <span className="block text-[#FF7043]">
                Training Program
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-600">
              Industry-oriented banking and financial services training
              designed to develop professional skills, improve employability
              and prepare candidates for opportunities across the BFSI sector.
            </p>

            <a
              href="/contact"
              className="mt-9 inline-block rounded-full bg-[#E5B82E] px-8 py-4 font-bold text-slate-900 transition hover:bg-[#FF7043] hover:text-white"
            >
              Enquire Now →
            </a>
          </div>
        </div>
      </section>

      {/* PROGRAM INTRODUCTION */}
      <section className="bg-[#F8FAFC] py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 md:grid-cols-2">
          <div>
            <p className="font-bold uppercase tracking-widest text-[#A67C00]">
              About The Program
            </p>
            <h2 className="mt-5 text-3xl font-extrabold text-slate-800 md:text-4xl">
              Build Your Career in Banking and Finance
            </h2>
            <p className="mt-6 leading-8 text-slate-600">
              Our Banking Training Program focuses on developing the
              knowledge and professional capabilities required in banking,
              financial services, NBFCs and insurance.
            </p>
            <p className="mt-5 leading-8 text-slate-600">
              Candidates receive structured learning, interview preparation,
              practical exposure and career guidance. Recruitment and
              placement opportunities depend on candidate eligibility and
              employer requirements.
            </p>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm md:p-10">
            <h3 className="text-2xl font-extrabold text-slate-800">
              Program Highlights
            </h3>
            <div className="mt-7 space-y-5">
              {[
                "Industry-oriented learning",
                "Banking and BFSI fundamentals",
                "Professional communication development",
                "Resume and interview preparation",
                "Career counselling and guidance",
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

      {/* TRAINING TOPICS */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="Course Curriculum"
            title="What You Will Learn"
            description="Develop essential knowledge and professional skills for banking and financial services careers."
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {trainingTopics.map((topic, index) => (
              <div
                key={topic}
                className="rounded-xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-[#E5B82E] hover:shadow-md"
              >
                <p className="text-3xl font-extrabold text-[#FF7043]">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-4 font-bold text-slate-800">{topic}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRAINING METHODS */}
      <section className="bg-[#F8FAFC] py-20">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="Learning Experience"
            title="Training Methods"
            description="A combination of classroom learning, practical exercises and industry exposure."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {trainingMethods.map((method, index) => (
              <div
                key={method}
                className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-6"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#E5B82E]/20 font-bold text-[#A67C00]">
                  {index + 1}
                </span>
                <p className="font-semibold text-slate-800">{method}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SEVEN DAY PROGRAM */}
      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 md:grid-cols-2">
          <div>
            <p className="font-bold uppercase tracking-widest text-[#A67C00]">
              Special Training Initiative
            </p>
            <h2 className="mt-5 text-3xl font-extrabold text-slate-800 md:text-4xl">
              7-Day Pre-Placement Training Program
            </h2>
            <p className="mt-6 leading-8 text-slate-600">
              A focused training program for fresh graduates and aspiring
              professionals preparing for opportunities in banking and
              financial services.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5">
                <p className="text-sm text-slate-500">Training Mode</p>
                <p className="mt-2 font-bold text-slate-800">Online / Offline</p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5">
                <p className="text-sm text-slate-500">Program Fee</p>
                <p className="mt-2 font-bold text-slate-800">₹10,000 + GST</p>
              </div>
            </div>
            <p className="mt-5 text-sm leading-6 text-slate-500">
              Confirm current fees and applicable taxes with Pheenix India
              before publishing or accepting enrolments.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-8 md:p-10">
            <h3 className="text-2xl font-extrabold text-slate-800">
              Training Modules
            </h3>
            <div className="mt-7 space-y-5">
              {trainingTopics.map((topic, index) => (
                <div key={topic} className="flex items-start gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#E5B82E]/20 text-sm font-bold text-[#A67C00]">
                    {index + 1}
                  </span>
                  <p className="pt-1 font-medium text-slate-700">{topic}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ELIGIBILITY AND SELECTION */}
      <section className="bg-[#F8FAFC] py-20">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="Candidate Information"
            title="Eligibility & Selection Process"
            description="Requirements may vary depending on the training program and employer."
          />

          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-8">
              <h3 className="text-2xl font-bold text-slate-800">
                Eligibility Criteria
              </h3>
              <div className="mt-6 space-y-4 text-slate-600">
                <p>✓ Fresh graduates</p>
                <p>✓ Candidates with basic banking-sector experience</p>
                <p>✓ Indicative age range: 21–28 years</p>
                <p>✓ Course fees depend on the selected program</p>
              </div>
              <p className="mt-5 text-xs leading-6 text-slate-500">
                Age, qualification and experience requirements must be
                confirmed for each specific opportunity.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-8">
              <h3 className="text-2xl font-bold text-slate-800">
                Selection Process
              </h3>
              <div className="mt-6 space-y-4 text-slate-600">
                <p>01. Pre-Placement Talk</p>
                <p>02. Candidate Screening</p>
                <p>03. Interview Preparation</p>
                <p>04. Training and Assessment</p>
                <p>05. Employer Interview, where applicable</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CAREER OPPORTUNITIES */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="Career Opportunities"
            title="Build Your Professional Future"
            description="Explore potential career paths across banking, financial services, NBFCs and insurance."
          />

          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-8">
              <h3 className="text-2xl font-bold text-slate-800">
                Indicative Salary Range
              </h3>
              <p className="mt-5 text-4xl font-extrabold text-[#FF7043]">
                3.5–12 LPA+
              </p>
              <p className="mt-4 leading-7 text-slate-600">
                Actual salary depends on the employer, job role, candidate
                profile, experience and prevailing industry standards.
                This range is indicative and is not a guaranteed offer.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-8">
              <h3 className="text-2xl font-bold text-slate-800">
                Career Growth Paths
              </h3>
              <div className="mt-6 space-y-4">
                {careerRoles.map((role) => (
                  <div key={role} className="flex items-center gap-3">
                    <span className="text-[#FF7043]">✦</span>
                    <p className="font-semibold text-slate-700">{role}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section className="bg-[#F8FAFC] py-20">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="Learning Recognition"
            title="Certification Opportunities"
            description="Certification availability depends on the program, awarding institution and applicable authorization."
          />
          <div className="grid gap-6 md:grid-cols-3">
            {certifications.map((certification) => (
              <div
                key={certification}
                className="rounded-xl border border-slate-200 bg-white p-7 text-center"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#E5B82E]/20 text-2xl text-[#A67C00]">
                  ★
                </div>
                <h3 className="mt-5 font-bold text-slate-800">
                  {certification}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BANK AND FINANCIAL INSTITUTION LOGOS */}
      <ClientLogoSection />

      {/* FINAL CTA */}
      <section className="bg-[#F8FAFC] py-20">
        <div className="mx-auto max-w-5xl rounded-3xl border border-[#E5B82E]/40 bg-white px-6 py-16 text-center shadow-sm md:px-12">
          <p className="font-bold uppercase tracking-widest text-[#A67C00]">
            Pheenix India Banking Academy
          </p>
          <h2 className="mt-5 text-3xl font-extrabold text-slate-800 md:text-5xl">
            Start Your Banking Career Journey
          </h2>
          <p className="mx-auto mt-6 max-w-2xl leading-8 text-slate-600">
            Contact our team to learn about banking training, eligibility,
            enrolment and career development opportunities.
          </p>
          <a
            href="/contact"
            className="mt-9 inline-block rounded-full bg-[#E5B82E] px-9 py-4 font-bold text-slate-900 transition hover:bg-[#FF7043] hover:text-white"
          >
            Contact Pheenix India →
          </a>
        </div>
      </section>
    </main>
  );
}
