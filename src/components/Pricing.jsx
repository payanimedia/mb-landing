import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const ease = [0.16, 1, 0.3, 1]

const PLANS = [
  {
    name: 'Intelligence',
    price: '$149',
    freq: '/mo',
    desc: 'Analytics and reporting for teams ready to ditch their dashboards.',
    features: [
      'Connect up to 3 ad platforms',
      'Plain-English data queries',
      'Automated weekly reports',
      'Google Analytics integration',
      'Email support',
    ],
    cta: 'Start free trial',
    href: 'https://app.markbase.ai/signup',
    highlight: false,
  },
  {
    name: 'Core',
    price: '$2,500',
    freq: '/mo',
    desc: 'Full autonomous campaign execution. Your AI marketing team, end to end.',
    badge: 'Most popular',
    features: [
      'Everything in Intelligence',
      'Full campaign execution',
      'All 6 platform integrations',
      'AI asset creation',
      'Dedicated onboarding',
      'Priority support',
    ],
    cta: 'Get started',
    href: 'https://app.markbase.ai/signup',
    highlight: true,
  },
  {
    name: 'Enterprise',
    price: '$5,000',
    freq: '/mo',
    desc: 'Dedicated models, custom workflows, and white-glove onboarding.',
    features: [
      'Everything in Core',
      'Dedicated AI model',
      'Custom workflow builder',
      'SLA guarantees',
      'Slack and phone support',
      'Custom integrations',
    ],
    cta: 'Contact sales',
    href: 'https://app.markbase.ai/signup',
    highlight: false,
  },
]

export default function Pricing() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-5%' })

  return (
    <section id="pricing" style={{ background: '#F4F4F5', borderTop: '1px solid #E4E4E7', padding: '96px 0' }}>
      <div style={{ maxWidth: 1160, margin: '0 auto', padding: '0 24px' }}>

        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease }}
          style={{ marginBottom: 64 }}
        >
          <p style={{ fontSize: 11, fontWeight: 600, color: '#71717A', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 16 }}>Pricing</p>
          <h2 style={{
            fontSize: 'clamp(32px, 4vw, 52px)', fontWeight: 800,
            letterSpacing: '-0.035em', lineHeight: 1.06, color: '#0A0A0F',
          }}>
            Replace your agency, not your budget.
          </h2>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }} className="pricing-grid">
          {PLANS.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: i * 0.07, ease }}
              style={{
                background: plan.highlight ? '#1F1C72' : '#ffffff',
                border: plan.highlight ? 'none' : '1px solid #E4E4E7',
                borderRadius: 8,
                padding: 32,
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div style={{ marginBottom: 24 }}>
                {plan.badge && (
                  <span style={{
                    display: 'inline-block', fontSize: 11, fontWeight: 600,
                    color: plan.highlight ? '#1F1C72' : '#52525B',
                    background: plan.highlight ? '#ffffff' : '#F4F4F5',
                    padding: '3px 10px', borderRadius: 4, marginBottom: 12,
                    letterSpacing: '0.04em',
                  }}>
                    {plan.badge}
                  </span>
                )}
                <p style={{ fontSize: 13, fontWeight: 600, color: plan.highlight ? '#A5B4FC' : '#71717A', marginBottom: 8 }}>
                  {plan.name}
                </p>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginBottom: 12 }}>
                  <span style={{ fontSize: 44, fontWeight: 800, letterSpacing: '-0.03em', color: plan.highlight ? '#ffffff' : '#0A0A0F', lineHeight: 1 }}>
                    {plan.price}
                  </span>
                  <span style={{ fontSize: 14, color: plan.highlight ? '#A5B4FC' : '#71717A' }}>{plan.freq}</span>
                </div>
                <p style={{ fontSize: 14, color: plan.highlight ? '#C7D2FE' : '#52525B', lineHeight: 1.6 }}>
                  {plan.desc}
                </p>
              </div>

              <ul style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 28, flex: 1 }}>
                {plan.features.map(f => (
                  <li key={f} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontSize: 14, color: plan.highlight ? '#E0E7FF' : '#3F3F46' }}>
                    <svg style={{ flexShrink: 0, marginTop: 2 }} width="14" height="14" fill="none" stroke={plan.highlight ? '#818CF8' : '#1F1C72'} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href={plan.href}
                style={{
                  display: 'block', textAlign: 'center',
                  fontSize: 14, fontWeight: 600, borderRadius: 4,
                  padding: '11px 0',
                  color: plan.highlight ? '#1F1C72' : '#ffffff',
                  background: plan.highlight ? '#ffffff' : '#1F1C72',
                  transition: 'opacity 150ms',
                }}
                onMouseEnter={e => e.currentTarget.style.opacity = '0.88'}
                onMouseLeave={e => e.currentTarget.style.opacity = '1'}
              >
                {plan.cta}
              </a>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.4, delay: 0.3, ease: 'easeOut' }}
          style={{ textAlign: 'center', fontSize: 13, color: '#71717A', marginTop: 24 }}
        >
          All plans include a 14-day free trial. No credit card required.
        </motion.p>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .pricing-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
