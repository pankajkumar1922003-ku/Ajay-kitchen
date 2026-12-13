
import {
  ArrowRight,
  Phone,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import siteConfig from "../config/siteConfig";

const Hero = () => {
  const message = encodeURIComponent(
    "Hello, I need kitchen appliance repair service. Please contact me."
  );

  return (
    <section
      id="home"
      className="relative isolate flex min-h-[680px] scroll-mt-20 items-center overflow-hidden bg-forest"
    >
      {/* Background Image */}
      <img
        src="/Kitchen Image.png"
        alt="Modern kitchen with chimney, hob and microwave"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 -z-10 bg-black/45" />

      {/* Gradient Overlay for Text Readability */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/80 via-black/55 to-black/10" />

      {/* Bottom Overlay */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/35 via-transparent to-black/10" />

      {/* Hero Content */}
      <div className="mx-auto w-full max-w-7xl px-5 py-10 md:py-14 lg:px-8">
        <div className="max-w-3xl">

          {/* Trust Badge */}
          <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-white/30 bg-white/10 px-5 py-2.5 backdrop-blur-md">
            <span className="h-2.5 w-2.5 rounded-full bg-accent shadow-[0_0_12px_#C5A46D]" />

            <span className="text-xs font-bold tracking-[0.15em] text-white sm:text-sm">
              YOUR TRUSTED SERVICE PARTNER
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl font-extrabold leading-[1.15] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[68px]">
            Expert Kitchen Appliance

            <span className="mt-2 block text-[#C5A46D]">
              Repair Services.
            </span>
          </h1>

          {/* Description */}
          <p className="mt-7 max-w-2xl text-base leading-8 text-white/85 sm:text-lg">
            Professional chimney, hob and microwave repair
            services at your doorstep. Reliable solutions backed
            by over 15+ years of experience across Delhi.
          </p>

          {/* Action Buttons */}
          <div className="mt-9 flex flex-wrap gap-4">

            <a
              href={`tel:+${siteConfig.phone}`}
              className="inline-flex items-center gap-3 rounded-xl bg-primary px-7 py-4 text-sm font-bold text-white shadow-xl shadow-black/20 transition duration-300 hover:-translate-y-1 hover:bg-primary-dark"
            >
              <Phone size={19} />
              Call Now
              <ArrowRight size={18} />
            </a>

            <a
              href={`https://wa.me/${siteConfig.whatsapp}?text=${message}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-xl border border-white/40 bg-white/95 px-7 py-4 text-sm font-bold text-primary shadow-xl transition duration-300 hover:-translate-y-1 hover:bg-white"
            >
              <MessageCircle size={20} />
              WhatsApp Us
            </a>

          </div>

          {/* Trust Points */}
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 text-sm font-semibold text-white/90">

            <span className="flex items-center gap-2.5">
              <ShieldCheck size={21} className="text-[#C5A46D]" />
              15+ Years Experience
            </span>

            <span className="hidden h-6 w-px bg-white/30 sm:block" />

            <span className="flex items-center gap-2.5">
              <ShieldCheck size={21} className="text-[#C5A46D]" />
              Delhi Service
            </span>

          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
