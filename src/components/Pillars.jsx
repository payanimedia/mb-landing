import { useRef, useState, useEffect } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { Typewriter, LIGHT } from './ChatDemo'

const ease = [0.16, 1, 0.3, 1]

// ── Data query demo widget ─────────────────────────────
function DataQueryWidget({ active }) {
  const [stage, setStage] = useState(0)

  useEffect(() => {
    if (!active) { setStage(0); return }
    // Reset to stage 0 — Typewriter's onDone will advance to stage 1
    setStage(0)
  }, [active])

  const BARS = [
    { label: 'Organic Search', pct: 82 },
    { label: 'Paid Social', pct: 54 },
    { label: 'Email', pct: 38 },
    { label: 'Direct', pct: 22 },
  ]

  return (
    <div style={{
      width: '100%', height: 360, borderRadius: 10, overflow: 'hidden',
      border: `1px solid ${LIGHT.border}`,
      boxShadow: '0 16px 48px rgba(0,0,0,0.08), 0 2px 8px rgba(0,0,0,0.04)',
      display: 'flex', flexDirection: 'column', background: LIGHT.bg,
    }}>
      {/* Bar */}
      <div style={{ height: 36, background: LIGHT.sidebar, display: 'flex', alignItems: 'center', padding: '0 12px', gap: 5, borderBottom: `1px solid ${LIGHT.border}`, flexShrink: 0 }}>
        <div style={{ width: 9, height: 9, borderRadius: '50%', background: '#FF5F57' }} />
        <div style={{ width: 9, height: 9, borderRadius: '50%', background: '#FFBD2E' }} />
        <div style={{ width: 9, height: 9, borderRadius: '50%', background: '#28C840' }} />
        <span style={{ flex: 1, textAlign: 'center', fontSize: 10.5, color: LIGHT.textMuted }}>app.markbase.ai</span>
        <div style={{ width: 40 }} />
      </div>
      <div style={{ flex: 1, padding: 16, display: 'flex', flexDirection: 'column' }}>
        {/* User message */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 12 }}>
          <div style={{
            background: LIGHT.userBg, color: LIGHT.userText,
            fontSize: 12.5, padding: '8px 12px', borderRadius: '7px 7px 2px 7px', lineHeight: 1.5,
            maxWidth: '80%',
          }}>
            {stage === 0
              ? <Typewriter text="Where are my leads coming from?" onDone={() => setStage(1)} />
              : 'Where are my leads coming from?'
            }
          </div>
        </div>

        {/* AI response */}
        <AnimatePresence>
          {stage >= 1 && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}
            >
              <div style={{ width: 20, height: 20, borderRadius: 4, background: '#1F1C72', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 1 }}>
                <svg width="9" height="9" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
              </div>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: 12, color: LIGHT.textSub, margin: '0 0 8px' }}>Here's your lead source breakdown:</p>
                <div style={{ background: '#ffffff', border: `1px solid ${LIGHT.border}`, borderRadius: 6, padding: '12px 14px' }}>
                  {BARS.map((bar, i) => (
                    <div key={bar.label} style={{ marginBottom: i < BARS.length - 1 ? 9 : 0 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5, color: LIGHT.textSub, marginBottom: 4 }}>
                        <span>{bar.label}</span>
                        <span style={{ color: LIGHT.text, fontWeight: 600 }}>{bar.pct}%</span>
                      </div>
                      <div style={{ height: 4, background: '#EDE9E0', borderRadius: 99, overflow: 'hidden' }}>
                        <motion.div
                          style={{ height: '100%', background: '#1F1C72', borderRadius: 99 }}
                          initial={{ width: 0 }}
                          animate={{ width: `${bar.pct}%` }}
                          transition={{ duration: 0.65, delay: 0.1 + i * 0.1, ease: 'easeOut' }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

// ── Campaign execution demo widget ─────────────────────
const STEPS = [
  'Researching audience',
  'Building strategy',
  'Writing ad copy',
  'Uploading to Google',
  'Uploading to Meta',
  'Campaign is live',
]

function CampaignWidget({ active }) {
  const [stage, setStage] = useState(0)
  const [step, setStep] = useState(-1)

  useEffect(() => {
    if (!active) { setStage(0); setStep(-1); return }
    // Reset to stage 0 — Typewriter's onDone will advance to stage 2 and start steps
    setStage(0); setStep(-1)
  }, [active])

  useEffect(() => {
    if (stage !== 2) return
    setStep(0)
    const t = setInterval(() => {
      setStep(s => {
        if (s >= STEPS.length - 1) { clearInterval(t); return s }
        return s + 1
      })
    }, 620)
    return () => clearInterval(t)
  }, [stage])

  return (
    <div style={{
      width: '100%', height: 360, borderRadius: 10, overflow: 'hidden',
      border: `1px solid ${LIGHT.border}`,
      boxShadow: '0 16px 48px rgba(0,0,0,0.08), 0 2px 8px rgba(0,0,0,0.04)',
      display: 'flex', flexDirection: 'column', background: LIGHT.bg,
    }}>
      <div style={{ height: 36, background: LIGHT.sidebar, display: 'flex', alignItems: 'center', padding: '0 12px', gap: 5, borderBottom: `1px solid ${LIGHT.border}`, flexShrink: 0 }}>
        <div style={{ width: 9, height: 9, borderRadius: '50%', background: '#FF5F57' }} />
        <div style={{ width: 9, height: 9, borderRadius: '50%', background: '#FFBD2E' }} />
        <div style={{ width: 9, height: 9, borderRadius: '50%', background: '#28C840' }} />
        <span style={{ flex: 1, textAlign: 'center', fontSize: 10.5, color: LIGHT.textMuted }}>app.markbase.ai</span>
        <div style={{ width: 40 }} />
      </div>
      <div style={{ flex: 1, padding: 16, display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 12 }}>
          <div style={{
            background: LIGHT.userBg, color: LIGHT.userText,
            fontSize: 12.5, padding: '8px 12px', borderRadius: '7px 7px 2px 7px', lineHeight: 1.5, maxWidth: '80%',
          }}>
            {stage === 0
              ? <Typewriter text="Launch a campaign for our summer sale" onDone={() => setStage(2)} />
              : 'Launch a campaign for our summer sale'
            }
          </div>
        </div>

        <AnimatePresence>
          {stage >= 2 && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}
            >
              <div style={{ width: 20, height: 20, borderRadius: 4, background: '#1F1C72', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 1 }}>
                <svg width="9" height="9" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
              </div>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: 12, color: LIGHT.textSub, margin: '0 0 8px' }}>On it. Launching across all channels:</p>
                <div style={{ background: '#ffffff', border: `1px solid ${LIGHT.border}`, borderRadius: 6, padding: '12px 14px', display: 'flex', flexDirection: 'column', gap: 7 }}>
                  {STEPS.map((label, i) => (
                    <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div style={{
                        width: 16, height: 16, borderRadius: '50%', flexShrink: 0,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        background: i < step ? '#16A34A' : i === step ? '#1F1C72' : '#EDE9E0',
                        transition: 'background 0.3s',
                      }}>
                        {i < step && <svg width="8" height="8" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7"/></svg>}
                        {i === step && <div style={{ width: 5, height: 5, borderRadius: '50%', background: 'white' }} />}
                      </div>
                      <span style={{ fontSize: 12, color: i < step ? '#1A1816' : i === step ? '#1F1C72' : '#9B9890', fontWeight: i === step ? 600 : i < step ? 500 : 400, transition: 'color 0.3s' }}>
                        {label}
                        {i === STEPS.length - 1 && i < step && (
                          <span style={{ marginLeft: 6, fontSize: 10, background: '#DCFCE7', color: '#16A34A', padding: '1px 6px', borderRadius: 99, fontWeight: 600 }}>Live</span>
                        )}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

// ── Feature row ────────────────────────────────────────
function Row({ number, title, desc, widget, reverse, bg }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })
  const [widgetActive, setWidgetActive] = useState(false)

  useEffect(() => {
    if (inView) {
      const t = setTimeout(() => setWidgetActive(true), 300)
      return () => clearTimeout(t)
    }
  }, [inView])

  return (
    <div ref={ref} style={{ background: bg || '#ffffff', borderBottom: '1px solid #E4E4E7' }}>
      <div
        style={{
          maxWidth: 1160, margin: '0 auto', padding: '80px 24px',
          display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 72,
          alignItems: 'center', direction: reverse ? 'rtl' : 'ltr',
        }}
        className="feature-row-grid"
      >
        <motion.div
          style={{ direction: 'ltr' }}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease }}
        >
          <p style={{ fontSize: 11, fontWeight: 600, color: '#71717A', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 16 }}>{number}</p>
          <h2 style={{ fontSize: 'clamp(26px, 3vw, 42px)', fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.1, color: '#0A0A0F', marginBottom: 18 }}>
            {title}
          </h2>
          <p style={{ fontSize: 16, lineHeight: 1.7, color: '#52525B', maxWidth: 380 }}>{desc}</p>
        </motion.div>

        <motion.div
          style={{ direction: 'ltr' }}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.08, ease }}
        >
          {widget(widgetActive)}
        </motion.div>
      </div>
      <style>{`.feature-row-grid { @media (max-width:768px) { grid-template-columns:1fr !important; direction:ltr !important; } }`}</style>
    </div>
  )
}

export default function Pillars() {
  return (
    <section>
      <Row
        number="02  Intelligence"
        title="Ask your data anything."
        desc="Connect every ad platform and analytics tool. Ask what's working, what's bleeding, what to do next, in plain English, with live data behind every answer."
        widget={(active) => <DataQueryWidget active={active} />}
      />
      <Row
        number="03  Execution"
        title="Describe it. Watch it launch."
        desc="Type a campaign brief. MarkBase researches the audience, writes the copy, creates assets and publishes across every channel. You approve. It executes."
        widget={(active) => <CampaignWidget active={active} />}
        reverse
        bg="#FAFAFA"
      />
    </section>
  )
}
