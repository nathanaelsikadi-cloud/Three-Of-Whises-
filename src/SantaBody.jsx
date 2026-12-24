export default function SantaBody({ running }) {
  return <svg viewBox="0 0 120 190" width="115" height="182" className={running ? 'run' : ''} role="img" aria-label="Santa Claus">
    <g className="leg a"><rect x="38" y="135" width="18" height="38" fill="#a51d2d" /><path d="M36 168h22v16H28q0-12 8-16Z" fill="#241712" /></g>
    <g className="leg b"><rect x="64" y="135" width="18" height="38" fill="#a51d2d" /><path d="M62 168h22q8 4 8 16H62Z" fill="#241712" /></g>
    <path d="M32 80Q60 66 88 80L96 144H24Z" fill="#c62a37" />
    <path d="M24 138h72v10H24zM55 78h10v62H55z" fill="#fff" />
    <rect x="27" y="112" width="66" height="12" fill="#241712" /><rect x="51" y="110" width="18" height="16" fill="none" stroke="#e9b44c" strokeWidth="4" />
    <path d="M34 85 12 120M86 85l22 35" stroke="#c62a37" strokeWidth="17" strokeLinecap="round" />
    <circle cx="11" cy="124" r="10" fill="#1f5c3f" /><circle cx="109" cy="124" r="10" fill="#1f5c3f" />
    <circle cx="60" cy="52" r="23" fill="#f2c29b" />
    <path d="M37 55Q34 98 60 101Q86 98 83 55Q72 70 60 62Q48 70 37 55Z" fill="#fff" />
    <circle cx="51" cy="48" r="3" fill="#241712" /><circle cx="69" cy="48" r="3" fill="#241712" /><circle cx="60" cy="57" r="5" fill="#e0776b" />
    <path d="M36 37Q48 -2 96 22L82 37Z" fill="#c62a37" /><rect x="33" y="31" width="54" height="11" rx="5" fill="#fff" /><circle cx="97" cy="23" r="9" fill="#fff" />
  </svg>
}
