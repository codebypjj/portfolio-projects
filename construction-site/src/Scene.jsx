// Illustrative placeholder artwork. Replace <Scene/> with <img src="..."> when you have real photography.
const skies = [['#cfd8dc', '#eceff1'], ['#ffe9a8', '#fff6d6'], ['#d7ccc8', '#efebe9'], ['#b0bec5', '#e8eef1']]
const scenes = {
  house: (<>
    <rect y="240" width="400" height="60" fill="#5c5f62" />
    <rect x="60" y="136" width="170" height="104" fill="#2b2e32" />
    <rect x="200" y="86" width="120" height="154" fill="#f4f1ec" />
    <rect x="50" y="124" width="190" height="12" fill="#1f2124" />
    <rect x="80" y="160" width="70" height="46" fill="#F5B800" opacity=".85" />
    <rect x="224" y="110" width="72" height="50" fill="#8fa7b3" />
    <rect x="236" y="190" width="34" height="50" fill="#2b2e32" />
  </>),
  frame: (<>
    <rect y="248" width="400" height="52" fill="#8a7f72" />
    {[90, 150, 210, 270].map(x => <rect key={x} x={x} y="110" width="8" height="138" fill="#c79b5e" />)}
    <rect x="84" y="110" width="200" height="8" fill="#c79b5e" /><rect x="84" y="170" width="200" height="8" fill="#c79b5e" />
    <path d="M90 248 L210 110 M210 248 L270 110" stroke="#c79b5e" strokeWidth="5" />
    <rect x="330" y="40" width="8" height="208" fill="#F5B800" /><rect x="260" y="40" width="120" height="8" fill="#F5B800" /><path d="M276 48v50" stroke="#2b2e32" strokeWidth="3" />
  </>),
  interior: (<>
    <rect y="220" width="400" height="80" fill="#a58b6f" />
    <rect x="240" y="50" width="110" height="120" fill="#cfe3ee" stroke="#2b2e32" strokeWidth="6" />
    <rect x="50" y="170" width="160" height="56" rx="8" fill="#4a4d52" /><rect x="50" y="146" width="160" height="30" rx="8" fill="#5b5f65" />
    <rect x="260" y="190" width="8" height="40" fill="#2b2e32" /><circle cx="264" cy="184" r="16" fill="#F5B800" />
  </>),
  paint: (<>
    <rect x="0" y="0" width="200" height="300" fill="#F5B800" opacity=".9" />
    <rect x="200" y="0" width="200" height="300" fill="#d9d4cb" />
    <rect x="130" y="90" width="150" height="40" rx="6" fill="#2b2e32" /><rect x="270" y="100" width="40" height="8" fill="#8a857d" />
    <path d="M310 104 q30 0 30 40 v60" stroke="#8a857d" strokeWidth="6" fill="none" /><rect x="326" y="200" width="16" height="70" fill="#2b2e32" />
  </>),
  repair: (<>
    <rect y="250" width="400" height="50" fill="#6b6f73" />
    <path d="M30 100 H170 V200 H300" stroke="#8a857d" strokeWidth="18" fill="none" />
    <path d="M30 100 H170 V200 H300" stroke="#cfd4d8" strokeWidth="6" fill="none" />
    <circle cx="170" cy="100" r="16" fill="#2b2e32" />
    <polygon points="300,40 250,130 285,130 262,210 340,100 300,100" fill="#F5B800" />
  </>),
  maint: (<>
    <rect y="250" width="400" height="50" fill="#6b6f73" />
    <polygon points="40,150 200,60 360,150" fill="#2b2e32" /><rect x="60" y="150" width="280" height="100" fill="#f4f1ec" />
    <rect x="40" y="148" width="320" height="8" fill="#8a857d" />
    <rect x="290" y="100" width="8" height="150" fill="#F5B800" /><rect x="322" y="100" width="8" height="150" fill="#F5B800" />
    {[130, 160, 190, 220].map(y => <rect key={y} x="290" y={y} width="40" height="5" fill="#F5B800" />)}
  </>),
}
export default function Scene({ kind = 'house', tone = 0, className = '' }) {
  const [a, b] = skies[tone % skies.length]
  const id = `sky-${kind}-${tone}`
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className={className} role="img" aria-label="Illustrative placeholder image">
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient></defs>
      <rect width="400" height="300" fill={`url(#${id})`} />
      {scenes[kind]}
    </svg>
  )
}
