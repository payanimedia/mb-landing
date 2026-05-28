import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const PLATFORMS = ['Google Ads', 'Meta Ads', 'LinkedIn Ads', 'Google Analytics', 'HubSpot', 'TikTok Ads', 'Google Ads', 'Meta Ads', 'LinkedIn Ads', 'Google Analytics', 'HubSpot', 'TikTok Ads']

export default function Logos() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-5%' })

  return (
    <section style={{ borderTop: '1px solid #E4E4E7', borderBottom: '1px solid #E4E4E7', background: '#FAFAFA', padding: '20px 0', overflow: 'hidden' }}>
      <div ref={ref} style={{ display: 'flex', alignItems: 'center', gap: 0 }}>
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          style={{ display: 'flex', gap: 0, whiteSpace: 'nowrap' }}
          className="animate-marquee"
        >
          {PLATFORMS.map((name, i) => (
            <span
              key={i}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 16,
                fontSize: 13, fontWeight: 500, color: '#A1A1AA',
                padding: '0 32px',
              }}
            >
              {name}
              {i < PLATFORMS.length - 1 && <span style={{ width: 4, height: 4, borderRadius: '50%', background: '#E4E4E7', display: 'inline-block' }} />}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
