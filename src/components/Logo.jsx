export default function Logo({ size = 32, white = false }) {
  return (
    <div className="flex items-center gap-2.5">
      {/* Icon mark */}
      <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="40" height="40" rx="10" fill={white ? 'white' : '#4F46E5'} />
        {/* P letter stylized as a document with checkmark */}
        <rect x="10" y="10" width="14" height="18" rx="3" fill={white ? '#4F46E5' : 'white'} opacity="0.9"/>
        <rect x="13" y="14" width="8" height="1.5" rx="0.75" fill={white ? 'white' : '#4F46E5'} opacity="0.5"/>
        <rect x="13" y="17" width="6" height="1.5" rx="0.75" fill={white ? 'white' : '#4F46E5'} opacity="0.5"/>
        {/* Check badge */}
        <circle cx="27" cy="26" r="7" fill={white ? 'white' : '#10b981'} />
        <path d="M23.5 26l2.5 2.5 4-4" stroke={white ? '#10b981' : 'white'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
      {/* Wordmark */}
      <span
        className={`font-bold text-xl tracking-tight ${white ? 'text-white' : 'text-surface-900'}`}
        style={{ fontFamily: 'Inter, sans-serif', letterSpacing: '-0.02em' }}
      >
        propi<span className={white ? 'text-green-300' : 'text-brand-600'}>fy</span>
      </span>
    </div>
  )
}
