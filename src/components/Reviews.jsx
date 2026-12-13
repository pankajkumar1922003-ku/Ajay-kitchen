
import { Star, ArrowUpRight, MessageSquareQuote } from "lucide-react";
import siteConfig from "../config/siteConfig";

const Reviews = () => {
  return (
    <section id="reviews" className="scroll-mt-20 bg-white px-5 py-10 md:py-14 lg:px-8">

      <div className="mx-auto max-w-7xl">

        <div className="mx-auto max-w-3xl rounded-3xl border border-[#E8EFE9] bg-background p-8 text-center sm:p-14">

          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-sage text-primary">
            <MessageSquareQuote size={32} />
          </div>

          <span className="mt-6 inline-block text-xs font-bold tracking-widest text-primary">
            CUSTOMER FEEDBACK
          </span>

          <h2 className="mt-4 text-3xl font-extrabold text-text sm:text-4xl">
            Your Trust Means Everything
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-muted">
            We value every customer who chooses our appliance
            repair services. Your genuine feedback helps us
            continue improving our service.
          </p>

          <div className="mt-7 flex justify-center gap-1 text-accent">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                size={27}
                fill="currentColor"
              />
            ))}
          </div>

          <p className="mt-3 text-xs text-muted">
            Share your honest experience on Google.
          </p>

          <a
            href={siteConfig.googleBusinessUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-3 rounded-xl bg-primary px-7 py-4 text-sm font-bold text-white transition hover:bg-primary-dark"
          >
            View Google Business Profile
            <ArrowUpRight size={18} />
          </a>

        </div>

      </div>
    </section>
  );
};

export default Reviews;
