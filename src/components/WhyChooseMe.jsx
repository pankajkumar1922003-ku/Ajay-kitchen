
import {
  Award,
  ShieldCheck,
  Clock,
  MapPin,
  ThumbsUp,
  Wrench
} from "lucide-react";

const features = [
  {
    icon: Award,
    title: "15+ Years Experience",
    description:
      "Practical experience in kitchen appliance repair and maintenance."
  },
  {
    icon: ShieldCheck,
    title: "Reliable Solutions",
    description:
      "We focus on understanding the issue and providing suitable repair solutions."
  },
  {
    icon: Clock,
    title: "Easy Booking",
    description:
      "Connect with us directly through phone or WhatsApp."
  },
  {
    icon: MapPin,
    title: "Delhi Coverage",
    description:
      "Convenient service across selected Delhi locations."
  },
  {
    icon: Wrench,
    title: "Multiple Services",
    description:
      "Specialized services for chimneys, hobs and microwaves."
  },
  {
    icon: ThumbsUp,
    title: "Customer Focused",
    description:
      "We aim to make every service experience simple and convenient."
  }
];

const WhyChooseUs = () => {
  return (
    <section id="why-us" className="scroll-mt-20 bg-white px-5 py-10 md:py-14 lg:px-8">

      <div className="mx-auto max-w-7xl">

        <div className="mx-auto mb-10 max-w-2xl text-center">

          <span className="inline-block rounded-full bg-sage px-4 py-2 text-xs font-bold tracking-widest text-primary">
            WHY CHOOSE US
          </span>

          <h2 className="mt-5 text-3xl font-extrabold text-text sm:text-4xl">
            Service You Can Count On
          </h2>

          <p className="mt-4 text-sm leading-7 text-muted sm:text-base">
            We combine practical experience with a customer-focused
            approach to provide dependable appliance services.
          </p>

        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="group rounded-2xl border border-[#E8EFE9] bg-white p-7 transition duration-300 hover:-translate-y-2 hover:border-accent/50 hover:shadow-xl"
              >

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sage text-primary transition group-hover:bg-primary group-hover:text-white">
                  <Icon size={27} />
                </div>

                <h3 className="mt-3 text-xl font-bold text-text">
                  {feature.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-muted">
                  {feature.description}
                </p>

                <div className="mt-6 h-1 w-10 rounded-full bg-accent transition-all group-hover:w-20" />

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;
