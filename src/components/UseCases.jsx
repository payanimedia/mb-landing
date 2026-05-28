import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import { Typewriter, LIGHT } from './ChatDemo'

const ease = [0.16, 1, 0.3, 1]

// ── Use-case data ──────────────────────────────────────
const CASES = [
  {
    id: 'email',
    number: '01',
    label: 'Send emails',
    tagline: 'Reach the right people automatically',
    icon: (
      <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
      </svg>
    ),
    prompt: 'Send webinar invites to CEOs at $5M+ companies in San Francisco',
    intro: 'On it. Sending personalized invites:',
    steps: [
      'Researching 340 matching companies',
      'Identifying 89 decision-makers',
      'Writing personalized emails',
      '47 invites sent',
      'Follow-up sequence scheduled',
    ],
    result: '47 emails sent',
  },
  {
    id: 'launch',
    number: '02',
    label: 'Launch a product',
    tagline: 'Go to market across every channel',
    icon: (
      <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
        <path d="M22 2L11 13"/><path d="M22 2L15 22l-4-9-9-4 19-7z"/>
      </svg>
    ),
    prompt: 'Launch our new running shoe across email and social media',
    intro: 'Launching now across all channels:',
    steps: [
      'Writing launch copy',
      'Designing 6 social assets',
      'Scheduling 8 posts',
      'Email sent to 12k subscribers',
      'Google Ads campaign live',
    ],
    result: 'Campaign live',
  },
  {
    id: 'retarget',
    number: '03',
    label: 'Run a campaign',
    tagline: 'Re-engage visitors and convert them',
    icon: (
      <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>
      </svg>
    ),
    prompt: 'Retarget everyone who visited our pricing page this month',
    intro: 'Building your retargeting campaign:',
    steps: [
      'Building audience (2.1k visitors)',
      'Writing 3 ad variants',
      'Creating campaign structure',
      'Uploading to Meta & Google',
      'Campaign live',
    ],
    result: 'Ads live',
  },
  {
    id: 'social',
    number: '04',
    label: 'Grow on social',
    tagline: 'Build a consistent content presence',
    icon: (
      <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>
      </svg>
    ),
    prompt: 'Create and schedule weekly LinkedIn content to grow our brand',
    intro: 'Building your content calendar:',
    steps: [
      'Analyzing your top 12 posts',
      'Writing 4 LinkedIn posts',
      'Generating visuals for each post',
      'Scheduling for next 4 weeks',
      'Performance tracking set up',
    ],
    result: '4 weeks scheduled',
  },
]

// ── Animated widget for selected case ─────────────────
function CaseWidget({ caseData }) {
  const [stage, setStage] = useState(0)  // 0=typing, 1=steps animating
  const [step, setStep] = useState(-1)

  // Auto-start on mount (fresh mount via key means user just selected this case)
  useEffect(() => {
    const t = setTimeout(() => {
      // typewriter onDone will fire setStage(1)
    }, 100)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    if (stage !== 1) return
    setStep(0)
    const t = setInterval(() => {
      setStep(s => {
        if (s >= caseData.steps.length - 1) { clearInterval(t); return s }
        return s + 1
      })
    }, 680)
    return () => clearInterval(t)
  }, [stage, caseData.steps.length])

  return (
    <div style={{
      width: '100%', height: 400, borderRadius: 10, overflow: 'hidden',
      border: `1px solid ${LIGHT.border}`,
      boxShadow: '0 16px 48px rgba(0,0,0,0.08), 0 2px 8px rgba(0,0,0,0.04)',
      display: 'flex', flexDirection: 'column', background: LIGHT.bg,
    }}>
      {/* Window chrome */}
      <div style={{ height: 36, background: LIGHT.sidebar, display: 'flex', alignItems: 'center', padding: '0 12px', gap: 5, borderBottom: `1px solid ${LIGHT.border}`, flexShrink: 0 }}>
        <div style={{ width: 9, height: 9, borderRadius: '50%', background: '#FF5F57' }} />
        <div style={{ width: 9, height: 9, borderRadius: '50%', background: '#FFBD2E' }} />
        <div style={{ width: 9, height: 9, borderRadius: '50%', background: '#28C840' }} />
        <span style={{ flex: 1, textAlign: 'center', fontSize: 10.5, color: LIGHT.textMuted }}>app.markbase.ai</span>
        <div style={{ width: 40 }} />
      </div>

      {/* Chat area */}
      <div style={{ flex: 1, padding: 16, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        {/* User message */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 12 }}>
          <div style={{
            background: LIGHT.userBg, color: LIGHT.userText,
            fontSize: 12.5, padding: '8px 12px', borderRadius: '7px 7px 2px 7px', lineHeight: 1.5,
            maxWidth: '82%',
          }}>
            {stage === 0
              ? <Typewriter text={caseData.prompt} speed={22} onDone={() => setStage(1)} />
              : caseData.prompt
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
              {/* AI avatar */}
              <div style={{ width: 20, height: 20, borderRadius: 4, background: '#1F1C72', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 1 }}>
                <svg width="9" height="9" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
              </div>

              <div style={{ flex: 1 }}>
                <p style={{ fontSize: 12, color: LIGHT.textSub, margin: '0 0 8px' }}>{caseData.intro}</p>
                <div style={{ background: '#ffffff', border: `1px solid ${LIGHT.border}`, borderRadius: 6, padding: '12px 14px', display: 'flex', flexDirection: 'column', gap: 7 }}>
                  {caseData.steps.map((label, i) => {
                    const done = i < step
                    const active = i === step
                    const isLast = i === caseData.steps.length - 1
                    return (
                      <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <div style={{
                          width: 16, height: 16, borderRadius: '50%', flexShrink: 0,
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          background: done ? '#16A34A' : active ? '#1F1C72' : '#EDE9E0',
                          transition: 'background 0.3s',
                        }}>
                          {done && <svg width="8" height="8" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7"/></svg>}
                          {active && <div style={{ width: 5, height: 5, borderRadius: '50%', background: 'white' }} />}
                        </div>
                        <span style={{
                          fontSize: 12, transition: 'color 0.3s',
                          color: done ? '#1A1816' : active ? '#1F1C72' : '#9B9890',
                          fontWeight: active ? 600 : done ? 500 : 400,
                        }}>
                          {label}
                          {isLast && done && (
                            <span style={{ marginLeft: 6, fontSize: 10, background: '#DCFCE7', color: '#16A34A', padding: '1px 6px', borderRadius: 99, fontWeight: 600 }}>
                              {caseData.result}
                            </span>
                          )}
                        </span>
                      </div>
                    )
                  })}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

// ── Left-side tab item ─────────────────────────────────
function CaseTab({ c, isActive, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        display: 'flex', alignItems: 'flex-start', gap: 14,
        padding: '16px 18px', borderRadius: 8,
        background: isActive ? '#F4F4F5' : 'transparent',
        border: isActive ? '1px solid #E4E4E7' : '1px solid transparent',
        cursor: 'pointer', textAlign: 'left', width: '100%',
        transition: 'background 150ms, border-color 150ms',
      }}
      onMouseEnter={e => { if (!isActive) e.currentTarget.style.background = '#FAFAFA' }}
      onMouseLeave={e => { if (!isActive) e.currentTarget.style.background = 'transparent' }}
    >
      {/* Number */}
      <span style={{
        fontSize: 11, fontWeight: 700, color: isActive ? '#1F1C72' : '#9CA3AF',
        letterSpacing: '0.04em', marginTop: 2, flexShrink: 0, width: 20,
        transition: 'color 150ms',
      }}>
        {c.number}
      </span>

      <div style={{ flex: 1 }}>
        {/* Label */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 3 }}>
          <span style={{
            color: isActive ? '#1F1C72' : '#0A0A0F',
            fontSize: 15, fontWeight: 600, transition: 'color 150ms',
          }}>
            {c.label}
          </span>
        </div>
        {/* Tagline */}
        <p style={{ fontSize: 13, color: '#71717A', margin: 0, lineHeight: 1.5 }}>
          {c.tagline}
        </p>
      </div>

      {/* Indicator arrow — only when active */}
      <div style={{
        opacity: isActive ? 1 : 0, transition: 'opacity 150ms',
        color: '#1F1C72', flexShrink: 0, marginTop: 2,
      }}>
        <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M13 7l5 5m0 0l-5 5m5-5H6"/></svg>
      </div>
    </button>
  )
}

// ── Section ────────────────────────────────────────────
export default function UseCases() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-8%' })
  const [selected, setSelected] = useState(0)

  return (
    <section ref={ref} style={{ background: '#FAFAFA', borderBottom: '1px solid #E4E4E7' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '96px 24px' }}>

        {/* Header */}
        <div style={{ marginBottom: 56 }}>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, ease }}
            style={{ fontSize: 11, fontWeight: 600, color: '#71717A', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 14 }}
          >
            Use Cases
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.06, ease }}
            style={{
              fontSize: 'clamp(28px, 3.5vw, 48px)', fontWeight: 800,
              letterSpacing: '-0.03em', lineHeight: 1.1,
              color: '#0A0A0F', maxWidth: 480, margin: '0 0 16px',
            }}
          >
            Tell it what to do.<br />Watch it happen.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, delay: 0.1, ease }}
            style={{ fontSize: 16, lineHeight: 1.7, color: '#52525B', maxWidth: 400, margin: 0 }}
          >
            From a single email to a full go-to-market launch, MarkBase handles the execution end to end.
          </motion.p>
        </div>

        {/* Interactive 2-col layout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.14, ease }}
          style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: 40, alignItems: 'start' }}
          className="usecases-grid"
        >
          {/* Left — tab list */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, position: 'sticky', top: 80 }}>
            {CASES.map((c, i) => (
              <CaseTab
                key={c.id}
                c={c}
                isActive={selected === i}
                onClick={() => setSelected(i)}
              />
            ))}
          </div>

          {/* Right — animated widget, key forces remount on case change */}
          <AnimatePresence mode="wait">
            <motion.div
              key={selected}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
            >
              <CaseWidget caseData={CASES[selected]} />
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .usecases-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  )
}
