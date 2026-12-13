
import { Award, CheckCircle2, ShieldCheck, Wrench } from "lucide-react";
import siteConfig from "../config/siteConfig";

const About = () => {
  const points = [
    "Specialized chimney repair and cleaning",
    "Professional hob repair and maintenance",
    "Microwave inspection and troubleshooting",
    "Customer-focused doorstep service"
  ];

  return (
    <section id="about" className="scroll-mt-20 bg-background px-5 py-10 md:py-14 lg:px-8">

      <div className="mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-2">

        {/* Image */}
        <div className="relative">

          <div className="absolute -left-5 -top-5 h-32 w-32 rounded-full bg-accent/20 blur-3xl" />

          <img
            src="/public/Chimney Service.png"
            alt="Professional home appliance technician at work"
            loading="lazy"
            className="relative h-[380px] w-full rounded-3xl object-cover shadow-xl sm:h-[480px]"
          />

          <div className="absolute -bottom-6 right-4 rounded-2xl bg-primary p-6 text-white shadow-xl sm:right-8">
            <Award size={28} className="mb-2 text-accent" />
            <h3 className="text-3xl font-extrabold">
              {siteConfig.experience}
            </h3>
            <p className="text-xs text-white/80">
              Of Practical Experience
            </p>
          </div>

        </div>

        {/* Content */}
        <div>

          <span className="inline-block rounded-full bg-sage px-4 py-2 text-xs font-bold tracking-widest text-primary">
            ABOUT OUR BUSINESS
          </span>

          <h2 className="mt-5 text-3xl font-extrabold leading-tight text-text sm:text-4xl">
            Experience, Expertise & Reliable Service
          </h2>

          <p className="mt-6 text-sm leading-8 text-muted sm:text-base">
            Welcome to {siteConfig.name}. We provide kitchen
            appliance repair and maintenance services across
            Delhi.

            With over 15+ years of practical experience, our
            focus is on understanding customer requirements
            and providing dependable repair solutions.
          </p>

          <p className="mt-4 text-sm leading-8 text-muted">
            From kitchen chimneys and gas hobs to microwave
            ovens, we aim to make appliance repair convenient
            and hassle-free.
          </p>

          <div className="mt-8 space-y-4">
            {points.map((point) => (
              <div key={point} className="flex items-start gap-3">
                <CheckCircle2
                  size={21}
                  className="mt-0.5 shrink-0 text-primary"
                />
                <span className="text-sm font-semibold text-text">
                  {point}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-9 grid grid-cols-2 gap-4">

            <div className="rounded-xl border border-[#E8EFE9] bg-white p-5">
              <Wrench size={25} className="text-primary" />
              <h3 className="mt-3 font-bold text-text">
                Expert Repairs
              </h3>
              <p className="mt-1 text-xs text-muted">
                Specialized appliance services
              </p>
            </div>

            <div className="rounded-xl border border-[#E8EFE9] bg-white p-5">
              <ShieldCheck size={25} className="text-primary" />
              <h3 className="mt-3 font-bold text-text">
                Reliable Support
              </h3>
              <p className="mt-1 text-xs text-muted">
                Customer-first approach
              </p>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
