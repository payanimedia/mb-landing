import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const ease = [0.16, 1, 0.3, 1];

const ROWS = [
  { feature: "Connected to your live ad data", llm: true, markbase: true },
  { feature: "Agency-grade workflows", llm: false, markbase: true },
  { feature: "Executes campaigns end to end", llm: false, markbase: true },
  { feature: "Works in plain English", llm: true, markbase: true },
  { feature: "Cross-channel publishing", llm: false, markbase: true },
  { feature: "No prompting expertise needed", llm: false, markbase: true },
  { feature: "Value from first message", llm: false, markbase: true },
];

function Check({ yes }) {
  if (yes)
    return (
      <svg
        width="16"
        height="16"
        fill="none"
        stroke="#1F1C72"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        viewBox="0 0 24 24"
      >
        <path d="M5 13l4 4L19 7" />
      </svg>
    );
  return (
    <svg
      width="16"
      height="16"
      fill="none"
      stroke="#D4D4D8"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
    >
      <path d="M18 6L6 18M6 6l12 12" />
    </svg>
  );
}

export default function Comparison() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-5%" });

  return (
    <section style={{ background: "#ffffff", padding: "96px 0" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 80,
            alignItems: "flex-start",
          }}
          className="comparison-grid"
        >
          {/* Left — heading */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, ease }}
            style={{ paddingTop: 8 }}
          >
            <p
              style={{
                fontSize: 11,
                fontWeight: 600,
                color: "#71717A",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                marginBottom: 16,
              }}
            >
              Why not just use an LLM?
            </p>
            <h2
              style={{
                fontSize: "clamp(28px, 3.5vw, 48px)",
                fontWeight: 800,
                letterSpacing: "-0.035em",
                lineHeight: 1.08,
                color: "#0A0A0F",
                marginBottom: 24,
              }}
            >
              General AI advises.{" "}
              <span style={{ color: "#1F1C72" }}>MarkBase executes.</span>
            </h2>
            <p
              style={{
                fontSize: 16,
                color: "#52525B",
                lineHeight: 1.7,
                maxWidth: 380,
              }}
            >
              An LLM gives you suggestions. MarkBase has your live data, knows
              your platforms, and actually does the work from research to live
              campaign.
            </p>
          </motion.div>

          {/* Right — table */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.08, ease }}
          >
            {/* Header row */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 88px 88px",
                padding: "10px 0 10px",
                borderBottom: "2px solid #0A0A0F",
              }}
            >
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 600,
                  color: "#71717A",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                }}
              >
                Capability
              </span>
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 600,
                  color: "#71717A",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  textAlign: "center",
                }}
              >
                LLM
              </span>
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  color: "#1F1C72",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  textAlign: "center",
                }}
              >
                MarkBase
              </span>
            </div>

            {ROWS.map((row, i) => (
              <motion.div
                key={row.feature}
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{
                  duration: 0.3,
                  delay: 0.14 + i * 0.04,
                  ease: "easeOut",
                }}
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 88px 88px",
                  padding: "14px 0",
                  borderBottom: "1px solid #F4F4F5",
                  alignItems: "center",
                }}
              >
                <span style={{ fontSize: 14, color: "#3F3F46" }}>
                  {row.feature}
                </span>
                <span style={{ display: "flex", justifyContent: "center" }}>
                  <Check yes={row.llm} />
                </span>
                <span style={{ display: "flex", justifyContent: "center" }}>
                  <Check yes={row.markbase} />
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .comparison-grid { grid-template-columns: 1fr !important; gap: 48px !important; }
        }
      `}</style>
    </section>
  );
}
