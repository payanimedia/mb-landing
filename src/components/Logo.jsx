export default function Logo({ light = false }) {
  return (
    <a href="/" className="flex items-center gap-2.5 cursor-pointer select-none shrink-0">
      <img
        src={light ? '/logo-footer.png' : '/logo-header.png'}
        alt="MarkBase"
        style={{ height: light ? 44 : 42, width: 'auto' }}
        onError={e => { e.currentTarget.style.display = 'none'; e.currentTarget.nextSibling.style.display = 'flex'; }}
      />
      {/* Text fallback — hidden when image loads */}
      <span
        style={{
          display: 'none',
          alignItems: 'center',
          gap: 8,
          fontWeight: 700,
          fontSize: 18,
          letterSpacing: '-0.02em',
          color: light ? '#ffffff' : '#0A0A0F',
        }}
      >
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <rect width="10" height="10" rx="2" fill={light ? '#fff' : '#1F1C72'} />
          <rect x="12" width="10" height="10" rx="2" fill="#E8500A" />
          <rect y="12" width="10" height="10" rx="2" fill="#E8500A" opacity="0.7" />
          <rect x="12" y="12" width="10" height="10" rx="2" fill={light ? '#fff' : '#1F1C72'} opacity="0.5" />
        </svg>
        MarkBase
      </span>
    </a>
  )
}
