
import { useState } from "react";
import {
  Phone,
  MessageCircle,
  MapPin,
  Clock,
  Send,
  Mail
} from "lucide-react";

import siteConfig from "../config/siteConfig";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: "Kitchen Chimney Repair",
    message: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const enquiry = `
Hello, I want to book an appliance repair service.

Name: ${form.name}
Phone: ${form.phone}
Service: ${form.service}
Message: ${form.message}
    `;

    const url = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(enquiry)}`;

    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="contact" className="scroll-mt-20 bg-white px-5 py-20 lg:px-8">

      <div className="mx-auto max-w-7xl">

        <div className="mx-auto mb-14 max-w-2xl text-center">

          <span className="inline-block rounded-full bg-sage px-4 py-2 text-xs font-bold tracking-widest text-primary">
            CONTACT US
          </span>

          <h2 className="mt-5 text-3xl font-extrabold text-text sm:text-4xl">
            Let's Get Your Appliance Fixed
          </h2>

          <p className="mt-4 text-sm leading-7 text-muted">
            Have a chimney, hob or microwave issue?
            Get in touch with us for assistance.
          </p>

        </div>

        <div className="grid overflow-hidden rounded-3xl border border-[#E8EFE9] shadow-sm md:grid-cols-2">

          {/* Contact Information */}
          <div className="bg-forest p-8 text-white sm:p-12">

            <h3 className="text-2xl font-extrabold">
              Get In Touch
            </h3>

            <p className="mt-4 text-sm leading-7 text-white/65">
              Contact us directly for appliance repair,
              maintenance and service enquiries.
            </p>

            <div className="mt-10 space-y-8">

              <a
                href={`tel:+${siteConfig.phone}`}
                className="flex items-start gap-4"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-accent">
                  <Phone size={22} />
                </div>

                <div>
                  <p className="text-xs text-white/50">Call Us</p>
                  <p className="mt-1 font-bold">
                    {siteConfig.displayPhone}
                  </p>
                </div>
              </a>

              <a
                href={`https://wa.me/${siteConfig.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-accent">
                  <MessageCircle size={22} />
                </div>

                <div>
                  <p className="text-xs text-white/50">WhatsApp</p>
                  <p className="mt-1 font-bold">Chat With Us</p>
                </div>
              </a>

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-accent">
                  <MapPin size={22} />
                </div>

                <div>
                  <p className="text-xs text-white/50">Service Location</p>
                  <p className="mt-1 font-bold">
                    {siteConfig.location}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-accent">
                  <Clock size={22} />
                </div>

                <div>
                  <p className="text-xs text-white/50">Working Hours</p>
                  <p className="mt-1 font-bold">
                    {siteConfig.workingHours}
                  </p>
                </div>
              </div>

              {siteConfig.email && (
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-start gap-4"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-accent">
                    <Mail size={22} />
                  </div>

                  <div>
                    <p className="text-xs text-white/50">Email</p>
                    <p className="mt-1 break-all font-bold">
                      {siteConfig.email}
                    </p>
                  </div>
                </a>
              )}

            </div>

          </div>

          {/* Enquiry Form */}
          <div className="bg-background p-8 sm:p-12">

            <h3 className="text-2xl font-extrabold text-text">
              Book A Service
            </h3>

            <p className="mt-3 text-sm text-muted">
              Fill in your details and send your enquiry through WhatsApp.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">

              <div>
                <label className="mb-2 block text-sm font-semibold text-text">
                  Your Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                  className="w-full rounded-xl border border-[#E9E3DC] bg-white px-4 py-3.5 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-text">
                  Mobile Number
                </label>

                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Enter mobile number"
                  pattern="[0-9]{10}"
                  maxLength={10}
                  required
                  className="w-full rounded-xl border border-[#E9E3DC] bg-white px-4 py-3.5 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-text">
                  Select Service
                </label>

                <select
                  name="service"
                  value={form.service}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-[#E9E3DC] bg-white px-4 py-3.5 text-sm outline-none focus:border-primary"
                >
                  {siteConfig.services.map((service) => (
                    <option key={service} value={service}>
                      {service}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-text">
                  Describe Your Problem
                </label>

                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows="4"
                  placeholder="Tell us about your appliance issue..."
                  className="w-full resize-none rounded-xl border border-[#E9E3DC] bg-white px-4 py-3.5 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
                />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-3 rounded-xl bg-primary px-6 py-4 text-sm font-bold text-white transition hover:bg-primary-dark"
              >
                Send Enquiry on WhatsApp
                <Send size={18} />
              </button>

            </form>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Contact;
