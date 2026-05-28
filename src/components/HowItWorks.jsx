import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const ease = [0.16, 1, 0.3, 1]

const STEPS = [
  {
    n: '01',
    title: 'Connect',
    desc: 'Link Google Ads, Meta, LinkedIn and Google Analytics in one click. MarkBase reads your live data from the moment you connect.',
  },
  {
    n: '02',
    title: 'Ask or command',
    desc: 'Type a question to get instant analysis from your real data. Or describe a campaign: audience, goal, budget, and MarkBase takes it from there.',
  },
  {
    n: '03',
    title: 'It executes',
    desc: 'Insights appear instantly. Campaigns go live across channels: copy written, assets created, targeting set, budgets allocated. You review. Done.',
  },
]

export default function HowItWorks() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-5%' })

  return (
    <section id="how-it-works" style={{ background: '#F4F4F5', borderTop: '1px solid #E4E4E7', borderBottom: '1px solid #E4E4E7', padding: '96px 0' }}>
      <div style={{ maxWidth: 1160, margin: '0 auto', padding: '0 24px' }}>

        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease }}
          style={{ marginBottom: 72 }}
        >
          <p style={{ fontSize: 11, fontWeight: 600, color: '#71717A', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 16 }}>How it works</p>
          <h2 style={{
            fontSize: 'clamp(32px, 4vw, 52px)', fontWeight: 800,
            letterSpacing: '-0.035em', lineHeight: 1.06, color: '#0A0A0F',
            maxWidth: 520,
          }}>
            Three steps to autonomous marketing.
          </h2>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0', borderLeft: '1px solid #E4E4E7' }} className="steps-grid">
          {STEPS.map((step, i) => (
            <motion.div
              key={step.n}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: i * 0.08, ease }}
              style={{
                padding: '40px 40px 40px',
                borderRight: '1px solid #E4E4E7',
                borderBottom: 'none',
              }}
            >
              <p style={{ fontSize: 13, fontWeight: 700, color: '#1F1C72', letterSpacing: '0.04em', marginBottom: 24, fontVariantNumeric: 'tabular-nums' }}>
                {step.n}
              </p>
              <h3 style={{ fontSize: 22, fontWeight: 700, color: '#0A0A0F', letterSpacing: '-0.02em', marginBottom: 14, lineHeight: 1.2 }}>
                {step.title}
              </h3>
              <p style={{ fontSize: 15, color: '#52525B', lineHeight: 1.7 }}>
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
      <style>{`
        @media (max-width: 768px) {
          .steps-grid { grid-template-columns: 1fr !important; border-left: none !important; }
          .steps-grid > div { border-right: none !important; border-left: 1px solid #E4E4E7 !important; border-bottom: 1px solid #E4E4E7 !important; }
        }
      `}</style>
    </section>
  )
}
