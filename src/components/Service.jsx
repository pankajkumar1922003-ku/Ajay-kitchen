import {
  Flame,
  CookingPot,
  Microwave,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";
import siteConfig from "../config/siteConfig";

const brands = [
  { name: "KAFF", logo: "/kaff.png" },
  { name: "FABER", logo: "/faber.png" },
  { name: "ELICA", logo: "/elica.png" },
  { name: "GLEN", logo: "/glen.png" },
  { name: "BOSCH", logo: "/bosch.png" },
  { name: "HINDWARE", logo: "/hindware.png" },
  { name: "SUNFLAME", logo: "/sunflame.jpg" },
  { name: "SIEMENS", logo: "/siemens.png" },
];

const services = [
  {
    title: "Kitchen Chimney",
    subtitle: "Repair & Maintenance",
    description:
      "Complete chimney cleaning, motor repair, filter replacement, suction issues and installation services.",
    icon: Flame,
    image: "/Chimney.png",
    features: [
      "Chimney Deep Cleaning",
      "Motor & Suction Repair",
      "Filter Replacement",
      "Installation",
    ],
  },
  {
    title: "Gas Hob",
    subtitle: "Repair & Servicing",
    description:
      "Professional hob servicing, burner troubleshooting, ignition problems and maintenance.",
    icon: CookingPot,
    image: "/Hob.png",
    features: [
      "Burner Servicing",
      "Ignition Repair",
      "Hob Maintenance",
      "Installation",
    ],
  },
  {
    title: "Microwave Oven",
    subtitle: "Repair & Maintenance",
    description:
      "Microwave inspection, heating issue diagnosis, turntable problems and general repair services.",
    icon: Microwave,
    image: "/Microwave.png",
    features: [
      "Heating Issues",
      "Turntable Problems",
      "General Inspection",
      "Repair & Maintenance",
    ],
  },
];

const Service = () => {
  const whatsappLink = (service) =>
    `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
      `Hello, I need ${service} service. Please share the details.`,
    )}`;

  return (
    <section
      id="services"
      className="scroll-mt-20 overflow-hidden bg-white px-5 py-10 md:py-14 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="inline-block rounded-full bg-sage px-4 py-2 text-xs font-bold tracking-widest text-primary">
            OUR SERVICES
          </span>

          <h2 className="mt-5 text-3xl font-extrabold text-text sm:text-4xl">
            Professional Repair Services for Your Kitchen
          </h2>

          <p className="mt-4 text-sm leading-7 text-muted sm:text-base">
            We specialize in chimney, hob and microwave repair and maintenance
            services for your home.
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.title}
                className="group overflow-hidden rounded-2xl border border-[#E8EFE9] bg-white transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                {/* Image */}
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={service.image}
                    alt={`${service.title} repair service`}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                  />

                  <div className="absolute bottom-4 left-5 flex h-14 w-14 items-center justify-center rounded-xl bg-white text-primary shadow-lg">
                    <Icon size={27} />
                  </div>
                </div>

                {/* Content */}
                <div className="p-7">
                  <p className="text-xs font-bold uppercase tracking-widest text-primary">
                    {service.subtitle}
                  </p>

                  <h3 className="mt-2 text-2xl font-extrabold text-text">
                    {service.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-muted">
                    {service.description}
                  </p>

                  {/* Features */}
                  <div className="my-6 space-y-3">
                    {service.features.map((feature) => (
                      <div
                        key={feature}
                        className="flex items-center gap-3 text-sm font-medium text-text"
                      >
                        <CheckCircle2
                          size={17}
                          className="shrink-0 text-primary"
                        />
                        {feature}
                      </div>
                    ))}
                  </div>

                  {/* CTA */}

                  <a
                    href={whatsappLink(service.title)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 flex w-full items-center justify-center gap-3 rounded-xl bg-primary px-5 py-3.5 text-sm font-bold text-white shadow-md shadow-primary/20 transition-all duration-300 hover:-translate-y-1 hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/30 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                  >
                    Book This Service
                    <ArrowUpRight
                      size={19}
                      className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Brand Logo Marquee - Below Cards */}
        <div className="mt-5 border-t border-[#E8EFE9] pt-12">
          <div className="mb-6 text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-muted">
              Multi-Brand Repair Services
            </p>

            <h3 className="mt-2 text-xl font-extrabold text-text sm:text-2xl">
              Professional Repair for Multiple Appliance Brands
            </h3>
          </div>

          <div className="relative overflow-hidden">
            {/* Side Fade */}
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-white to-transparent sm:w-24" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-white to-transparent sm:w-24" />

            <div className="brand-marquee flex w-max">
              {[0, 1].map((copy) => (
                <div
                  key={copy}
                  aria-hidden={copy === 1}
                  className="flex shrink-0 items-center gap-4 px-2 sm:gap-7 sm:px-4"
                >
                  {brands.map((brand) => (
                    <div
                      key={`${copy}-${brand.name}`}
                      title={brand.name}
                      className="flex h-20 w-[135px] shrink-0 items-center justify-center rounded-xl bg-white px-5 transition-all duration-300 hover:border-primary/30 hover:shadow-md sm:h-24 sm:w-[165px]"
                    >
                      <img
                        src={brand.logo}
                        alt={`${brand.name} logo`}
                        loading="lazy"
                        className="max-h-28 max-w-[150px] object-contain"
                      />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <p className="mt-5 text-center text-xs text-muted">
            Servicing multiple appliance brands across Delhi.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Service;
