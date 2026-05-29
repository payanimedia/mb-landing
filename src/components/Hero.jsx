import { motion } from "framer-motion";
import ChatDemo from "./ChatDemo";

const ease = [0.16, 1, 0.3, 1];

export default function Hero() {
  return (
    <section
      style={{
        background: "#ffffff",
        paddingTop: 176,
        paddingBottom: 80,
        overflow: "hidden",
      }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
        {/* 2-col grid: text left, mockup right */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "55% 45%",
            gap: 1,
            alignItems: "center",
          }}
          className="hero-grid"
        >
          {/* Left — copy */}
          <div style={{ paddingTop: 16, paddingBottom: 32 }}>
            {/* Beta badge */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease }}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                marginBottom: 32,
              }}
            >
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  fontSize: 12,
                  fontWeight: 500,
                  color: "#52525B",
                  border: "1px solid #E4E4E7",
                  borderRadius: 4,
                  padding: "5px 10px",
                  background: "#FAFAFA",
                }}
              >
                <span
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    background: "#22C55E",
                    flexShrink: 0,
                  }}
                />
                Now in beta
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05, ease }}
              style={{
                fontSize: "clamp(38px, 4.5vw, 64px)",
                fontWeight: 800,
                lineHeight: 1.05,
                letterSpacing: "-0.04em",
                color: "#0A0A0F",
                margin: "0 0 24px",
              }}
            >
              All your marketing.
              <br />
              <span style={{ color: "#1F1C72" }}>One conversation.</span>
            </motion.h1>

            {/* Subtext */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.12, ease }}
              style={{
                fontSize: 17,
                lineHeight: 1.65,
                color: "#52525B",
                maxWidth: 420,
                margin: "0 0 36px",
              }}
            >
              Connect Google Ads, Meta, LinkedIn and Analytics. Ask anything
              about your data, or describe a campaign brief and watch it execute
              end to end.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.18, ease }}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                flexWrap: "wrap",
              }}
            >
              <a
                href="https://app.markbase.ai/signup"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  fontSize: 15,
                  fontWeight: 600,
                  color: "#ffffff",
                  background: "#E8500A",
                  padding: "12px 24px",
                  borderRadius: 4,
                  transition: "background 150ms, transform 150ms",
                  whiteSpace: "nowrap",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#CF460A";
                  e.currentTarget.style.transform = "translateY(-1px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "#E8500A";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                Get Started Free
                <svg
                  width="14"
                  height="14"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2.5}
                    d="M13 7l5 5m0 0l-5 5m5-5H6"
                  />
                </svg>
              </a>
              <a
                href="#how-it-works"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  fontSize: 15,
                  fontWeight: 500,
                  color: "#52525B",
                  padding: "12px 20px",
                  borderRadius: 4,
                  border: "1px solid #E4E4E7",
                  background: "white",
                  transition: "border-color 150ms, color 150ms",
                  whiteSpace: "nowrap",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#A1A1AA";
                  e.currentTarget.style.color = "#0A0A0F";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "#E4E4E7";
                  e.currentTarget.style.color = "#52525B";
                }}
              >
                See how it works
              </a>
            </motion.div>

            {/* Social proof */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.28, ease }}
              style={{ fontSize: 13, color: "#71717A", marginTop: 20 }}
            >
              $2M+ in ad spend managed · No credit card required
            </motion.p>
          </div>

          {/* Right — product mockup, vertically centered */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease }}
            style={{
              position: "relative",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginRight: -48,
            }}
          >
            <ChatDemo />
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
          .hero-grid > div:last-child {
            margin-right: 0 !important;
          }
        }
      `}</style>
    </section>
  );
}
