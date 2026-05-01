import { Check } from "lucide-react";

const packages = [
  {
    name: "Starter Lead Package",
    price: "From £497",
    period: "one-time",
    tagline: "Perfect for agencies ready to start capturing more leads",
    features: [
      "Full website lead audit report",
      "Homepage & contact page optimisation",
      "Mobile experience improvements",
      "Lead form redesign & optimisation",
      "WhatsApp button integration",
      "Basic on-page SEO improvements",
      "30-day support included",
    ],
    highlight: false,
    cta: "Get Started",
  },
  {
    name: "Growth Package",
    price: "From £997",
    period: "one-time + monthly",
    tagline: "The complete system for consistent lead flow",
    features: [
      "Everything in Starter, plus:",
      "Custom lead generation landing page",
      "Google Ads campaign setup & management",
      "Local SEO optimisation",
      "Call & enquiry tracking setup",
      "CRM + WhatsApp lead system",
      "Monthly performance reporting",
      "60-day priority support",
    ],
    highlight: true,
    cta: "Most Popular — Book Now",
  },
  {
    name: "Premium Lead Engine",
    price: "From £1,997",
    period: "monthly retainer",
    tagline: "Full-scale lead generation for ambitious agencies",
    features: [
      "Everything in Growth, plus:",
      "Full website rebuild for lead generation",
      "Multiple service landing pages",
      "Advanced Google Ads optimisation",
      "Content & SEO strategy",
      "Conversion rate optimisation (ongoing)",
      "Weekly reporting & strategy calls",
      "Dedicated account management",
    ],
    highlight: false,
    cta: "Book a Strategy Call",
  },
];

const Packages = () => {
  return (
    <section
      id="packages"
      className="py-20 lg:py-28"
      style={{ background: "#0D1526" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span
            className="text-sm font-semibold uppercase tracking-widest"
            style={{ color: "#C9A84C" }}
          >
            Pricing
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-3 mb-4">
            Choose Your <span style={{ color: "#C9A84C" }}>Lead Package</span>
          </h2>
          <p className="max-w-2xl mx-auto" style={{ color: "#94A3B8" }}>
            Transparent, outcome-focused pricing. Every package is built around
            generating real enquiries for your agency.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {packages.map((pkg, i) => (
            <div
              key={i}
              className={`relative rounded-2xl p-7 flex flex-col border card-hover ${pkg.highlight ? "scale-105" : ""}`}
              style={{
                background: pkg.highlight
                  ? "linear-gradient(135deg, #111827, #0D1526)"
                  : "#111827",
                borderColor: pkg.highlight ? "#C9A84C" : "#1E2D45",
                boxShadow: pkg.highlight
                  ? "0 0 40px rgba(201,168,76,0.15)"
                  : "none",
              }}
            >
              {pkg.highlight && (
                <div
                  className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-bold"
                  style={{ background: "#C9A84C", color: "#0A0F1E" }}
                >
                  ⭐ Most Popular
                </div>
              )}
              <div className="mb-6">
                <h3 className="font-heading text-xl font-bold text-white mb-1">
                  {pkg.name}
                </h3>
                <p className="text-xs mb-4" style={{ color: "#94A3B8" }}>
                  {pkg.tagline}
                </p>
                <div
                  className="font-heading text-3xl font-bold"
                  style={{ color: "#C9A84C" }}
                >
                  {pkg.price}
                </div>
                <div className="text-xs mt-1" style={{ color: "#64748B" }}>
                  {pkg.period}
                </div>
              </div>

              <ul className="space-y-3 flex-1 mb-8">
                {pkg.features.map((f, j) => (
                  <li
                    key={j}
                    className="flex items-start gap-3 text-sm"
                    style={{
                      color:
                        j === 0 && f.includes("Everything")
                          ? "#C9A84C"
                          : "#94A3B8",
                    }}
                  >
                    <Check
                      size={16}
                      className="mt-0.5 shrink-0"
                      style={{ color: "#10B981" }}
                    />
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href="https://calendly.com/YOUR_LINK"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-center py-3 rounded font-semibold text-sm transition-all duration-200"
                style={
                  pkg.highlight
                    ? { background: "#C9A84C", color: "#0A0F1E" }
                    : { border: "1px solid #C9A84C", color: "#C9A84C" }
                }
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#C9A84C";
                  e.currentTarget.style.color = "#0A0F1E";
                }}
                onMouseLeave={(e) => {
                  if (!pkg.highlight) {
                    e.currentTarget.style.background = "transparent";
                    e.currentTarget.style.color = "#C9A84C";
                  }
                }}
              >
                {pkg.cta}
              </a>
            </div>
          ))}
        </div>

        <p className="text-center text-sm mt-8" style={{ color: "#64748B" }}>
          Not sure which package is right for you?{" "}
          <a
            href="https://wa.me/447403011267"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "#C9A84C" }}
            className="underline"
          >
            WhatsApp us
          </a>{" "}
          and we'll advise you honestly.
        </p>
      </div>
    </section>
  );
};

export default Packages;
