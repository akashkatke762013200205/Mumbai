
const logos = [
  { name: "Agro Biotech", image: "/images/agro_biotech.png" },
  { name: "Bigvision Creative Art", image: "/images/Bigvision_CreativeArt.png" },
  { name: "Bigvision International", image: "/images/bigvision_international.png" },
  { name: "Bigvision Solution", image: "/images/bigvision_solution.png" },
  { name: "Director", image: "/images/Director.png" },
  { name: "Fanson Enterprises", image: "/images/Fanson_Enterprises.png" },
  { name: "Image", image: "/images/image.png" },
  { name: "Jankalyan Seva Sansthan", image: "/images/Jankalyan_SevaSansthan.png" },
  { name: "Pheenix OPC", image: "/images/Pheenix_OPC.png" },
  { name: "Phoenix Services Solutions", image: "/images/phoenix_services_solutions.png" },
  { name: "Phoenix Skill Sync", image: "/images/phoenix_Skill_Sync.png" },
  { name: "Phoenix India", image: "/images/phoenix-india.png" },
];

function LogoGroup({ copy = false }) {
  return (
    <div className="logo-group" aria-hidden={copy ? "true" : undefined}>
      {logos.map((logo, index) => (
        <div className="logo-item" key={`${logo.name}-${index}`}>
          <img
            src={logo.image}
            alt={copy ? "" : logo.name}
            loading={copy ? "lazy" : "eager"}
            className="company-logo"
          />
        </div>
      ))}
    </div>
  );
}

export default function MovingLogos() {
  return (
    <section className="company-section">
      <div className="company-heading">
        <p className="company-subtitle">OUR BUSINESS NETWORK</p>

        <h2>
          Our Group of <span>Companies</span>
        </h2>

        <p className="company-description">
          A growing network of businesses, services and initiatives
          working towards innovation, development and growth.
        </p>
      </div>

      <div className="logo-marquee">
        <div className="logo-track">
          <LogoGroup />
          <LogoGroup copy />
        </div>
      </div>
    </section>
  );
}
