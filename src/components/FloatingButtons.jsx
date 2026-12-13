
import { Phone, MessageCircle } from "lucide-react";
import siteConfig from "../config/siteConfig";

const FloatingButtons = () => {
  return (
    <div className="fixed bottom-6 right-5 z-50 flex flex-col gap-3">

      {/* WhatsApp */}
      <a
        href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
          "Hello, I need appliance repair service."
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact on WhatsApp"
        className="group flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition duration-300 hover:scale-110"
      >
        <MessageCircle size={27} />
      </a>

      {/* Phone */}
      <a
        href={`tel:+${siteConfig.phone}`}
        aria-label="Call us"
        className="group flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-xl transition duration-300 hover:scale-110 hover:bg-primary-dark"
      >
        <Phone size={25} />
      </a>

    </div>
  );
};

export default FloatingButtons;
