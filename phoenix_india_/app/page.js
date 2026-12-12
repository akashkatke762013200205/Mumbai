
import Link from "next/link";
import MovingLogos from "./components/MovingLogos";

const services = [
  {
    number: "01",
    title: "Apprenticeship Programs",
    description:
      "NAPS and NATS apprenticeship support, registration coordination and industry exposure.",
    tag: "For Establishments",
    href: "/services/apprenticeship",
  },
  {
    number: "02",
    title: "Manpower Solutions",
    description:
      "Reliable workforce solutions connecting skilled talent with business requirements.",
    tag: "Workforce Solutions",
    href: "/services/manpower",
  },
  {
    number: "03",
    title: "HR Management Services",
    description:
      "Professional HR support, recruitment coordination and employee management solutions.",
    tag: "For Businesses",
    href: "/services/hr",
  },
  {
    number: "04",
    title: "Banking & BFSI Training",
    description:
      "Industry-oriented training for banking, finance, sales and relationship management.",
    tag: "Career Development",
    href: "/programs",
  },
  {
    number: "05",
    title: "Skill Development",
    description:
      "Practical learning and professional development to prepare candidates for the workplace.",
    tag: "For Candidates",
    href: "/programs",
  },
  {
    number: "06",
    title: "Business Solutions",
    description:
      "Structured business support designed to help organisations grow and operate efficiently.",
    tag: "Business Growth",
    href: "/services",
  },
];

const benefits = [
  "Industry-oriented training and development",
  "Apprenticeship program coordination",
  "Workforce and manpower support",
  "Professional career development",
  "Business-focused HR solutions",
  "Learning and employment opportunities",
];

export default function Home() {
  return (
    <main className="overflow-hidden bg-white text-gray-800">

      {/* HERO SECTION */}
      <section className="relative flex min-h-screen flex-col overflow-hidden bg-gray-900">

        {/* BACKGROUND VIDEO */}
        <video
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/images/hero-poster.jpg"
        >
          <source
            src="/videos/home-background.mp4"
            type="video/mp4"
          />
          Your browser does not support the video tag.
        </video>

        {/* VIDEO OVERLAY */}
        <div className="absolute inset-0 z-[1] bg-black/40" />

        {/* DECORATIVE LIGHT */}
        <div className="pointer-events-none absolute -right-40 top-10 z-[2] h-96 w-96 rounded-full bg-[#FF2800]/20 blur-[120px]" />

        <div className="pointer-events-none absolute -bottom-40 left-0 z-[2] h-96 w-96 rounded-full bg-yellow-400/15 blur-[120px]" />

        {/* HERO CONTENT */}
        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center px-6 pb-24 pt-32 lg:px-10">

          <div className="max-w-3xl">

            <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-white/30 bg-white/10 px-5 py-2 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-yellow-400" />

              <span className="text-xs font-bold uppercase tracking-[0.2em] text-white">
                Your Growth & Skill Development Partner
              </span>
            </div>

            <h1 className="text-5xl font-extrabold leading-[1.08] tracking-tight text-white md:text-6xl lg:text-7xl">
              FROM DREAMS
              <br />
              <span className="text-[#FF2800]">
                TO REALITY.
              </span>
            </h1>

            <div className="my-7 h-1.5 w-24 rounded-full bg-[#FF2800]" />

            <p className="max-w-2xl text-lg leading-8 text-white/90 md:text-xl">
              Empowering businesses and individuals through
              apprenticeship, skill development, manpower and
              workforce solutions.
            </p>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-white/75 md:text-base">
              PHEENIX INDIA is committed to bringing dignity to all
              professions by creating opportunities, developing
              capabilities and supporting sustainable growth.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">

              <Link
                href="/about"
                className="rounded-lg border border-white/70 bg-white/10 px-8 py-4 text-sm font-bold text-white backdrop-blur-md transition hover:bg-white hover:text-gray-900"
              >
                Discover Our Company →
              </Link>

              <Link
                href="/contact"
                className="rounded-lg border border-white/70 bg-white/10 px-8 py-4 text-sm font-bold text-white backdrop-blur-md transition hover:bg-white hover:text-gray-900"
              >
                Contact Us
              </Link>

            </div>

          </div>
        </div>

        {/* BOTTOM INDICATOR */}
        <div className="relative z-10 h-1.5 w-full bg-white/20">
          <div className="h-full w-1/3 bg-yellow-400" />
        </div>

      </section>

      {/* COMPANY LOGO SLIDER */}
      <MovingLogos />

      {/* ABOUT SECTION */}
      <section className="relative overflow-hidden bg-gray-950 py-24 text-white">

        <div className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-[#FF2800]/10 blur-[100px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2 lg:px-10">

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-yellow-400">
              About PHEENIX INDIA
            </p>

            <h2 className="mt-5 text-4xl font-extrabold leading-tight md:text-5xl">
              Bringing Dignity
              <br />
              <span className="text-yellow-400">
                To All Professions.
              </span>
            </h2>

            <div className="my-7 h-1.5 w-20 rounded-full bg-[#FF2800]" />

            <p className="leading-8 text-gray-300">
              PHEENIX INDIA is focused on empowering businesses and
              individuals through skill development, apprenticeship
              support, manpower management and professional training.
            </p>

            <p className="mt-5 leading-8 text-gray-300">
              We believe that every individual deserves access to
              opportunities that support professional growth,
              confidence and a better future.
            </p>

            <Link
              href="/about"
              className="mt-8 inline-flex rounded-lg bg-yellow-400 px-7 py-4 font-bold text-gray-950 transition hover:bg-yellow-300"
            >
              Know More About Us →
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

            {[
              {
                title: "Our Mission",
                text: "To create meaningful opportunities through innovation, skill development and inclusive growth.",
              },
              {
                title: "Our Vision",
                text: "To become a leading force in entrepreneurship, innovation and sustainable transformation.",
              },
              {
                title: "Innovation-Driven",
                text: "Encouraging continuous learning and practical solutions.",
              },
              {
                title: "Impact-Oriented",
                text: "Creating value for individuals, businesses and communities.",
              },
            ].map((item, index) => (
              <div
                key={item.title}
                className={`rounded-2xl border border-white/10 p-7 ${
                  index % 2 === 0
                    ? "bg-white/10"
                    : "bg-[#FF2800]/10"
                }`}
              >
                <span className="text-sm font-extrabold text-yellow-400">
                  0{index + 1}
                </span>

                <h3 className="mt-4 text-xl font-bold">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-300">
                  {item.text}
                </p>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="bg-gray-50 py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">

          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">

            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.25em] text-[#FF2800]">
                Our Expertise
              </p>

              <h2 className="mt-4 text-3xl font-extrabold text-gray-900 md:text-5xl">
                Business & Workforce
                <span className="text-[#FF2800]"> Solutions.</span>
              </h2>

              <p className="mt-5 max-w-2xl leading-8 text-gray-600">
                Comprehensive services designed to support
                organisations, develop talent and create sustainable
                professional opportunities.
              </p>
            </div>

            <Link
              href="/services"
              className="inline-flex shrink-0 items-center font-bold text-[#FF2800]"
            >
              View All Services →
            </Link>

          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

            {services.map((service) => (
              <Link
                href={service.href}
                key={service.number}
                className="group rounded-2xl border border-gray-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-yellow-400 hover:shadow-xl"
              >
                <div className="flex items-center justify-between">
                  <span className="text-3xl font-extrabold text-yellow-500">
                    {service.number}
                  </span>

                  <span className="rounded-full bg-[#FF2800]/5 px-3 py-2 text-xs font-bold text-[#FF2800]">
                    {service.tag}
                  </span>
                </div>

                <h3 className="mt-8 text-xl font-extrabold text-gray-900 transition group-hover:text-[#FF2800]">
                  {service.title}
                </h3>

                <p className="mt-4 min-h-20 text-sm leading-7 text-gray-600">
                  {service.description}
                </p>

                <div className="mt-6 flex items-center gap-2 text-sm font-bold text-[#FF2800]">
                  Explore Service
                  <span className="transition group-hover:translate-x-2">
                    →
                  </span>
                </div>
              </Link>
            ))}

          </div>
        </div>
      </section>

      {/* COMMITMENT SECTION */}
      <section className="bg-white py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2 lg:px-10">

          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.25em] text-[#FF2800]">
              Our Commitment
            </p>

            <h2 className="mt-4 text-4xl font-extrabold leading-tight text-gray-900 md:text-5xl">
              Creating Opportunities.
              <span className="text-[#FF2800]">
                {" "}Enabling Growth.
              </span>
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              Our approach is built around practical learning,
              professional development and business-focused
              solutions. We aim to help people and organisations
              move forward with confidence.
            </p>

            <Link
              href="/programs"
              className="mt-8 inline-flex rounded-lg bg-gray-900 px-7 py-4 font-bold text-white transition hover:bg-[#FF2800]"
            >
              Explore Our Programs →
            </Link>
          </div>

          <div className="rounded-3xl bg-gray-50 p-8 md:p-10">

            <h3 className="text-2xl font-extrabold text-gray-900">
              Why Choose PHEENIX INDIA?
            </h3>

            <div className="mt-8 space-y-5">

              {benefits.map((benefit) => (
                <div key={benefit} className="flex items-start gap-4">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-yellow-400 text-sm font-extrabold text-gray-900">
                    ✓
                  </span>

                  <p className="pt-1 font-medium text-gray-700">
                    {benefit}
                  </p>
                </div>
              ))}

            </div>

          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="relative overflow-hidden bg-[#FF2800] py-20 text-white">

        <div className="pointer-events-none absolute -right-20 -top-40 h-96 w-96 rounded-full border-[50px] border-white/10" />

        <div className="pointer-events-none absolute -bottom-40 -left-20 h-96 w-96 rounded-full border-[50px] border-white/10" />

        <div className="relative mx-auto max-w-5xl px-6 text-center">

          <p className="text-xs font-extrabold uppercase tracking-[0.25em] text-yellow-200">
            Let's Build The Future Together
          </p>

          <h2 className="mt-5 text-4xl font-extrabold leading-tight md:text-6xl">
            Ready to Take the
            <br />
            Next Step?
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-white/90">
            Whether you are an organisation looking for workforce
            solutions or an individual exploring career opportunities,
            connect with PHEENIX INDIA.
          </p>

          <Link
            href="/contact"
            className="mt-9 inline-flex rounded-lg bg-white px-9 py-4 font-extrabold text-[#FF2800] shadow-xl transition hover:-translate-y-1 hover:bg-yellow-300 hover:text-gray-900"
          >
            Get In Touch →
          </Link>

        </div>
      </section>

    </main>
  );
}
