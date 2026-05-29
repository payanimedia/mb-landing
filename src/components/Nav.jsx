import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Logo from "./Logo";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-50"
      style={{
        height: 60,
        background: scrolled ? "rgba(255,255,255,0.97)" : "transparent",
        borderBottom: scrolled ? "1px solid #E4E4E7" : "1px solid transparent",
        backdropFilter: scrolled ? "blur(8px)" : "none",
        transition:
          "background 200ms, border-color 200ms, backdrop-filter 200ms",
      }}
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      <div
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          padding: "0 24px",
          height: "100%",
        }}
        className="flex items-center justify-between"
      >
        <Logo />

        <nav className="hidden md:flex items-center" style={{ gap: 4 }}>
          <a
            href="https://app.markbase.ai/login"
            style={{
              fontSize: 14,
              fontWeight: 500,
              color: "#52525B",
              padding: "6px 12px",
              borderRadius: 4,
              transition: "color 150ms",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#0A0A0F")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#52525B")}
          >
            Sign In
          </a>
          <a
            href="https://app.markbase.ai/signup"
            style={{
              fontSize: 14,
              fontWeight: 500,
              color: "#ffffff",
              background: "#1F1C72",
              padding: "8px 18px",
              borderRadius: 4,
              marginLeft: 8,
              transition: "background 150ms",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#2D2A8C")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "#1F1C72")}
          >
            Get Started
          </a>
        </nav>

        <button
          className="md:hidden flex items-center justify-center"
          style={{
            width: 36,
            height: 36,
            border: "1px solid #E4E4E7",
            borderRadius: 4,
            background: "white",
            color: "#0A0A0F",
          }}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <svg
            width="16"
            height="16"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {mobileOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {mobileOpen && (
        <motion.div
          className="md:hidden bg-white border-t flex flex-col"
          style={{ borderColor: "#E4E4E7", padding: "12px 24px 16px" }}
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.15, ease: "easeOut" }}
        >
          <a
            href="https://app.markbase.ai/login"
            style={{
              fontSize: 15,
              fontWeight: 500,
              color: "#52525B",
              padding: "10px 0",
              borderBottom: "1px solid #F4F4F5",
            }}
          >
            Sign In
          </a>
          <a
            href="https://app.markbase.ai/signup"
            style={{
              fontSize: 15,
              fontWeight: 500,
              color: "#ffffff",
              background: "#1F1C72",
              padding: "10px 16px",
              borderRadius: 4,
              textAlign: "center",
              marginTop: 10,
            }}
          >
            Get Started
          </a>
        </motion.div>
      )}
    </motion.header>
  );
}
