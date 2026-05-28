import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// Shared typewriter — reusable across sections
export function Typewriter({ text, speed = 28, onDone }) {
  const [out, setOut] = useState('')
  const [done, setDone] = useState(false)

  useEffect(() => {
    setOut(''); setDone(false)
    let i = 0
    const iv = setInterval(() => {
      i++; setOut(text.slice(0, i))
      if (i >= text.length) { clearInterval(iv); setDone(true); onDone && setTimeout(onDone, 400) }
    }, speed)
    return () => clearInterval(iv)
  }, [text])

  return (
    <span>
      {out}
      {!done && (
        <span style={{
          display: 'inline-block', width: 2, height: 12,
          background: '#1F1C72', marginLeft: 1, verticalAlign: 'middle',
          animation: 'blink 0.9s step-end infinite',
        }} />
      )}
    </span>
  )
}

const CAMPAIGN_STEPS = [
  'Researching your audience',
  'Building campaign strategy',
  'Writing ad copy',
  'Setting up targeting',
  'Uploading to Google Ads',
  'Uploading to Meta',
  'Campaign is live',
]

function CampaignProgress({ visible }) {
  const [step, setStep] = useState(0)
  useEffect(() => {
    if (!visible) { setStep(0); return }
    const t = setInterval(() => {
      setStep(s => {
        if (s >= CAMPAIGN_STEPS.length - 1) { clearInterval(t); return s }
        return s + 1
      })
    }, 600)
    return () => clearInterval(t)
  }, [visible])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          style={{
            marginTop: 10,
            padding: '14px 16px',
            background: '#ffffff',
            border: '1px solid #DDD9CF',
            borderRadius: 6,
            overflow: 'hidden',
          }}
        >
          <p style={{ fontSize: 10, fontWeight: 700, color: '#9B9890', letterSpacing: '0.07em', textTransform: 'uppercase', marginBottom: 10 }}>
            Running Shoe Campaign
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
            {CAMPAIGN_STEPS.map((label, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: i <= step ? 1 : 0.35, x: 0 }}
                transition={{ duration: 0.2, delay: i * 0.04 }}
                style={{ display: 'flex', alignItems: 'center', gap: 8 }}
              >
                <div style={{
                  width: 16, height: 16, borderRadius: '50%', flexShrink: 0,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: i < step ? '#16A34A' : i === step ? '#1F1C72' : '#E5E3DD',
                  transition: 'background 0.3s',
                }}>
                  {i < step && (
                    <svg width="8" height="8" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                      <path d="M5 13l4 4L19 7"/>
                    </svg>
                  )}
                  {i === step && (
                    <div style={{ width: 5, height: 5, borderRadius: '50%', background: 'white' }} />
                  )}
                </div>
                <span style={{
                  fontSize: 12.5,
                  color: i < step ? '#1A1816' : i === step ? '#1F1C72' : '#9B9890',
                  fontWeight: i === step ? 600 : i < step ? 500 : 400,
                  transition: 'color 0.3s',
                }}>
                  {label}
                  {i === CAMPAIGN_STEPS.length - 1 && i <= step && (
                    <span style={{ marginLeft: 6, fontSize: 10, background: '#DCFCE7', color: '#16A34A', padding: '2px 7px', borderRadius: 99, fontWeight: 600 }}>
                      Live
                    </span>
                  )}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

const NAV_ITEMS = [
  { label: 'Overview', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
  { label: 'Campaigns', icon: 'M13 10V3L4 14h7v7l9-11h-7z', active: true },
  { label: 'Analytics', icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z' },
  { label: 'Channels', icon: 'M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1' },
]

// SHARED LIGHT THEME colors
export const LIGHT = {
  bg: '#F8F6F1',
  sidebar: '#F0EDE6',
  border: '#DDD9CF',
  header: '#F8F6F1',
  text: '#1A1816',
  textSub: '#6B6560',
  textMuted: '#9B9890',
  userBg: '#1F1C72',
  userText: '#E8E6FF',
  aiBg: '#ffffff',
  dataCard: '#ffffff',
}

export default function ChatDemo({ height = 480 }) {
  const [stage, setStage] = useState(0)
  const msgRef = useRef(null)

  // Auto-scroll to bottom when new content appears
  useEffect(() => {
    if (msgRef.current) {
      msgRef.current.scrollTop = msgRef.current.scrollHeight
    }
  }, [stage])

  useEffect(() => {
    if (stage === 1) {
      const t = setTimeout(() => setStage(2), 3000)
      return () => clearTimeout(t)
    }
    if (stage === 3) {
      const t = setTimeout(() => setStage(0), 8000)
      return () => clearTimeout(t)
    }
  }, [stage])

  return (
    <>
      <style>{`@keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }`}</style>
      <div style={{
        width: '100%',
        height,
        borderRadius: 10,
        overflow: 'hidden',
        border: `1px solid ${LIGHT.border}`,
        boxShadow: '0 20px 60px rgba(0,0,0,0.10), 0 4px 16px rgba(0,0,0,0.06)',
        display: 'flex',
        flexDirection: 'column',
        background: LIGHT.bg,
      }}>
        {/* Window bar */}
        <div style={{
          height: 36, background: LIGHT.sidebar, display: 'flex', alignItems: 'center',
          padding: '0 14px', gap: 6, borderBottom: `1px solid ${LIGHT.border}`, flexShrink: 0,
        }}>
          <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#FF5F57' }} />
          <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#FFBD2E' }} />
          <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#28C840' }} />
          <div style={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
            <div style={{
              fontSize: 11, color: LIGHT.textMuted, background: 'rgba(0,0,0,0.04)',
              padding: '3px 12px', borderRadius: 4, border: `1px solid ${LIGHT.border}`,
            }}>
              app.markbase.ai
            </div>
          </div>
          <div style={{ width: 52 }} />
        </div>

        {/* App body */}
        <div style={{ display: 'flex', flex: 1, minHeight: 0 }}>
          {/* Sidebar */}
          <div style={{
            width: 152, background: LIGHT.sidebar, borderRight: `1px solid ${LIGHT.border}`,
            padding: '14px 0', display: 'flex', flexDirection: 'column', gap: 2, flexShrink: 0,
          }}>
            <div style={{ padding: '0 10px 12px', marginBottom: 4, borderBottom: `1px solid ${LIGHT.border}` }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <div style={{ width: 18, height: 18, borderRadius: 4, background: '#1F1C72', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <svg width="9" height="9" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                    <path d="M13 10V3L4 14h7v7l9-11h-7z"/>
                  </svg>
                </div>
                <span style={{ fontSize: 12, fontWeight: 600, color: LIGHT.text }}>MarkBase</span>
              </div>
            </div>
            {NAV_ITEMS.map(item => (
              <div key={item.label} style={{
                display: 'flex', alignItems: 'center', gap: 7,
                padding: '6px 10px', margin: '0 6px', borderRadius: 5,
                background: item.active ? 'rgba(31,28,114,0.08)' : 'transparent',
                cursor: 'pointer',
              }}>
                <svg width="12" height="12" fill="none" stroke={item.active ? '#1F1C72' : LIGHT.textMuted} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <path d={item.icon} />
                </svg>
                <span style={{ fontSize: 12, color: item.active ? '#1F1C72' : LIGHT.textSub, fontWeight: item.active ? 600 : 400 }}>{item.label}</span>
              </div>
            ))}
            <div style={{ marginTop: 'auto', padding: '10px 10px 0', borderTop: `1px solid ${LIGHT.border}` }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                <div style={{ width: 5, height: 5, borderRadius: '50%', background: '#16A34A' }} />
                <span style={{ fontSize: 10, color: LIGHT.textMuted }}>3 channels live</span>
              </div>
            </div>
          </div>

          {/* Main chat */}
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
            {/* Chat header */}
            <div style={{
              padding: '10px 14px', borderBottom: `1px solid ${LIGHT.border}`,
              flexShrink: 0, background: LIGHT.header,
            }}>
              <p style={{ fontSize: 13, fontWeight: 600, color: LIGHT.text, margin: 0 }}>AI Assistant</p>
              <p style={{ fontSize: 11, color: '#16A34A', margin: 0 }}>Connected · Google Ads · Meta · Analytics</p>
            </div>

            {/* Messages — fixed height, scrollable */}
            <div
              ref={msgRef}
              style={{
                flex: 1, overflowY: 'auto', padding: '14px',
                display: 'flex', flexDirection: 'column', gap: 12,
                scrollBehavior: 'smooth',
              }}
            >
              {/* User message */}
              {stage >= 0 && (
                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <div style={{
                    maxWidth: '78%', background: LIGHT.userBg, color: LIGHT.userText,
                    fontSize: 13, padding: '9px 13px',
                    borderRadius: '8px 8px 2px 8px', lineHeight: 1.5,
                  }}>
                    {stage === 0
                      ? <Typewriter text="Launch a campaign for our new running shoe" onDone={() => setStage(1)} />
                      : 'Launch a campaign for our new running shoe'
                    }
                  </div>
                </div>
              )}

              {/* AI response */}
              {stage >= 1 && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2, ease: 'easeOut' }}
                  style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}
                >
                  <div style={{
                    width: 22, height: 22, borderRadius: 5, background: '#1F1C72',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 1,
                  }}>
                    <svg width="10" height="10" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                      <path d="M13 10V3L4 14h7v7l9-11h-7z"/>
                    </svg>
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontSize: 13, color: LIGHT.textSub, margin: '0 0 2px' }}>
                      On it. Launching across Google Ads, Meta and LinkedIn:
                    </p>
                    <CampaignProgress visible={stage >= 2} />
                  </div>
                </motion.div>
              )}
            </div>

            {/* Input bar */}
            <div style={{
              padding: '10px 12px', borderTop: `1px solid ${LIGHT.border}`,
              display: 'flex', gap: 8, alignItems: 'center', flexShrink: 0,
              background: LIGHT.bg,
            }}>
              <div style={{
                flex: 1, background: '#ffffff', border: `1px solid ${LIGHT.border}`,
                borderRadius: 6, padding: '8px 12px', fontSize: 12.5, color: LIGHT.textMuted,
              }}>
                Ask anything or describe a campaign...
              </div>
              <button style={{
                width: 32, height: 32, borderRadius: 4, background: '#1F1C72',
                border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
              }}>
                <svg width="12" height="12" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <path d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
