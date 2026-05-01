import { useState, useEffect } from "react";

const StickyCTA = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 600);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!visible) return null;

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-40 lg:hidden px-4 py-3 flex gap-3"
      style={{
        background: "rgba(10,15,30,0.97)",
        borderTop: "1px solid #1E2D45",
        backdropFilter: "blur(10px)",
      }}
    >
      <a
        href="https://wa.me/447403011267"
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 text-center py-3 rounded font-semibold text-sm"
        style={{ border: "1px solid #C9A84C", color: "#C9A84C" }}
      >
        💬 WhatsApp
      </a>

      <a
        href="https://calendly.com/YOUR_LINK"
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 text-center py-3 rounded font-semibold text-sm"
        style={{ background: "#C9A84C", color: "#0A0F1E" }}
      >
        📅 Book Free Audit
      </a>
    </div>
  );
};

export default StickyCTA;
