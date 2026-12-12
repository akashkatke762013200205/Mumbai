
import Link from "next/link";

const offices = [
  // GUJARAT
  {
    state: "Gujarat",
    city: "Surat",
    phone: "+91 9619571195",
    email: "info-gj@phoenixindiabvi.com",
    addresses: [
      "317, 3rd Floor, ABC Mall (Apple Business Center), Canal Road, Near Wisdom School, Kamrej, Surat - 394180, Gujarat, India",
      "443, 4th Floor, Kashi Plaza, Opp. Signet Mall, Kamrej, Surat - 394180, Gujarat, India",
      "Shree Ganesh Trading Co. Phoenix India, Plot No. 165, Thakur Nagar, BRC Road, B/H Marathi School, Udhna, Surat - 394210, Gujarat, India",
    ],
  },
  {
    state: "Gujarat",
    city: "Ahmedabad",
    phone: "+91 7359651176",
    email: "info-gj@phoenixindiabvi.com",
    addresses: [
      "437, 4th Floor, Satva Icon, Metro Char Rasta, SP Ring Road, Vastral, Ahmedabad - 382418, Gujarat, India",
    ],
  },
  {
    state: "Gujarat",
    city: "Morbi",
    phone: "+91 9586055999 / +91 9879254881",
    email: "info-gj@phoenixindiabvi.com",
    addresses: [
      "Shakti Chamber-1, First Floor, Shop No. 30, Near Kotak Bank, 8-A National Highway, Morbi - 363642, Gujarat, India",
    ],
  },
  {
    state: "Gujarat",
    city: "Vapi",
    phone: "+91 9172635319",
    email: "info-gj@phoenixindiabvi.com",
    addresses: [
      "Office Number 308, 3rd Floor, Govinda Complex, Vapi Char Rasta, Vapi Silvasa Road, Vapi - 396195, Gujarat, India",
    ],
  },

  // MAHARASHTRA
  {
    state: "Maharashtra",
    city: "Mumbai",
    phone: "+91 9619571195",
    email: "contact-mh@phoenixindiabvi.com",
    addresses: [
      "Office No. 206, 2nd Floor, At Crescent Business Park, Samhita Complex, Andheri East, Mumbai - 400072, Maharashtra, India",
    ],
    isHeadOffice: true,
  },

  // ODISHA
  {
    state: "Odisha",
    city: "Sovarampur",
    phone: "+91 6372736260",
    email: "contact-mh@phoenixindiabvi.com",
    addresses: [
      "1st Floor, At/PO - Sovarampur, Baleshwar - 756001, Odisha, India",
    ],
  },
  {
    state: "Odisha",
    city: "Bhubaneswar",
    phone: "+91 6372736260",
    email: "contact-mh@phoenixindiabvi.com",
    addresses: [
      "Gopinathpur, Dhauli Road, Bhubaneswar - 751002, Odisha, India",
    ],
  },
  {
    state: "Odisha",
    city: "Bhubaneswar - 2",
    phone: "+91 6372736260",
    email: "contact-mh@phoenixindiabvi.com",
    addresses: [
      "No. 305, 3rd Floor, Esplanade One, Rasulgarh, Bhubaneswar - 751010, Odisha, India",
    ],
  },

  // ASSAM
  {
    state: "Assam",
    city: "Guwahati",
    phone: "+91 9168011515",
    email: "contact-mh@phoenixindiabvi.com",
    addresses: [
      "3rd Floor, Rashepriya Plaza, Lakhimi Path, Beltola Tiniali, Guwahati - 781028, Assam, India",
    ],
  },

  // UTTAR PRADESH
  {
    state: "Uttar Pradesh",
    city: "Lucknow",
    phone: "+91 9619571195",
    email: null,
    addresses: [
      "3rd Floor, Iznaa Tower, Plot No. C48, Vibhuti Khand, Gomati Nagar - 226010, Lucknow, Uttar Pradesh, India",
    ],
  },

  // MADHYA PRADESH
  {
    state: "Madhya Pradesh",
    city: "Indore",
    phone: "+91 7359231156",
    email: null,
    addresses: [
      "6-B, Kaniyakunj Nagar, Airport Road, Opp. BSF Main Road, Indore - 452005, Madhya Pradesh, India",
    ],
  },

  // UTTARAKHAND
  {
    state: "Uttarakhand",
    city: "Haridwar",
    phone: "+91 97597 21060",
    email: null,
    addresses: [
      "House No. 35, Vikas Colony, Near Shiv Dale School, Daksh Road, Jagjitpur, Haridwar - 249408, Uttarakhand, India",
    ],
  },
];

const stateOrder = [
  "Gujarat",
  "Maharashtra",
  "Odisha",
  "Assam",
  "Uttar Pradesh",
  "Madhya Pradesh",
  "Uttarakhand",
];

const getMapUrl = (address) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

const phoneLink = (phone) => {
  const firstNumber = phone.split("/")[0].trim();
  return `tel:${firstNumber.replace(/[^\d+]/g, "")}`;
};

// MAP ICON
function MapIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

// OFFICE CARD
function OfficeCard({ office }) {
  const phoneNumbers = office.phone.split("/").map((number) => number.trim());

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#E5B82E] hover:shadow-lg">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-[2px] text-[#A67C00]">
            {office.state}
          </p>

          <h3 className="mt-2 text-xl font-extrabold text-slate-800">
            {office.city}
          </h3>
        </div>

        {office.isHeadOffice && (
          <span className="rounded-full bg-[#E5B82E]/20 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wide text-[#856000]">
            Head Office
          </span>
        )}
      </div>

      <div className="mt-5 space-y-4 border-t border-slate-100 pt-5">
        {/* PHONE */}
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Phone
          </p>

          <div className="mt-1 flex flex-col gap-2">
            {phoneNumbers.map((number) => (
              <a
                key={number}
                href={phoneLink(number)}
                className="inline-block text-sm font-semibold text-slate-700 hover:text-[#FF7043]"
              >
                {number}
              </a>
            ))}
          </div>
        </div>

        {/* EMAIL */}
        {office.email && (
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Email
            </p>

            <a
              href={`mailto:${office.email}`}
              className="mt-1 inline-block break-all text-sm font-semibold text-slate-700 hover:text-[#FF7043]"
            >
              {office.email}
            </a>
          </div>
        )}

        {/* ADDRESS */}
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Office Address
          </p>

          {office.addresses.map((address, index) => (
            <div
              key={`${office.city}-${index}`}
              className="mt-3 rounded-xl bg-slate-50 p-4"
            >
              {office.addresses.length > 1 && (
                <p className="mb-2 text-xs font-bold text-[#A67C00]">
                  Office Location {index + 1}
                </p>
              )}

              <p className="text-sm leading-7 text-slate-600">
                {address}
              </p>

              <a
                href={getMapUrl(address)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-[#A67C00] transition hover:text-[#FF7043]"
              >
                <MapIcon />
                View on Google Maps
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}

// MAIN CONTACT PAGE
export default function ContactPage() {
  return (
    <main className="overflow-hidden bg-white text-slate-700">
      {/* HERO SECTION */}
      <section className="border-b border-slate-100 bg-white px-6 py-20 md:py-28">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-bold uppercase tracking-[3px] text-[#A67C00]">
            We Are Here to Help
          </p>

          <h1 className="mt-5 text-4xl font-extrabold leading-tight text-slate-800 md:text-6xl">
            Get in Touch with
            <span className="block text-[#FF7043]">
              Phoenix India
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600 md:text-lg">
            We’re here to help you with all your apprenticeship, skilling,
            and workforce development needs. Reach out to us today!
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="tel:+919619571195"
              className="rounded-full bg-[#E5B82E] px-8 py-4 text-sm font-bold text-slate-900 transition hover:bg-[#FF7043] hover:text-white"
            >
              Call Us Today
            </a>

            <a
              href="mailto:contact-mh@phoenixindiabvi.com"
              className="rounded-full border border-slate-300 bg-white px-8 py-4 text-sm font-bold text-slate-700 transition hover:border-[#E5B82E] hover:bg-slate-50"
            >
              Send an Email
            </a>
          </div>
        </div>
      </section>

      {/* QUICK CONTACT CARDS */}
      <section className="mx-auto grid max-w-7xl gap-5 px-6 py-12 md:grid-cols-3">
        {/* CALL */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-[2px] text-[#A67C00]">
            Call Us Today
          </p>

          <div className="mt-4 space-y-3">
            <a
              href="tel:+919619571195"
              className="block font-bold text-slate-700 hover:text-[#FF7043]"
            >
              +91 9619571195
            </a>

            <a
              href="tel:+917359651176"
              className="block font-bold text-slate-700 hover:text-[#FF7043]"
            >
              +91 7359651176
            </a>
          </div>
        </div>

        {/* EMAIL */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-[2px] text-[#A67C00]">
            Send a Message
          </p>

          <div className="mt-4 space-y-3">
            <a
              href="mailto:contact-mh@phoenixindiabvi.com"
              className="block break-all text-sm font-bold text-slate-700 hover:text-[#FF7043]"
            >
              contact-mh@phoenixindiabvi.com
            </a>

            <a
              href="mailto:info-gj@phoenixindiabvi.com"
              className="block break-all text-sm font-bold text-slate-700 hover:text-[#FF7043]"
            >
              info-gj@phoenixindiabvi.com
            </a>
          </div>
        </div>

        {/* HEAD OFFICE */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-[2px] text-[#A67C00]">
            Head Office Address
          </p>

          <p className="mt-4 text-sm font-semibold leading-7 text-slate-700">
            Office No. 206, 2nd Floor, At Crescent Business Park,
            Samhita Complex, Andheri East, Mumbai - 400072
          </p>

          <a
            href={getMapUrl(
              "Office No. 206, 2nd Floor, Crescent Business Park, Samhita Complex, Andheri East, Mumbai 400072, Maharashtra, India"
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#A67C00] hover:text-[#FF7043]"
          >
            <MapIcon />
            View Head Office Map
          </a>
        </div>
      </section>

      {/* CONTACT FORM AND BROCHURE */}
      <section className="bg-[#F8FAFC] px-6 py-20">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
          {/* LEFT CONTENT */}
          <div>
            <p className="text-xs font-bold uppercase tracking-[3px] text-[#A67C00]">
              Contact Our Team
            </p>

            <h2 className="mt-4 text-3xl font-extrabold text-slate-800 md:text-4xl">
              Get in Touch with Us
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              We welcome enquiries from companies, educational institutions,
              candidates and business partners. Whether you need apprenticeship
              support, skilling, staffing or workforce solutions, our team
              is ready to assist you.
            </p>

            {/* BROCHURE */}
            <div className="mt-9 rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E5B82E]/20 text-2xl">
                <span aria-hidden="true">▤</span>
              </div>

              <h3 className="mt-5 text-xl font-extrabold text-slate-800">
                Get Solutions Before You Call
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-600">
                Access our detailed service brochure, covering our services,
                compliance frameworks, partnership models and workforce
                solutions. Equip your team with useful information for
                strategic workforce planning.
              </p>

              <a
                href="/brochures/phoenix-india-brochure.pdf"
                download
                className="mt-6 inline-flex items-center rounded-full bg-[#E5B82E] px-7 py-3.5 text-sm font-bold text-slate-900 transition hover:bg-[#FF7043] hover:text-white"
              >
                Download Brochure ↓
              </a>

              <p className="mt-3 text-xs text-slate-400">
                Place your PDF inside public/brochures/phoenix-india-brochure.pdf
              </p>
            </div>
          </div>

          {/* ENQUIRY FORM */}
          <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm md:p-9">
            <p className="text-xs font-bold uppercase tracking-[2px] text-[#A67C00]">
              Send an Enquiry
            </p>

            <h2 className="mt-3 text-2xl font-extrabold text-slate-800">
              Tell Us About Your Requirement
            </h2>

            <p className="mt-3 text-sm leading-7 text-slate-500">
              Complete the form to prepare an enquiry email for our team.
            </p>

            <form
              action="mailto:contact-mh@phoenixindiabvi.com"
              method="post"
              encType="text/plain"
              className="mt-8 space-y-5"
            >
              {/* NAME */}
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block text-sm font-bold text-slate-700"
                >
                  Your Name
                </label>

                <input
                  id="contact-name"
                  type="text"
                  name="Name"
                  placeholder="Enter your full name"
                  required
                  className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3.5 text-sm outline-none transition focus:border-[#E5B82E] focus:ring-2 focus:ring-[#E5B82E]/20"
                />
              </div>

              {/* PHONE */}
              <div>
                <label
                  htmlFor="contact-phone"
                  className="mb-2 block text-sm font-bold text-slate-700"
                >
                  Phone Number
                </label>

                <input
                  id="contact-phone"
                  type="tel"
                  name="Phone"
                  placeholder="Enter your mobile number"
                  required
                  className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3.5 text-sm outline-none transition focus:border-[#E5B82E] focus:ring-2 focus:ring-[#E5B82E]/20"
                />
              </div>

              {/* PURPOSE */}
              <div>
                <label
                  htmlFor="contact-purpose"
                  className="mb-2 block text-sm font-bold text-slate-700"
                >
                  Purpose
                </label>

                <select
                  id="contact-purpose"
                  name="Purpose"
                  required
                  defaultValue=""
                  className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3.5 text-sm text-slate-600 outline-none focus:border-[#E5B82E] focus:ring-2 focus:ring-[#E5B82E]/20"
                >
                  <option value="" disabled>
                    Select your purpose
                  </option>
                  <option>Apprenticeship - NAPS</option>
                  <option>Apprenticeship - NATS</option>
                  <option>Manpower Solutions</option>
                  <option>HR Solutions</option>
                  <option>Training & Development</option>
                  <option>BFSI Training</option>
                  <option>Career Opportunities</option>
                  <option>Business Partnership</option>
                  <option>Other Enquiry</option>
                </select>
              </div>

              {/* EMAIL */}
              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 block text-sm font-bold text-slate-700"
                >
                  Email Address
                </label>

                <input
                  id="contact-email"
                  type="email"
                  name="Email"
                  placeholder="Enter your email address"
                  required
                  className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3.5 text-sm outline-none transition focus:border-[#E5B82E] focus:ring-2 focus:ring-[#E5B82E]/20"
                />
              </div>

              {/* MESSAGE */}
              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-sm font-bold text-slate-700"
                >
                  Your Message
                </label>

                <textarea
                  id="contact-message"
                  name="Message"
                  rows={5}
                  placeholder="Tell us how we can help you..."
                  required
                  className="w-full resize-y rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3.5 text-sm outline-none transition focus:border-[#E5B82E] focus:ring-2 focus:ring-[#E5B82E]/20"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-[#E5B82E] px-7 py-4 text-sm font-bold text-slate-900 transition hover:bg-[#FF7043] hover:text-white"
              >
                Prepare & Send Enquiry →
              </button>

              <p className="text-xs leading-6 text-slate-400">
                This form opens the visitor's default email application.
                It does not directly submit information to a website server.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* NATIONAL OFFICE DIRECTORY */}
      <section className="bg-white px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[3px] text-[#A67C00]">
              Our Presence
            </p>

            <h2 className="mt-4 text-3xl font-extrabold text-slate-800 md:text-4xl">
              Our Offices Across India
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              Connect with Phoenix India through our regional offices
              and contact points.
            </p>
          </div>

          {stateOrder.map((state) => {
            const stateOffices = offices.filter(
              (office) => office.state === state
            );

            return (
              <div key={state} className="mb-16">
                <div className="mb-7 flex items-center gap-4">
                  <h3 className="shrink-0 text-xl font-extrabold text-slate-800">
                    {state} Offices
                  </h3>

                  <div className="h-px flex-1 bg-slate-200" />

                  <span className="rounded-full bg-[#E5B82E]/20 px-3 py-1 text-xs font-bold text-[#856000]">
                    {stateOffices.length}{" "}
                    {stateOffices.length === 1 ? "Office" : "Offices"}
                  </span>
                </div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {stateOffices.map((office) => (
                    <OfficeCard
                      key={`${office.state}-${office.city}`}
                      office={office}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* DELHI OFFICE */}
      <section className="bg-[#F8FAFC] px-6 py-16">
        <div className="mx-auto max-w-7xl">
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm md:p-10">
            <p className="text-xs font-bold uppercase tracking-[3px] text-[#A67C00]">
              Delhi Address
            </p>

            <h2 className="mt-4 text-2xl font-extrabold text-slate-800">
              Delhi Head Office
            </h2>

            <p className="mt-4 max-w-3xl leading-8 text-slate-600">
              Plot No. 11-12, Vaishali Building, 1st Floor, Commercial
              Complex, Backside Fire Station, Paschim Vihar, New Delhi -
              110063, India.
            </p>

            <a
              href={getMapUrl(
                "Plot No. 11-12, Vaishali Building, 1st Floor, Commercial Complex, Backside Fire Station, Paschim Vihar, New Delhi 110063, India"
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#A67C00] hover:text-[#FF7043]"
            >
              <MapIcon />
              View Delhi Office on Google Maps ↗
            </a>
          </div>
        </div>
      </section>

      {/* INTERNATIONAL OFFICE */}
      <section className="bg-white px-6 py-16">
        <div className="mx-auto max-w-7xl">
          <div className="rounded-3xl border border-slate-200 bg-[#F8FAFC] p-8 md:p-10">
            <p className="text-xs font-bold uppercase tracking-[3px] text-[#A67C00]">
              International Presence
            </p>

            <h2 className="mt-4 text-2xl font-extrabold text-slate-800">
              Kingdom of Cambodia
            </h2>

            <p className="mt-4 max-w-3xl leading-8 text-slate-600">
              17E2, Phum 4, Phsar Daeum Thkov, Chamkar Mon District,
              Phnom Penh 12307, Kingdom of Cambodia.
            </p>

            <a
              href={getMapUrl(
                "17E2, Phum 4, Phsar Daeum Thkov, Chamkar Mon District, Phnom Penh 12307, Kingdom of Cambodia"
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#A67C00] hover:text-[#FF7043]"
            >
              <MapIcon />
              View Cambodia Office on Google Maps ↗
            </a>
          </div>
        </div>
      </section>

      {/* ABOUT PHOENIX INDIA */}
      <section className="bg-[#F8FAFC] px-6 py-16 text-center">
        <div className="mx-auto max-w-4xl">
          <p className="text-xs font-bold uppercase tracking-[3px] text-[#A67C00]">
            About Us
          </p>

          <h2 className="mt-4 text-3xl font-extrabold text-slate-800">
            Phoenix India
          </h2>

          <p className="mt-5 leading-8 text-slate-600">
            Phoenix India works in apprenticeship and skilling, connecting
            youth with industry opportunities through government-backed
            programs like NAPS and NATS for workforce development.
          </p>

          <Link
            href="/about"
            className="mt-7 inline-flex items-center font-bold text-slate-700 transition hover:text-[#FF7043]"
          >
            Learn More About Us →
          </Link>
        </div>
      </section>

      {/* FINAL CONTACT CTA */}
      <section className="bg-white px-6 py-20">
        <div className="mx-auto max-w-7xl rounded-3xl border border-[#E5B82E]/40 bg-[#F8FAFC] px-8 py-14 text-center md:px-12">
          <p className="text-xs font-bold uppercase tracking-[3px] text-[#A67C00]">
            Let's Connect
          </p>

          <h2 className="mt-4 text-3xl font-extrabold text-slate-800 md:text-4xl">
            Let's Build Opportunities Together
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-600">
            Connect with Phoenix India for apprenticeship support,
            workforce development, training and business partnerships.
          </p>

          <a
            href="mailto:contact-mh@phoenixindiabvi.com"
            className="mt-8 inline-flex rounded-full bg-[#E5B82E] px-9 py-4 text-sm font-bold text-slate-900 transition hover:bg-[#FF7043] hover:text-white"
          >
            Send Us a Message →
          </a>
        </div>
      </section>

    </main>
  );
}
