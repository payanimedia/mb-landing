import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const PLATFORMS = [
  "Google Ads",
  "Meta Ads",
  "LinkedIn Ads",
  "Google Analytics",
  "HubSpot",
  "TikTok Ads",
  "Shopify",
  "Salesforce",
  "Klaviyo",
  "Mailchimp",
  "Stripe",
];

// Duplicate the list so we can translate by exactly -50% for a seamless loop
const REPEATED = Array(8).fill(PLATFORMS).flat();

const marqueeStyle = `
  @keyframes marquee {
    0%   { transform: translateX(0); }
    100% { transform: translateX(-12.5%); }
  }
  .animate-marquee {
    animation: marquee 18s linear infinite;
    will-change: transform;
  }
`;

export default function Logos() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-5%" });

  return (
    <section
      style={{
        borderTop: "1px solid #E4E4E7",
        borderBottom: "1px solid #E4E4E7",
        background: "#FAFAFA",
        padding: "20px 0",
        overflow: "hidden",
      }}
    >
      <style>{marqueeStyle}</style>
      <div
        style={{
          width: "100%",
          maxWidth: 1280,
          margin: "0 auto",
          overflow: "hidden",
        }}
      >
        <div ref={ref} style={{ display: "flex", alignItems: "center" }}>
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="animate-marquee"
            style={{ display: "flex", whiteSpace: "nowrap" }}
          >
            {REPEATED.map((name, i) => (
              <span
                key={i}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  fontSize: 13,
                  fontWeight: 500,
                  color: "#A1A1AA",
                }}
              >
                {name}
                <span
                  style={{
                    width: 4,
                    height: 4,
                    borderRadius: "50%",
                    background: "#E4E4E7",
                    display: "inline-block",
                    margin: "0 30px",
                  }}
                />
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
