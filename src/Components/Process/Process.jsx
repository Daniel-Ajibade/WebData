import { ClipboardList, Lightbulb, Rocket } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: <ClipboardList size={28} />,
    title: "Free Website & Lead Audit",
    desc: "We analyse your current website, Google Ads account (if applicable), and local SEO position. You receive a detailed audit report highlighting exactly where you're losing leads — completely free.",
    cta: "Book Your Free Audit",
    link: "https://calendly.com/YOUR_LINK",
  },
  {
    number: "02",
    icon: <Lightbulb size={28} />,
    title: "Custom Strategy & Optimisation Plan",
    desc: "Based on the audit, we build a tailored lead generation strategy for your agency. We walk you through exactly what we'll fix, build, and launch — with clear timelines and expected outcomes.",
    cta: null,
    link: null,
  },
  {
    number: "03",
    icon: <Rocket size={28} />,
    title: "Lead Generation System Launch",
    desc: "We implement the full strategy — optimised website, Google Ads, SEO improvements, lead capture forms, and WhatsApp integration. Your enquiry pipeline starts filling within weeks.",
    cta: null,
    link: null,
  },
];

const Process = () => {
  return (
    <section
      id="process"
      className="py-20 lg:py-28"
      style={{ background: "#0A0F1E" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span
            className="text-sm font-semibold uppercase tracking-widest"
            style={{ color: "#C9A84C" }}
          >
            How It Works
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-3 mb-4">
            3 Steps to More{" "}
            <span style={{ color: "#C9A84C" }}>Property Leads</span>
          </h2>
          <p className="max-w-2xl mx-auto" style={{ color: "#94A3B8" }}>
            Simple, transparent, and results-focused. Here's exactly how we work
            together.
          </p>
        </div>

        <div className="relative">
          {/* Connector line (desktop) */}
          <div
            className="hidden lg:block absolute top-16 left-1/6 right-1/6 h-px"
            style={{
              background:
                "linear-gradient(90deg, transparent, #C9A84C, #C9A84C, transparent)",
              top: "3.5rem",
              left: "18%",
              right: "18%",
              position: "absolute",
            }}
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {steps.map((step, i) => (
              <div
                key={i}
                className="relative flex flex-col items-center text-center p-8 rounded-2xl border"
                style={{ background: "#111827", borderColor: "#1E2D45" }}
              >
                {/* Number */}
                <div
                  className="font-heading text-6xl font-bold mb-4 opacity-10 absolute top-4 right-6"
                  style={{ color: "#C9A84C" }}
                >
                  {step.number}
                </div>
                {/* Icon */}
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mb-5 z-10"
                  style={{
                    background: "rgba(201,168,76,0.1)",
                    color: "#C9A84C",
                  }}
                >
                  {step.icon}
                </div>
                <h3 className="font-heading text-xl font-bold text-white mb-3">
                  {step.title}
                </h3>
                <p
                  className="text-sm leading-relaxed mb-5"
                  style={{ color: "#94A3B8" }}
                >
                  {step.desc}
                </p>
                {step.cta && (
                  <a
                    href={step.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto px-6 py-3 rounded font-semibold text-sm transition-all duration-200"
                    style={{ background: "#C9A84C", color: "#0A0F1E" }}
                    onMouseEnter={(e) =>
                      (e.target.style.background = "#E2BC6A")
                    }
                    onMouseLeave={(e) =>
                      (e.target.style.background = "#C9A84C")
                    }
                  >
                    {step.cta}
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
