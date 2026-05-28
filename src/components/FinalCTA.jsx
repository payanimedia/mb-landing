import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const ease = [0.16, 1, 0.3, 1]

export default function FinalCTA() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-5%' })

  return (
    <section style={{ background: '#1F1C72', padding: '120px 0' }}>
      <div
        ref={ref}
        style={{ maxWidth: 1160, margin: '0 auto', padding: '0 24px' }}
      >
        <div style={{ maxWidth: 680 }}>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, ease }}
            style={{
              fontSize: 'clamp(36px, 5vw, 68px)',
              fontWeight: 800, letterSpacing: '-0.04em',
              lineHeight: 1.04, color: '#ffffff', marginBottom: 24,
            }}
          >
            Your marketing team
            <br />
            starts on Monday.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.45, delay: 0.08, ease }}
            style={{ fontSize: 17, color: '#A5B4FC', lineHeight: 1.65, marginBottom: 40, maxWidth: 460 }}
          >
            Join the teams replacing their agency with MarkBase. Your first campaign is on us.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, delay: 0.14, ease }}
            style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}
          >
            <a
              href="https://app.markbase.ai/signup"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 6,
                fontSize: 15, fontWeight: 600, color: '#1F1C72',
                background: '#ffffff', padding: '13px 28px', borderRadius: 4,
                transition: 'opacity 150ms, transform 150ms',
                whiteSpace: 'nowrap',
              }}
              onMouseEnter={e => { e.currentTarget.style.opacity = '0.9'; e.currentTarget.style.transform = 'translateY(-1px)' }}
              onMouseLeave={e => { e.currentTarget.style.opacity = '1'; e.currentTarget.style.transform = 'translateY(0)' }}
            >
              Get Started Free
              <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6"/></svg>
            </a>
            <a
              href="https://app.markbase.ai/login"
              style={{
                fontSize: 15, fontWeight: 500, color: '#A5B4FC',
                padding: '13px 20px', borderRadius: 4,
                border: '1px solid rgba(165,180,252,0.25)',
                transition: 'border-color 150ms, color 150ms',
                whiteSpace: 'nowrap',
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(165,180,252,0.5)'; e.currentTarget.style.color = '#ffffff' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(165,180,252,0.25)'; e.currentTarget.style.color = '#A5B4FC' }}
            >
              Sign In
            </a>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.4, delay: 0.22, ease: 'easeOut' }}
            style={{ fontSize: 13, color: 'rgba(165,180,252,0.6)', marginTop: 20 }}
          >
            No credit card required · 14-day free trial · Setup in under 5 minutes
          </motion.p>
        </div>
      </div>
    </section>
  )
}
