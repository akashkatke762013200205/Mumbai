
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white px-6 py-12 text-slate-700">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-3">

        {/* COMPANY INFORMATION */}
        <div>
          {/* LOGO */}
          <Link href="/" className="inline-flex shrink-0 items-center">
            <img
              src="/phoenix-logo1.jpeg"
              alt="Phoenix India Logo"
              className="h-20 w-72 object-contain object-left"
            />
          </Link>

          <div className="mt-3 h-1 w-16 rounded-full bg-[#E5B82E]" />

          <p className="mt-5 max-w-sm text-sm leading-7 text-slate-600">
            Skilling, staffing, apprenticeship and career development
            solutions. Connecting talent with opportunities and
            strengthening businesses.
          </p>

          {/* LINKEDIN PROFILE */}
          <div className="mt-5 flex items-center gap-3">
            <a
              href="https://www.linkedin.com/in/bigvision-mumbai-b34371447/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Phoenix India LinkedIn Profile"
              className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#0A66C2] text-white transition duration-300 hover:-translate-y-1 hover:bg-[#004182] hover:shadow-lg"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-6 w-6"
              >
                <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.61 0 4.28 2.38 4.28 5.47v6.27ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12Zm1.78 13.02H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z" />
              </svg>
            </a>

            <span className="text-sm font-medium text-slate-600">
            </span>
          </div>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h3 className="mb-5 text-lg font-bold text-slate-800">
            Quick Links
          </h3>

          <div className="flex flex-col gap-3 text-sm text-slate-600">
            <Link className="transition hover:text-[#FF7043]" href="/">
              Home
            </Link>

            <Link className="transition hover:text-[#FF7043]" href="/about">
              About Us
            </Link>

            <Link className="transition hover:text-[#FF7043]" href="/services">
              Services
            </Link>

            <Link className="transition hover:text-[#FF7043]" href="/programs">
              Programs
            </Link>

            <Link className="transition hover:text-[#FF7043]" href="/careers">
              Careers
            </Link>

            <Link className="transition hover:text-[#FF7043]" href="/contact">
              Contact
            </Link>
          </div>
        </div>

        {/* OUR SERVICES */}
        <div>
          <h3 className="mb-5 text-lg font-bold text-slate-800">
            Our Services
          </h3>

          <ul className="space-y-3 text-sm text-slate-600">
            <li>Apprenticeship Programs</li>
            <li>Manpower Solutions</li>
            <li>HR Solutions</li>
            <li>Training & Development</li>
            <li>BFSI Training</li>
            <li>Career Development</li>
          </ul>
        </div>

      </div>

      {/* COPYRIGHT */}
      <div className="mx-auto mt-10 max-w-7xl border-t border-slate-200 pt-6 text-center">
        <p className="text-xs text-slate-500">
          ©Phoenix India. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
