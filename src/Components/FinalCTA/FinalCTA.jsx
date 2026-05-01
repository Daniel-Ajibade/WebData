const FinalCTA = () => {
  return (
    <section
      id="final-cta"
      className="py-20 lg:py-28 relative overflow-hidden"
      style={{ background: "#0A0F1E" }}
    >
      {/* Gold glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div
          className="w-96 h-96 rounded-full opacity-10 blur-3xl"
          style={{ background: "#C9A84C" }}
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span
          className="text-sm font-semibold uppercase tracking-widest"
          style={{ color: "#C9A84C" }}
        >
          Ready to Grow?
        </span>
        <h2 className="font-heading text-3xl sm:text-4xl lg:text-6xl font-bold text-white mt-4 mb-6 leading-tight">
          Let's Turn Your Website Into a{" "}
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
        </h2>
        <p
          className="text-base sm:text-lg mb-10 max-w-2xl mx-auto"
          style={{ color: "#94A3B8" }}
        >
          Book your free audit today. We'll show you exactly where you're losing
          leads and how to fix it — no obligation, no hard sell.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="https://calendly.com/YOUR_LINK"
            target="_blank"
            rel="noopener noreferrer"
            className="px-10 py-4 rounded font-bold text-base transition-all duration-200 shadow-xl"
            style={{ background: "#C9A84C", color: "#0A0F1E" }}
            onMouseEnter={(e) => (e.target.style.background = "#E2BC6A")}
            onMouseLeave={(e) => (e.target.style.background = "#C9A84C")}
          >
            📅 Book Free Audit — It's Free
          </a>
          <a
            href="https://wa.me/447403011267"
            target="_blank"
            rel="noopener noreferrer"
            className="px-10 py-4 rounded font-bold text-base border transition-all duration-200"
            style={{ borderColor: "#C9A84C", color: "#C9A84C" }}
            onMouseEnter={(e) =>
              (e.target.style.background = "rgba(201,168,76,0.1)")
            }
            onMouseLeave={(e) => (e.target.style.background = "transparent")}
          >
            💬 WhatsApp Now
          </a>
        </div>
        <p className="text-xs mt-6" style={{ color: "#64748B" }}>
          Free audit • No obligation • Response within 24 hours
        </p>
      </div>
    </section>
  );
};

export default FinalCTA;
