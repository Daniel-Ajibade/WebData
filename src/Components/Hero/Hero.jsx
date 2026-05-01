const Hero = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #0A0F1E 0%, #0D1526 60%, #0A0F1E 100%)",
      }}
    >
      {/* Background Image Placeholder */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/hero-bg.jpg"
          alt="Modern UK city skyline with property buildings — hero background"
          className="w-full h-full object-cover object-center"
          style={{ opacity: 0.2 }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, rgba(10,15,30,0.95) 0%, rgba(13,21,38,0.85) 100%)",
          }}
        />
      </div>

      {/* Gold grid overlay */}
      <div
        className="absolute inset-0 z-0 opacity-5"
        style={{
          backgroundImage:
            "linear-gradient(#C9A84C 1px, transparent 1px), linear-gradient(90deg, #C9A84C 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-32">
        {/* Badge */}
        <div
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border mb-6 text-sm font-body"
          style={{
            borderColor: "#C9A84C33",
            background: "rgba(201,168,76,0.08)",
            color: "#C9A84C",
          }}
        >
          <span
            className="w-2 h-2 rounded-full animate-pulse-gold inline-block"
            style={{ background: "#C9A84C" }}
          ></span>
          UK's Lead Generation Specialist for Estate Agents
        </div>

        {/* Headline */}
        <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight mb-6 animate-fade-up">
          Turn Your Estate Agency Website Into a{" "}
          <span
            style={{
              background: "linear-gradient(135deg, #C9A84C, #E2BC6A)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Lead Generation Machine
          </span>
        </h1>

        {/* Subheading */}
        <p
          className="text-lg sm:text-xl max-w-3xl mx-auto mb-10 leading-relaxed"
          style={{ color: "#94A3B8" }}
        >
          We help UK estate agents generate more buyer, seller, landlord, and
          tenant leads through high-converting websites, Google Ads, and proven
          lead generation systems — not just web design.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
          <a
            href="https://calendly.com/YOUR_LINK"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-8 py-4 rounded font-semibold text-base transition-all duration-200 shadow-lg"
            style={{ background: "#C9A84C", color: "#0A0F1E" }}
            onMouseEnter={(e) => (e.target.style.background = "#E2BC6A")}
            onMouseLeave={(e) => (e.target.style.background = "#C9A84C")}
          >
            📅 Book Your Free Audit
          </a>
          <a
            href="https://wa.me/447403011267"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-8 py-4 rounded font-semibold text-base border transition-all duration-200"
            style={{ borderColor: "#C9A84C", color: "#C9A84C" }}
            onMouseEnter={(e) => {
              e.target.style.background = "rgba(201,168,76,0.1)";
            }}
            onMouseLeave={(e) => {
              e.target.style.background = "transparent";
            }}
          >
            💬 WhatsApp Consultation
          </a>
        </div>

        {/* Social Proof Strip */}
        <div
          className="flex flex-wrap justify-center gap-8 pt-8 border-t"
          style={{ borderColor: "#1E2D45" }}
        >
          {[
            { value: "3x", label: "Average Lead Increase" },
            { value: "48hrs", label: "Audit Turnaround" },
            { value: "100%", label: "UK Estate Agent Focus" },
            { value: "£0", label: "Free Initial Audit" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div
                className="font-heading text-2xl font-bold"
                style={{ color: "#C9A84C" }}
              >
                {stat.value}
              </div>
              <div className="text-xs mt-1" style={{ color: "#94A3B8" }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <div
          className="w-6 h-10 rounded-full border-2 flex items-start justify-center pt-2"
          style={{ borderColor: "#C9A84C33" }}
        >
          <div
            className="w-1 h-3 rounded-full"
            style={{ background: "#C9A84C" }}
          ></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
