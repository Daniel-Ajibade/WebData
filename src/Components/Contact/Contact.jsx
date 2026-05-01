import { useState } from "react";
import { Mail, MessageCircle, MapPin } from "lucide-react";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    agency: "",
    phone: "",
    email: "",
    message: "",
  });
  const [sent, setSent] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Replace with your form submission logic (e.g. Formspree, EmailJS, Netlify Forms)
    setSent(true);
  };

  return (
    <section
      id="contact"
      className="py-20 lg:py-28"
      style={{ background: "#0D1526" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span
            className="text-sm font-semibold uppercase tracking-widest"
            style={{ color: "#C9A84C" }}
          >
            Get In Touch
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-3 mb-4">
            Start Your Free{" "}
            <span style={{ color: "#C9A84C" }}>Audit Today</span>
          </h2>
          <p className="max-w-xl mx-auto" style={{ color: "#94A3B8" }}>
            Fill in the form below or reach us directly. We'll get back to you
            within 24 hours.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-6">
            <div
              className="flex gap-4 items-start p-5 rounded-2xl border"
              style={{ background: "#111827", borderColor: "#1E2D45" }}
            >
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: "rgba(201,168,76,0.1)", color: "#C9A84C" }}
              >
                <MessageCircle size={20} />
              </div>
              <div>
                <p className="text-white font-semibold text-sm mb-1">
                  WhatsApp
                </p>
                <a
                  href="https://wa.me/447403011267"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm"
                  style={{ color: "#94A3B8" }}
                >
                  +44 7403 011267
                </a>
                <p className="text-xs mt-1" style={{ color: "#64748B" }}>
                  Fastest response — usually within the hour
                </p>
              </div>
            </div>
            <div
              className="flex gap-4 items-start p-5 rounded-2xl border"
              style={{ background: "#111827", borderColor: "#1E2D45" }}
            >
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: "rgba(201,168,76,0.1)", color: "#C9A84C" }}
              >
                <Mail size={20} />
              </div>
              <div>
                <p className="text-white font-semibold text-sm mb-1">Email</p>
                <a
                  href="mailto:hello@primedgedigitals.com"
                  className="text-sm"
                  style={{ color: "#94A3B8" }}
                >
                  hello@primedgedigitals.com
                </a>
                <p className="text-xs mt-1" style={{ color: "#64748B" }}>
                  We reply within 24 hours
                </p>
              </div>
            </div>
            <div
              className="flex gap-4 items-start p-5 rounded-2xl border"
              style={{ background: "#111827", borderColor: "#1E2D45" }}
            >
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: "rgba(201,168,76,0.1)", color: "#C9A84C" }}
              >
                <MapPin size={20} />
              </div>
              <div>
                <p className="text-white font-semibold text-sm mb-1">
                  Location
                </p>
                <p className="text-sm" style={{ color: "#94A3B8" }}>
                  United Kingdom
                </p>
                <p className="text-xs mt-1" style={{ color: "#64748B" }}>
                  Serving estate agents across all of the UK
                </p>
              </div>
            </div>

            {/* Calendly CTA */}
            <div
              className="p-5 rounded-2xl border text-center"
              style={{
                background: "rgba(201,168,76,0.05)",
                borderColor: "rgba(201,168,76,0.2)",
              }}
            >
              <p className="text-sm font-semibold text-white mb-3">
                Prefer to book a call directly?
              </p>
              <a
                href="https://calendly.com/YOUR_LINK"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-6 py-3 rounded font-semibold text-sm transition-all duration-200"
                style={{ background: "#C9A84C", color: "#0A0F1E" }}
                onMouseEnter={(e) => (e.target.style.background = "#E2BC6A")}
                onMouseLeave={(e) => (e.target.style.background = "#C9A84C")}
              >
                📅 Book via Calendly
              </a>
            </div>
          </div>

          {/* Form */}
          <div
            className="rounded-2xl p-7 border"
            style={{ background: "#111827", borderColor: "#1E2D45" }}
          >
            {sent ? (
              <div className="text-center py-12">
                <div className="text-5xl mb-4">✅</div>
                <h3 className="font-heading text-2xl font-bold text-white mb-2">
                  Message Sent!
                </h3>
                <p style={{ color: "#94A3B8" }}>
                  We'll be in touch within 24 hours. Keep an eye on your inbox
                  or WhatsApp.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="space-y-4"
                aria-label="Contact form"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      className="block text-xs font-semibold mb-2"
                      style={{ color: "#94A3B8" }}
                      htmlFor="name"
                    >
                      Your Name *
                    </label>
                    <input
                      id="name"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg text-sm outline-none transition-all"
                      style={{
                        background: "#0A0F1E",
                        border: "1px solid #1E2D45",
                        color: "#F1F5F9",
                      }}
                      placeholder="John Smith"
                      onFocus={(e) => (e.target.style.borderColor = "#C9A84C")}
                      onBlur={(e) => (e.target.style.borderColor = "#1E2D45")}
                    />
                  </div>
                  <div>
                    <label
                      className="block text-xs font-semibold mb-2"
                      style={{ color: "#94A3B8" }}
                      htmlFor="agency"
                    >
                      Agency Name *
                    </label>
                    <input
                      id="agency"
                      name="agency"
                      required
                      value={form.agency}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg text-sm outline-none transition-all"
                      style={{
                        background: "#0A0F1E",
                        border: "1px solid #1E2D45",
                        color: "#F1F5F9",
                      }}
                      placeholder="Smith & Co Estate Agents"
                      onFocus={(e) => (e.target.style.borderColor = "#C9A84C")}
                      onBlur={(e) => (e.target.style.borderColor = "#1E2D45")}
                    />
                  </div>
                </div>
                <div>
                  <label
                    className="block text-xs font-semibold mb-2"
                    style={{ color: "#94A3B8" }}
                    htmlFor="email"
                  >
                    Email Address *
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg text-sm outline-none transition-all"
                    style={{
                      background: "#0A0F1E",
                      border: "1px solid #1E2D45",
                      color: "#F1F5F9",
                    }}
                    placeholder="john@smithestateagents.co.uk"
                    onFocus={(e) => (e.target.style.borderColor = "#C9A84C")}
                    onBlur={(e) => (e.target.style.borderColor = "#1E2D45")}
                  />
                </div>
                <div>
                  <label
                    className="block text-xs font-semibold mb-2"
                    style={{ color: "#94A3B8" }}
                    htmlFor="phone"
                  >
                    Phone / WhatsApp
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg text-sm outline-none transition-all"
                    style={{
                      background: "#0A0F1E",
                      border: "1px solid #1E2D45",
                      color: "#F1F5F9",
                    }}
                    placeholder="+44 7000 000000"
                    onFocus={(e) => (e.target.style.borderColor = "#C9A84C")}
                    onBlur={(e) => (e.target.style.borderColor = "#1E2D45")}
                  />
                </div>
                <div>
                  <label
                    className="block text-xs font-semibold mb-2"
                    style={{ color: "#94A3B8" }}
                    htmlFor="message"
                  >
                    What's your biggest challenge right now?
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg text-sm outline-none transition-all resize-none"
                    style={{
                      background: "#0A0F1E",
                      border: "1px solid #1E2D45",
                      color: "#F1F5F9",
                    }}
                    placeholder="e.g. We're getting traffic but no enquiries, or our Google Ads aren't working..."
                    onFocus={(e) => (e.target.style.borderColor = "#C9A84C")}
                    onBlur={(e) => (e.target.style.borderColor = "#1E2D45")}
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-4 rounded font-bold text-sm transition-all duration-200"
                  style={{ background: "#C9A84C", color: "#0A0F1E" }}
                  onMouseEnter={(e) => (e.target.style.background = "#E2BC6A")}
                  onMouseLeave={(e) => (e.target.style.background = "#C9A84C")}
                >
                  🚀 Request My Free Audit
                </button>
                <p className="text-xs text-center" style={{ color: "#64748B" }}>
                  No obligation. No spam. Just an honest audit of your lead
                  generation.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
