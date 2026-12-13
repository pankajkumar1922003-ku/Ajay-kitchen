import { useEffect, useState } from "react";
import { Menu, X} from "lucide-react";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  const links = [
    { name: "Home", id: "home" },
    { name: "Services", id: "services" },
    { name: "About Us", id: "about" },
    { name: "Why Choose Us", id: "why-us" },
    { name: "Gallery", id: "gallery" },
    { name: "Reviews", id: "reviews" },
  ];

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });

    setOpen(false);
    setActive(id);
  };

  useEffect(() => {
    const handleScroll = () => {
      let current = "home";

      links.forEach((link) => {
        const section = document.getElementById(link.id);

        if (section && window.scrollY >= section.offsetTop - 150) {
          current = link.id;
        }
      });

      setActive(current);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const openWhatsApp = () => {
    const phoneNumber = "919971388045";
    const message =
      "Hello, I want to enquire about your kitchen appliances repair and services.";

    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank");
  };

  return (
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/95 backdrop-blur-lg">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
        {/* Logo */}
        <button
          onClick={() => scrollToSection("home")}
          className="flex items-center gap-3 text-left"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary">
            <img src="/Logo.png" alt="Ajay Kitchen Appliances Logo" />
          </div>

          <div>
            <h2 className="text-lg font-extrabold text-text sm:text-xl">
              Ajay Kitchen Appliances
            </h2>

            <p className="text-[9px] font-bold tracking-[1.5px] text-black">
              REPAIR • SERVICE • INSTALLATION
            </p>
          </div>
        </button>

        {/* Desktop Menu */}
        <div className="hidden items-center gap-6 xl:gap-7 lg:flex">
          {links.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className={`whitespace-nowrap text-xs font-bold transition xl:text-sm ${
                active === link.id
                  ? "text-primary"
                  : "text-text hover:text-primary"
              }`}
            >
              {link.name}
            </button>
          ))}
        </div>

        {/* Desktop CTA */}
        <button
          onClick={openWhatsApp}
          className="hidden rounded-xl bg-primary px-5 py-3 text-sm font-bold text-white transition hover:bg-primary-dark lg:block"
        >
          Get in Touch
        </button>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="rounded-lg p-2 text-text lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X size={25} /> : <Menu size={25} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {open && (
        <div className="border-t border-gray-100 bg-white px-5 py-6 shadow-lg lg:hidden">
          <div className="flex flex-col gap-5">
            {links.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className={`text-left text-sm font-bold ${
                  active === link.id ? "text-primary" : "text-text"
                }`}
              >
                {link.name}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
