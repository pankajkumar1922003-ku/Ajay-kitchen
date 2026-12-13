import {
  Flame,
  Phone,
  MapPin,
  Clock,
  MessageCircle,
  ArrowUpRight,
} from "lucide-react";

import siteConfig from "../config/siteConfig";

const Footer = () => {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <footer className="bg-forest text-white">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-10 px-5 py-10 sm:gap-12 lg:grid-cols-4 lg:gap-12 lg:px-8">
        {/* Brand */}
        <div className="col-span-2 lg:col-span-1">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent">
              <Flame size={27} className="text-forest" />
            </div>

            <div>
              <h2 className="text-xl font-extrabold">{siteConfig.name}</h2>

              <p className="text-[9px] tracking-widest text-white/60">
                REPAIR • SERVICE • INSTALLATION
              </p>
            </div>
          </div>

          <p className="mt-6 max-w-xs text-sm leading-7 text-white/60">
            Professional chimney, hob and microwave repair services across
            Delhi. Reliable appliance care for your home.
          </p>

          <p className="mt-5 text-sm font-bold text-accent">
            15+ Years of Experience
          </p>
        </div>

        {/* Quick Links */}
        <div className="col-span-1">
          <h3 className="mb-6 text-base font-bold sm:text-lg">Quick Links</h3>

          <div className="flex flex-col gap-4">
            {[
              ["Home", "home"],
              ["Services", "services"],
              ["About Us", "about"],
              ["Why Choose Us", "why-us"],
              ["Gallery", "gallery"],
              ["Reviews", "reviews"],
            ].map(([name, id]) => (
              <button
                key={id}
                onClick={() => scrollTo(id)}
                className="w-fit text-left text-sm text-white/60 transition hover:text-accent"
              >
                {name}
              </button>
            ))}
          </div>
        </div>

        {/* Services */}
        <div className="col-span-1">
          <h3 className="mb-6 text-base font-bold sm:text-lg">Our Services</h3>

          <div className="flex flex-col gap-4 text-sm text-white/60">
            {siteConfig.services.map((service) => (
              <button
                key={service}
                onClick={() => scrollTo("services")}
                className="w-fit text-left transition hover:text-accent"
              >
                {service}
              </button>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div className="col-span-2 lg:col-span-1">
          <h3 className="mb-6 text-lg font-bold">Contact Information</h3>

          <div className="space-y-5 text-sm text-white/60">
            <a
              href={`tel:+${siteConfig.phone}`}
              className="flex items-start gap-3 transition hover:text-accent"
            >
              <Phone size={19} className="shrink-0 text-accent" />
              {siteConfig.displayPhone}
            </a>

            <div className="flex items-start gap-3">
              <MapPin size={19} className="shrink-0 text-accent" />
              <span>{siteConfig.location}</span>
            </div>

            <div className="flex items-start gap-3">
              <Clock size={19} className="shrink-0 text-accent" />
              <span>{siteConfig.workingHours}</span>
            </div>

            <a
              href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
                "Hello Ajay Kitchen Appliances! 👋\n\nI am looking for kitchen appliance repair/service.\n\nI would like to enquire about your services. Please share the details and availability.\n\nThank you!",
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-bold text-accent transition hover:text-white"
            >
              <MessageCircle size={18} />
              WhatsApp Us
              <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-7 text-center sm:flex-row sm:text-left lg:px-8">
          <p className="text-xs text-white/50">
            © {new Date().getFullYear()} {siteConfig.name}. All Rights Reserved.
          </p>

          <button
            onClick={() => scrollTo("home")}
            className="text-xs font-bold text-accent transition hover:text-white"
          >
            Back to Top ↑
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
