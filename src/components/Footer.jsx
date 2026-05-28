import Logo from './Logo'

export default function Footer() {
  return (
    <footer style={{ background: '#0A0A0F', borderTop: '1px solid rgba(255,255,255,0.06)', padding: '56px 0' }}>
      <div style={{ maxWidth: 1160, margin: '0 auto', padding: '0 24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 40 }}>

          <div>
            <Logo light />
            <p style={{ fontSize: 13, color: '#52525B', marginTop: 10 }}>Autonomous AI CMO</p>
          </div>

          <div style={{ display: 'flex', gap: 64, flexWrap: 'wrap' }}>
            <div>
              <p style={{ fontSize: 11, fontWeight: 600, color: '#3F3F46', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 16 }}>Product</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {[
                  { label: 'Sign In', href: 'https://app.markbase.ai/login' },
                  { label: 'Sign Up', href: 'https://app.markbase.ai/signup' },
                ].map(link => (
                  <a
                    key={link.label}
                    href={link.href}
                    style={{ fontSize: 14, color: '#52525B', transition: 'color 150ms' }}
                    onMouseEnter={e => e.currentTarget.style.color = '#A1A1AA'}
                    onMouseLeave={e => e.currentTarget.style.color = '#52525B'}
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <p style={{ fontSize: 11, fontWeight: 600, color: '#3F3F46', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 16 }}>Integrations</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {['Google Ads', 'Meta Ads', 'LinkedIn', 'Google Analytics'].map(name => (
                  <span key={name} style={{ fontSize: 14, color: '#52525B' }}>{name}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div style={{ marginTop: 48, paddingTop: 24, borderTop: '1px solid rgba(255,255,255,0.06)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <p style={{ fontSize: 13, color: '#3F3F46' }}>© MarkBase.ai 2026. All rights reserved.</p>
          <a
            href="https://app.markbase.ai/signup"
            style={{
              fontSize: 13, fontWeight: 500, color: '#ffffff',
              background: '#1F1C72', padding: '8px 16px', borderRadius: 4,
              transition: 'opacity 150ms',
            }}
            onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
            onMouseLeave={e => e.currentTarget.style.opacity = '1'}
          >
            Get Started Free
          </a>
        </div>
      </div>
    </footer>
  )
}
