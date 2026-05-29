import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const ease = [0.16, 1, 0.3, 1];

const CONNECTORS = [
  {
    name: "Google Ads",
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <rect x="1" y="12" width="5" height="10" rx="1" fill="#FBBC04" />
        <rect x="9.5" y="7" width="5" height="15" rx="1" fill="#4285F4" />
        <rect x="18" y="3" width="5" height="19" rx="1" fill="#34A853" />
      </svg>
    ),
  },
  {
    name: "Meta Ads",
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path
          d="M12 2C6.477 2 2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12c0-5.523-4.477-10-10-10z"
          fill="#0866FF"
        />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    icon: (
      <svg viewBox="0 0 24 24" fill="#0A66C2">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    name: "Google Analytics",
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <rect x="13" y="2" width="5" height="20" rx="2.5" fill="#E37400" />
        <rect x="7" y="9" width="5" height="13" rx="2.5" fill="#F9AB00" />
        <circle cx="4" cy="19" r="2.5" fill="#E37400" />
      </svg>
    ),
  },
  {
    name: "HubSpot",
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path
          d="M18.164 7.93V5.637a1.56 1.56 0 00.9-1.412V4.18a1.561 1.561 0 00-3.12 0v.044a1.56 1.56 0 00.9 1.413V7.93a4.43 4.43 0 00-2.107 1.028L8.17 5.112a1.747 1.747 0 00.057-.434 1.76 1.76 0 10-1.76 1.76c.217 0 .423-.042.614-.115l6.4 3.737A4.405 4.405 0 0013 11.778a4.43 4.43 0 00.632 2.29l-1.936 1.937a1.41 1.41 0 00-.416-.065 1.418 1.418 0 101.418 1.418 1.41 1.41 0 00-.066-.416l1.915-1.914a4.44 4.44 0 102.617-7.098z"
          fill="#FF7A59"
        />
      </svg>
    ),
  },
  {
    name: "TikTok Ads",
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path
          d="M19.321 5.562a4.926 4.926 0 01-.461-.22 4.944 4.944 0 01-1.908-2.17A4.956 4.956 0 0116.8 2h-2.98v13.667c0 1.238-1.005 2.243-2.243 2.243s-2.243-1.005-2.243-2.243 1.005-2.243 2.243-2.243c.22 0 .432.032.632.09V10.42a5.562 5.562 0 00-.632-.036c-3.07 0-5.577 2.507-5.577 5.577S9.507 21.538 12.577 21.538s5.577-2.507 5.577-5.577V9.077a7.845 7.845 0 004.846 1.663V7.755a4.974 4.974 0 01-3.679-2.193z"
          fill="#000"
        />
      </svg>
    ),
  },
  {
    name: "Shopify",
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M5 8h14l-1.5 13H6.5L5 8z" fill="#96BF48" />
        <path
          d="M9 8V5.5a3 3 0 016 0V8"
          stroke="#5E8E3E"
          strokeWidth="1.5"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M9.5 12.5a2.5 2.5 0 005 0"
          stroke="white"
          strokeWidth="1.5"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
    ),
  },
  {
    name: "Klaviyo",
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M3 3h8.5L20 12l-8.5 9H3l8.5-9L3 3z" fill="#000" />
      </svg>
    ),
  },
  {
    name: "Mailchimp",
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <rect x="1" y="1" width="22" height="22" rx="5" fill="#FFE01B" />
        <path
          d="M4 17V8l8 5 8-5v9"
          stroke="#000"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
    ),
  },
  {
    name: "Stripe",
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M2 6.5C2 4.567 3.567 3 5.5 3h13C20.433 3 22 4.567 22 6.5v11c0 1.933-1.567 3.5-3.5 3.5h-13C3.567 21 2 19.433 2 17.5v-11zm9.02 1.87c0-.51.42-.71.84-.71.72 0 1.59.35 2.22.75l.33-1.96a5.88 5.88 0 00-2.54-.55c-2.01 0-3.28 1.04-3.28 2.69 0 2.6 3.4 2.19 3.4 3.31 0 .6-.49.79-1.01.79-.77 0-1.79-.4-2.51-.93l-.35 1.99c.77.42 1.72.65 2.67.65 2.06 0 3.38-.97 3.38-2.74 0-2.74-3.15-2.29-3.15-3.29z"
          fill="#635BFF"
        />
      </svg>
    ),
  },
  {
    name: "Salesforce",
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path
          d="M10.116 5.095A3.915 3.915 0 0112.96 4c1.435 0 2.693.764 3.39 1.91a4.613 4.613 0 011.69-.32c2.58 0 4.67 2.11 4.67 4.71 0 2.6-2.09 4.71-4.67 4.71-.33 0-.65-.04-.96-.1a3.47 3.47 0 01-3.1 1.94 3.44 3.44 0 01-1.63-.41A3.88 3.88 0 019.7 17.9a3.87 3.87 0 01-3.72-2.76 3.69 3.69 0 01-.7.07C3.02 15.21 1 13.17 1 10.66c0-2.3 1.69-4.2 3.9-4.51a4.36 4.36 0 014.216-1.054z"
          fill="#00A1E0"
        />
      </svg>
    ),
  },
  {
    name: "Slack",
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path
          d="M5.042 15.165a2.528 2.528 0 01-2.52 2.523A2.528 2.528 0 010 15.165a2.527 2.527 0 012.522-2.52h2.52v2.52zM6.313 15.165a2.527 2.527 0 012.521-2.52 2.527 2.527 0 012.521 2.52v6.313A2.528 2.528 0 018.834 24a2.528 2.528 0 01-2.521-2.522v-6.313zM8.834 5.042a2.528 2.528 0 01-2.521-2.52A2.528 2.528 0 018.834 0a2.527 2.527 0 012.521 2.522v2.52H8.834zM8.834 6.313a2.527 2.527 0 012.521 2.521 2.527 2.527 0 01-2.521 2.521H2.522A2.528 2.528 0 010 8.834a2.528 2.528 0 012.522-2.521h6.312zM18.956 8.834a2.528 2.528 0 012.522-2.521A2.528 2.528 0 0124 8.834a2.527 2.527 0 01-2.522 2.521h-2.522V8.834zM17.688 8.834a2.527 2.527 0 01-2.523 2.521 2.526 2.526 0 01-2.52-2.521V2.522A2.527 2.527 0 0115.165 0a2.528 2.528 0 012.523 2.522v6.312zM15.165 18.956a2.528 2.528 0 012.523 2.522A2.528 2.528 0 0115.165 24a2.527 2.527 0 01-2.52-2.522v-2.522h2.52zM15.165 17.688a2.527 2.527 0 01-2.52-2.523 2.526 2.526 0 012.52-2.52h6.313A2.527 2.527 0 0124 15.165a2.528 2.528 0 01-2.522 2.523h-6.313z"
          fill="#4A154B"
        />
      </svg>
    ),
  },
  {
    name: "X / Twitter",
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path
          d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.733-8.835L2.25 2.25h6.893l4.266 5.64 4.835-5.64zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z"
          fill="#000"
        />
      </svg>
    ),
  },
  {
    name: "YouTube",
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path
          d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"
          fill="#FF0000"
        />
      </svg>
    ),
  },
  {
    name: "Pinterest",
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path
          d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 01.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12.001 24c6.627 0 12-5.373 12-12S18.627 0 12 0z"
          fill="#E60023"
        />
      </svg>
    ),
  },
  {
    name: "Gmail",
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <rect x="2" y="4" width="20" height="16" rx="2" fill="#EA4335" />
        <path
          d="M2 6.5l10 7 10-7"
          stroke="white"
          strokeWidth="1.5"
          fill="none"
        />
      </svg>
    ),
  },
  {
    name: "Zapier",
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path
          d="M5 7h14L5 17h14"
          stroke="#FF4A00"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    name: "ActiveCampaign",
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <rect width="24" height="24" rx="5" fill="#356AE6" />
        <path d="M13 4L7 13h5L9 20l8-11h-5z" fill="white" />
      </svg>
    ),
  },
  {
    name: "Airtable",
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <rect x="2" y="2" width="9" height="9" rx="1.5" fill="#FCB400" />
        <rect x="13" y="2" width="9" height="9" rx="1.5" fill="#18BFFF" />
        <rect x="2" y="13" width="9" height="9" rx="1.5" fill="#F82B60" />
        <rect x="13" y="13" width="9" height="9" rx="1.5" fill="#20C933" />
      </svg>
    ),
  },
  {
    name: "Segment",
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="2.5" fill="#52BD94" />
        <path
          d="M12 9.5V4M12 14.5V20M9.5 12H4M14.5 12H20M6.7 6.7l2.1 2.1M15.2 15.2l2.1 2.1M6.7 17.3l2.1-2.1M15.2 8.8l2.1-2.1"
          stroke="#52BD94"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    name: "Intercom",
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <rect x="2" y="3" width="20" height="14" rx="3" fill="#1F8DED" />
        <path
          d="M2 17l3.5 4H20"
          stroke="#1F8DED"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="8" cy="10" r="1.5" fill="white" />
        <circle cx="12" cy="10" r="1.5" fill="white" />
        <circle cx="16" cy="10" r="1.5" fill="white" />
      </svg>
    ),
  },
];

// Center hub MarkBase icon
function HubIcon() {
  return (
    <div
      style={{
        width: 64,
        height: 64,
        borderRadius: 16,
        background: "#1F1C72",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow:
          "0 0 0 8px rgba(31,28,114,0.08), 0 0 0 16px rgba(31,28,114,0.04)",
      }}
    >
      <svg
        width="28"
        height="28"
        fill="none"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        viewBox="0 0 24 24"
      >
        <path d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    </div>
  );
}

function ConnectorTile({ name, color, icon, index, inView }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.4, delay: 0.05 * index, ease }}
      title={name}
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 8,
        cursor: "default",
      }}
    >
      <motion.div
        whileHover={{ y: -4, boxShadow: "0 12px 32px rgba(0,0,0,0.12)" }}
        transition={{ duration: 0.2 }}
        style={{
          width: 56,
          height: 56,
          borderRadius: 14,
          background: "#ffffff",
          border: "1px solid #E4E4E7",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
          padding: 12,
        }}
      >
        <div
          style={{
            width: 28,
            height: 28,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {icon}
        </div>
      </motion.div>
      <span
        style={{
          fontSize: 11,
          color: "#71717A",
          fontWeight: 500,
          textAlign: "center",
          whiteSpace: "nowrap",
        }}
      >
        {name}
      </span>
    </motion.div>
  );
}

// Animated "connecting" line between two points
function PulseOrb({ delay = 0 }) {
  return (
    <motion.div
      animate={{ x: ["0%", "100%"] }}
      transition={{ duration: 1.6, repeat: Infinity, ease: "linear", delay }}
      style={{
        position: "absolute",
        top: "50%",
        left: 0,
        width: 6,
        height: 6,
        borderRadius: "50%",
        background: "#1F1C72",
        opacity: 0.7,
        transform: "translateY(-50%)",
      }}
    />
  );
}

export default function Connectors() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-8%" });

  const topRow = CONNECTORS.slice(0, 11);
  const bottomRow = CONNECTORS.slice(11, 22);

  return (
    <section
      ref={ref}
      style={{ background: "#ffffff", borderBottom: "1px solid #E4E4E7" }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "96px 24px" }}>
        {/* Header */}
        <div style={{ marginBottom: 64 }}>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, ease }}
            style={{
              fontSize: 11,
              fontWeight: 600,
              color: "#71717A",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              marginBottom: 16,
            }}
          >
            01 Integrations
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.05, ease }}
            style={{
              fontSize: "clamp(32px, 4vw, 52px)",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              lineHeight: 1.08,
              color: "#0A0A0F",
              maxWidth: 560,
              marginBottom: 16,
            }}
          >
            Every channel.
            <br />
            One workspace.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, delay: 0.1, ease }}
            style={{
              fontSize: 16,
              lineHeight: 1.7,
              color: "#52525B",
              maxWidth: 420,
            }}
          >
            MarkBase connects to your entire stack: ad platforms, analytics,
            CRM, email, and e-commerce. Every decision backed by real data.
          </motion.p>
        </div>

        {/* Hub visual */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.15, ease }}
          style={{
            background: "#F8F7F4",
            border: "1px solid #E4E4E7",
            borderRadius: 16,
            padding: "48px 40px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 40,
          }}
        >
          {/* Top row */}
          <div
            style={{
              display: "flex",
              gap: 28,
              flexWrap: "wrap",
              justifyContent: "center",
              alignItems: "flex-end",
            }}
          >
            {topRow.map((c, i) => (
              <ConnectorTile key={c.name} {...c} index={i} inView={inView} />
            ))}
          </div>

          {/* Center hub with converging lines */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
              width: "100%",
              justifyContent: "center",
            }}
          >
            {/* Line left */}
            <div
              style={{
                flex: 1,
                maxWidth: 200,
                height: 1,
                position: "relative",
                overflow: "hidden",
                background: "linear-gradient(to right, transparent, #1F1C72)",
              }}
            >
              <PulseOrb delay={0} />
            </div>

            {/* Hub */}
            <motion.div
              animate={inView ? { scale: [1, 1.04, 1] } : {}}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.3,
              }}
            >
              <HubIcon />
            </motion.div>

            {/* Line right */}
            <div
              style={{
                flex: 1,
                maxWidth: 200,
                height: 1,
                position: "relative",
                overflow: "hidden",
                background: "linear-gradient(to left, transparent, #1F1C72)",
              }}
            >
              <PulseOrb delay={0.8} />
            </div>
          </div>

          {/* Bottom row */}
          <div
            style={{
              display: "flex",
              gap: 28,
              flexWrap: "wrap",
              justifyContent: "center",
              alignItems: "flex-start",
            }}
          >
            {bottomRow.map((c, i) => (
              <ConnectorTile
                key={c.name}
                {...c}
                index={i + 8}
                inView={inView}
              />
            ))}
          </div>
        </motion.div>

        {/* Footer note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.4, delay: 0.5, ease }}
          style={{
            marginTop: 24,
            fontSize: 13,
            color: "#9CA3AF",
            textAlign: "center",
          }}
        >
          + more coming soon. Request an integration.
        </motion.p>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .connectors-hub { padding: 32px 20px !important; }
        }
      `}</style>
    </section>
  );
}
