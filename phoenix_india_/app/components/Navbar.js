
"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";

const links = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Programs", href: "/programs" },
  { name: "Careers", href: "/careers" },
  { name: "Contact", href: "/contact" },
];

const services = [
  {
    name: "BANKING",
    desc: "Banking and Financial Services Training",
    href: "/services/banking",
  },
  {
    name: "NAPS",
    desc: "National Apprenticeship Promotion Scheme",
    href: "/services/naps",
  },
  {
    name: "NATS",
    desc: "National Apprenticeship Training Scheme",
    href: "/services/nats",
  },
  {
    name: "Apprenticeship Management",
    desc: "Complete apprenticeship solutions",
    href: "/services/apprenticeship-management",
  },
  {
    name: "Manpower Management Services",
    desc: "Workforce and manpower solutions",
    href: "/services/manpower-management",
  },
  {
    name: "HR Management Services",
    desc: "Professional HR management solutions",
    href: "/services/hr-management",
  },
];

export default function Navbar() {
  const pathname = usePathname();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [serviceOpen, setServiceOpen] = useState(false);

  const closeMenus = () => {
    setMobileOpen(false);
    setServiceOpen(false);
  };

  const isActive = (href) => pathname === href;

  // NAVIGATION LINK COLORS
  const linkClass = (href) =>
    `whitespace-nowrap text-sm font-semibold transition-colors duration-200 ${
      isActive(href)
        ? "text-[#C2410C]"
        : "text-white hover:text-[#C2410C]"
    }`;

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-transparent backdrop-blur-none">

      {/* MAIN NAVBAR */}
      <nav className="mx-auto flex min-h-[88px] max-w-[1450px] items-center justify-between gap-6 px-6 lg:px-8">

        {/* LOGO */}
        <Link
          href="/"
          onClick={closeMenus}
          className="flex shrink-0 items-center rounded-md bg-white/95 px-3 py-1.5 shadow-sm"
        >
          <img
            src="/phoenix-logo1.jpeg"
            alt="Phoenix India"
            className="h-[40px] w-[480px] max-w-[26vw] object-contain object-left"
          />
        </Link>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden flex-1 items-center justify-center gap-7 xl:flex">

          {/* HOME AND ABOUT */}
          {links.slice(0, 2).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={linkClass(link.href)}
            >
              {link.name}
            </Link>
          ))}

          {/* SERVICES BUTTON */}
          <div
            onMouseEnter={() => setServiceOpen(true)}
            onMouseLeave={() => setServiceOpen(false)}
          >
            <button
              type="button"
              onClick={() => setServiceOpen(!serviceOpen)}
              aria-expanded={serviceOpen}
              className={`flex items-center gap-2 whitespace-nowrap py-4 text-sm font-semibold transition-colors ${
                pathname.startsWith("/services")
                  ? "text-[#C2410C]"
                  : "text-white hover:text-[#C2410C]"
              }`}
            >
              Services

              <span
                className={`text-[10px] transition-transform duration-200 ${
                  serviceOpen ? "rotate-180" : ""
                }`}
              >
                ▼
              </span>
            </button>
          </div>

          {/* PROGRAMS, CAREERS AND CONTACT */}
          {links.slice(2).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={linkClass(link.href)}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* DESKTOP CONTACT BUTTON */}
        <Link
          href="/contact"
          className="hidden shrink-0 whitespace-nowrap rounded-lg bg-[#C2410C] px-5 py-3 text-sm font-bold text-white shadow-sm transition-all hover:-translate-y-1 hover:bg-[#9A3412] hover:shadow-lg xl:block"
        >
          Get In Touch
        </Link>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          onClick={() => {
            setMobileOpen(!mobileOpen);
            setServiceOpen(false);
          }}
          aria-label="Toggle navigation"
          aria-expanded={mobileOpen}
          className="rounded-lg border border-white/30 bg-black/25 px-3 py-2 text-xl text-white transition-colors hover:border-[#C2410C] hover:text-[#C2410C] xl:hidden"
        >
          {mobileOpen ? "✕" : "☰"}
        </button>

      </nav>

      {/* FULL-WIDTH SERVICES DROPDOWN */}
      <div
        onMouseEnter={() => setServiceOpen(true)}
        onMouseLeave={() => setServiceOpen(false)}
        className={`fixed left-0 top-[88px] z-50 hidden max-h-[calc(100vh-88px)] w-full overflow-y-auto transition-all duration-300 xl:block ${
          serviceOpen
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-3 opacity-0"
        }`}
      >
        <div className="border-t border-gray-200 bg-white shadow-2xl">

          {/* THREE COLUMN LAYOUT */}
          <div className="mx-auto grid max-w-[1450px] grid-cols-3 gap-10 px-10 py-10">

            {/* FIRST COLUMN - BUSINESS SOLUTIONS */}
            <div>
              <h3 className="mb-5 border-b border-gray-200 pb-3 text-sm font-bold uppercase tracking-widest text-[#C2410C]">
                Business Solutions
              </h3>

              {services.slice(3).map((service) => (
                <Link
                  key={service.href}
                  href={service.href}
                  onClick={closeMenus}
                  className="mb-5 block text-sm font-semibold text-[#374151] transition-colors hover:translate-x-1 hover:text-[#C2410C]"
                >
                  {service.name}

                  <span className="mt-1 block text-xs font-normal text-gray-500">
                    {service.desc}
                  </span>
                </Link>
              ))}
            </div>

            {/* SECOND COLUMN - TRAINING PROGRAMS */}
            <div>
              <h3 className="mb-5 border-b border-gray-200 pb-3 text-sm font-bold uppercase tracking-widest text-[#C2410C]">
                Training Programs
              </h3>

              {services.slice(0, 3).map((service) => (
                <Link
                  key={service.href}
                  href={service.href}
                  onClick={closeMenus}
                  className="mb-4 block text-sm font-semibold text-[#374151] transition-colors hover:translate-x-1 hover:text-[#C2410C]"
                >
                  {service.name}

                  <span className="mt-1 block text-xs font-normal text-gray-500">
                    {service.desc}
                  </span>
                </Link>
              ))}
            </div>

            {/* THIRD COLUMN - GET IN TOUCH */}
            <div>
              <h3 className="mb-5 border-b border-gray-200 pb-3 text-sm font-bold uppercase tracking-widest text-[#C2410C]">
                Get In Touch
              </h3>

              <p className="text-sm leading-7 text-gray-600">
                Office No. 206, 2nd Floor,
                <br />
                Crescent Business Park,
                <br />
                Andheri East, Mumbai - 400072.
              </p>

              <a
                href="tel:+919619571195"
                className="mt-4 block text-sm text-gray-700 hover:text-[#C2410C]"
              >
                +91 9619571195
              </a>

              <a
                href="mailto:contact-mh@phoenixindiabvi.com"
                className="mt-2 block break-words text-sm text-gray-700 hover:text-[#C2410C]"
              >
                contact-mh@phoenixindiabvi.com
              </a>

              <Link
                href="/contact"
                onClick={closeMenus}
                className="mt-6 inline-block rounded-lg bg-[#C2410C] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#9A3412]"
              >
                Contact Us →
              </Link>
            </div>

          </div>

          {/* BOTTOM STRIP */}
          <div className="border-t border-gray-200 bg-gray-50 px-8 py-4 text-center">
            <p className="text-xs tracking-wide text-gray-500">
              PHEENIX INDIA SERVICE SOLUTIONS | FROM DREAMS TO REALITY
            </p>
          </div>

        </div>
      </div>

      {/* MOBILE NAVIGATION */}
      {mobileOpen && (
        <div className="border-t border-white/15 bg-black/90 px-5 py-4 shadow-xl backdrop-blur-md xl:hidden">

          {/* HOME AND ABOUT */}
          {links.slice(0, 2).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={closeMenus}
              className={`block border-b border-white/10 py-3 text-sm font-semibold ${
                isActive(link.href)
                  ? "text-[#C2410C]"
                  : "text-white hover:text-[#C2410C]"
              }`}
            >
              {link.name}
            </Link>
          ))}

          {/* MOBILE SERVICES */}
          <button
            type="button"
            onClick={() => setServiceOpen(!serviceOpen)}
            aria-expanded={serviceOpen}
            className={`flex w-full items-center justify-between py-3 text-sm font-semibold ${
              pathname.startsWith("/services")
                ? "text-[#C2410C]"
                : "text-white hover:text-[#C2410C]"
            }`}
          >
            Services
            <span>{serviceOpen ? "−" : "+"}</span>
          </button>

          {/* MOBILE SERVICE LINKS */}
          {serviceOpen && (
            <div className="rounded-lg border border-white/15 bg-white/10 px-3 py-2">
              {services.map((service) => (
                <Link
                  key={service.href}
                  href={service.href}
                  onClick={closeMenus}
                  className="block border-b border-white/10 py-3 text-xs font-medium text-white transition-colors hover:text-[#C2410C]"
                >
                  {service.name}
                </Link>
              ))}
            </div>
          )}

          {/* PROGRAMS, CAREERS AND CONTACT */}
          {links.slice(2).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={closeMenus}
              className={`block border-b border-white/10 py-3 text-sm font-semibold ${
                isActive(link.href)
                  ? "text-[#C2410C]"
                  : "text-white hover:text-[#C2410C]"
              }`}
            >
              {link.name}
            </Link>
          ))}

          {/* MOBILE CONTACT BUTTON */}
          <Link
            href="/contact"
            onClick={closeMenus}
            className="mt-4 block rounded-lg bg-[#C2410C] px-5 py-3 text-center text-sm font-bold text-white transition-colors hover:bg-[#9A3412]"
          >
            Get In Touch →
          </Link>

        </div>
      )}

    </header>
  );
}
