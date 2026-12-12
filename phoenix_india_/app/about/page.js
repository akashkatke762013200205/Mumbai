
const partners = [
  "RALPH RYKER LEARNING",
  "U NEXT LEARNING (A unit of Manipal Group)",
  "NIIT FOUNDATION",
];

const programs = [
  {
    number: "01",
    title: "Banking Training Program",
    description:
      "Industry-oriented banking and financial services training to prepare candidates for career opportunities in BFSI.",
  },
  {
    number: "02",
    title: "Civil Services Examination Preparation",
    description:
      "Preparation support for competitive examinations, including UPSC and OSSC, through structured learning.",
  },
  {
    number: "03",
    title: "Apprenticeship Embedded Degree Program",
    description:
      "Academic learning combined with practical industry exposure and apprenticeship opportunities.",
  },
];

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
          description="Organizations across the banking, finance and insurance sectors represented in our industry network."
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
          Company logos are the property of their respective owners. Their
          display indicates industry relevance and does not, by itself,
          establish a formal partnership, endorsement or placement agreement.
        </p>
      </div>
    </section>
  );
}

export default function AboutPage() {
  return (
    <main className="overflow-hidden bg-white text-slate-700">

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-white py-24 md:py-32">
        <div className="absolute -right-20 top-0 h-80 w-80 rounded-full bg-[#E5B82E]/15 blur-3xl" />
        <div className="absolute -bottom-20 left-0 h-72 w-72 rounded-full bg-[#FF7043]/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6">
          <div className="max-w-4xl">
            <p className="mb-5 font-bold uppercase tracking-[0.25em] text-[#A67C00]">
              About Pheenix India
            </p>

            <h1 className="text-4xl font-extrabold leading-tight text-slate-800 md:text-6xl">
              Empowering People.
              <span className="block text-[#FF7043]">
                Building Careers.
              </span>
              Transforming Businesses.
            </h1>

            <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-600">
              Creating opportunities through skill development, industry
              partnerships, training, recruitment and workforce solutions.
            </p>

            <a
              href="/contact"
              className="mt-9 inline-block rounded-full bg-[#E5B82E] px-8 py-4 font-bold text-slate-900 transition hover:bg-[#FF7043] hover:text-white"
            >
              Connect With Us →
            </a>
          </div>
        </div>
      </section>

      {/* ABOUT COMPANY */}
      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 md:grid-cols-2">
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-[#A67C00]">
              Who We Are
            </p>

            <h2 className="text-3xl font-extrabold leading-tight text-slate-800 md:text-4xl">
              Building Skills.
              <span className="block text-[#FF7043]">
                Creating Opportunities.
              </span>
            </h2>

            <div className="mt-7 space-y-5 leading-8 text-slate-600">
              <p>
                Pheenix India Services Solutions is an organization focused
                on skill development, employability, workforce solutions and
                career advancement.
              </p>

              <p>
                Registered under the Companies Act, 2013, with its
                headquarters in Mumbai, Maharashtra, the organization aims
                to contribute to India's growing employment and skill
                development ecosystem.
              </p>

              <p>
                We work towards connecting aspiring candidates with
                structured training, practical exposure and employment
                opportunities across organized and unorganized sectors.
              </p>

              <p>
                Our approach focuses on bringing dignity to all professions
                while supporting businesses with skilled and capable
                manpower.
              </p>
            </div>
          </div>

          {/* OUR APPROACH */}
          <div className="rounded-3xl border border-slate-200 bg-[#F8FAFC] p-8 shadow-sm md:p-12">
            <p className="text-sm font-bold uppercase tracking-widest text-[#A67C00]">
              Our Approach
            </p>

            <h3 className="mt-5 text-3xl font-extrabold text-slate-800">
              Skill Development to Employment
            </h3>

            <p className="mt-5 leading-8 text-slate-600">
              We aim to create a structured bridge between candidates,
              educational institutions, training organizations and industry
              requirements.
            </p>

            <div className="mt-9 space-y-5">
              {["Learn", "Develop", "Prepare", "Connect"].map((item, index) => (
                <div key={item} className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E5B82E] font-bold text-slate-900">
                    {index + 1}
                  </div>

                  <p className="text-lg font-semibold text-slate-700">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PARTNERSHIPS */}
      <section className="bg-[#F8FAFC] py-20">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="Learning & Placement Associations"
            title="Our Learning Network"
            description="Working towards expanding learning access, industry exposure and career opportunities through institutional associations and program collaborations."
          />

          <div className="grid gap-6 md:grid-cols-3">
            {partners.map((partner, index) => (
              <div
                key={partner}
                className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm transition hover:-translate-y-1 hover:border-[#E5B82E] hover:shadow-lg"
              >
                <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-[#E5B82E]/20 text-2xl font-extrabold text-[#A67C00]">
                  {index + 1}
                </div>

                <h3 className="text-xl font-bold text-slate-800">
                  {partner}
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-500">
                  Learning, training and career development association.
                </p>
              </div>
            ))}
          </div>

          <p className="mt-7 text-center text-xs leading-6 text-slate-500">
            Specific services and placement arrangements are subject to
            applicable agreements and program terms.
          </p>
        </div>
      </section>

      {/* MISSION AND VISION */}
      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 md:grid-cols-2">

          <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-9 shadow-sm md:p-12">
            <p className="font-bold uppercase tracking-widest text-[#A67C00]">
              Our Mission
            </p>

            <h2 className="mt-5 text-3xl font-extrabold text-slate-800">
              What Drives Us
            </h2>

            <p className="mt-6 leading-8 text-slate-600">
              To deliver exceptional value through innovative ideas,
              strategic solutions and committed partnerships, ensuring that
              every collaboration results in lasting impact and measurable
              success.
            </p>

            <div className="mt-8 space-y-4">
              {["Innovation-Driven", "Growth-Focused", "Impact-Oriented"].map(
                (item) => (
                  <div key={item} className="flex items-center gap-3">
                    <span className="text-[#FF7043]">✦</span>
                    <span className="font-semibold text-slate-700">{item}</span>
                  </div>
                )
              )}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-9 shadow-sm md:p-12">
            <p className="font-bold uppercase tracking-widest text-[#A67C00]">
              Our Vision
            </p>

            <h2 className="mt-5 text-3xl font-extrabold text-slate-800">
              Creating a Better Tomorrow
            </h2>

            <p className="mt-6 leading-8 text-slate-600">
              To be a leading force in entrepreneurship, driving innovation,
              transformation and sustainable growth across industries,
              while empowering businesses to shape a better tomorrow.
            </p>

            <div className="mt-8 rounded-xl bg-[#E5B82E]/15 p-5">
              <p className="font-semibold text-[#A67C00]">
                Empowering people. Strengthening businesses. Transforming
                futures.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* HIRE TRAIN DEPLOY */}
      <section className="bg-[#F8FAFC] py-20">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="Our Business Model"
            title="Hire, Train & Deploy"
            description="A structured approach designed to prepare candidates for industry requirements and connect them with suitable opportunities."
          />

          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                number: "01",
                title: "Hire",
                description:
                  "Identify fresh graduates and aspiring candidates through career counselling, screening and assessments.",
              },
              {
                number: "02",
                title: "Train",
                description:
                  "Develop aptitude, reasoning, communication, banking knowledge and professional workplace skills.",
              },
              {
                number: "03",
                title: "Deploy",
                description:
                  "Connect trained candidates with relevant recruitment opportunities in India and abroad, subject to eligibility and employer requirements.",
              },
            ].map((item) => (
              <div
                key={item.number}
                className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:border-[#E5B82E] hover:shadow-xl"
              >
                <p className="text-5xl font-extrabold text-[#FF7043]">
                  {item.number}
                </p>

                <h3 className="mt-5 text-2xl font-bold text-slate-800">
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

      {/* PROGRAMS */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="What We Offer"
            title="Our Programs"
            description="Structured training and development initiatives designed to improve employability and professional capabilities."
          />

          <div className="grid gap-6 md:grid-cols-3">
            {programs.map((program) => (
              <div
                key={program.number}
                className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:border-[#E5B82E] hover:shadow-lg"
              >
                <p className="text-4xl font-extrabold text-[#FF7043]">
                  {program.number}
                </p>

                <h3 className="mt-6 text-xl font-bold text-slate-800">
                  {program.title}
                </h3>

                <p className="mt-4 leading-7 text-slate-600">
                  {program.description}
                </p>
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
            title="Our Training Methods"
            description="A combination of classroom learning, practical exercises and industry exposure."
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {trainingMethods.map((method, index) => (
              <div
                key={method}
                className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-6 transition hover:border-[#E5B82E] hover:shadow-md"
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

      {/* 7 DAY TRAINING */}
      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 md:grid-cols-2">

          <div>
            <p className="font-bold uppercase tracking-widest text-[#A67C00]">
              Special Training Initiative
            </p>

            <h2 className="mt-5 text-3xl font-extrabold leading-tight text-slate-800 md:text-4xl">
              7-Day Pre-Placement Training Program
            </h2>

            <p className="mt-6 leading-8 text-slate-600">
              A focused training program for fresh graduates and aspiring
              professionals looking to prepare for opportunities in banking
              and financial services.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5">
                <p className="text-sm text-slate-500">Training Mode</p>
                <p className="mt-2 font-bold text-slate-800">
                  Online / Offline
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5">
                <p className="text-sm text-slate-500">Program Fee</p>
                <p className="mt-2 font-bold text-slate-800">
                  ₹10,000 + GST
                </p>
              </div>
            </div>

            <p className="mt-5 text-sm leading-6 text-slate-500">
              Discounts may be available for deserving candidates, subject
              to program terms.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-8 shadow-sm md:p-10">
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

      {/* ELIGIBILITY */}
      <section className="bg-[#F8FAFC] py-20">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="Candidate Information"
            title="Eligibility & Selection Process"
            description="Candidate eligibility and selection requirements may vary according to the specific program and employer."
          />

          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
              <h3 className="text-2xl font-bold text-slate-800">
                Eligibility Criteria
              </h3>

              <div className="mt-6 space-y-4 text-slate-600">
                <p>✓ Fresh graduates</p>
                <p>✓ Candidates with basic banking-sector experience</p>
                <p>✓ Indicative age range: 21–28 years</p>
                <p>✓ Course fees vary depending on the program</p>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
              <h3 className="text-2xl font-bold text-slate-800">
                Selection Process
              </h3>

              <div className="mt-6 space-y-4 text-slate-600">
                <p>01. Pre-Placement Talk</p>
                <p>02. Interview Preparation</p>
                <p>03. Online / Offline Training</p>
                <p>04. Client Interview – Face to Face / Online</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CAREER GROWTH */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="Career Opportunities"
            title="Build Your Professional Future"
            description="Training and recruitment opportunities across banking, financial services, insurance and related industries."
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
                Salary packages and additional benefits depend on the
                employer, job role, candidate profile, experience and
                prevailing industry standards. This is not a guaranteed
                salary offer.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-8">
              <h3 className="text-2xl font-bold text-slate-800">
                Career Growth Paths
              </h3>

              <div className="mt-6 space-y-4">
                {careerRoles.map((role) => (
                  <div key={role} className="flex items-center gap-3">
                    <span className="text-[#FF7043]"></span>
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
                className="rounded-xl border border-slate-200 bg-white p-7 text-center transition hover:border-[#E5B82E] hover:shadow-md"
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

      {/* BANKING & FINANCIAL INSTITUTIONS */}
      <ClientLogoSection />

      {/* FINAL CTA */}
      <section className="bg-[#F8FAFC] py-20">
        <div className="mx-auto max-w-5xl rounded-3xl border border-[#E5B82E]/40 bg-white px-6 py-16 text-center shadow-sm md:px-12">
          <p className="font-bold uppercase tracking-widest text-[#A67C00]">
            Let's Build the Future Together
          </p>

          <h2 className="mt-5 text-3xl font-extrabold text-slate-800 md:text-5xl">
            Your Growth Is Our Commitment
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-slate-600">
            Connect with Pheenix India to explore training, apprenticeship,
            recruitment and workforce development opportunities.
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
