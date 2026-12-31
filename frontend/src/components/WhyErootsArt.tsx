export function WhyConnections() {
  return <svg className="why-connections" viewBox="0 0 260 320" fill="none" aria-hidden="true">
    <defs><filter id="why-glow"><feGaussianBlur stdDeviation="3" /></filter></defs>
    <g stroke="#62b9ed" strokeWidth="1.2">
      <path d="M114 146h12l9-9h8 M121 153h17l8-8h7 M121 167h17l8 8h7 M114 174h12l9 9h8" />
      {[[145,137],[155,145],[155,175],[145,183]].map(([cx,cy]) => <circle key={cy} cx={cx} cy={cy} r="2.5" />)}
      <path d={Array.from({ length: 64 }, (_, i) => {
        const angle = (i / 64) * Math.PI * 2 - Math.PI / 2
        const radius = [0, 3].includes(i % 4) ? 27 : 33
        return `${i === 0 ? 'M' : 'L'}${(96 + Math.cos(angle) * radius).toFixed(1)} ${(160 + Math.sin(angle) * radius).toFixed(1)}`
      }).join(' ') + ' Z'} fill="#173449" />
      <circle cx="96" cy="160" r="22" />
      <rect x="83" y="147" width="26" height="26" rx="4" fill="#21485f" />
      <rect x="88" y="152" width="16" height="16" rx="2" />
      <path d="M89 143v4m7-4v4m7-4v4 M89 173v4m7-4v4m7-4v4 M79 153h4m-4 7h4m-4 7h4 M109 153h4m-4 7h4m-4 7h4" />
      <path d="M0 160c45 0 45 0 68 0 M124 160h42q30 0 30-32V55q0-38 40-38h18 M124 160h45q25 0 45-15h40 M124 160h42q30 0 30 32v73q0 38 40 38h18" />
      <path d="M128 165h39q37 0 37-36V59q0-33 33-33 M128 155h39q37 0 37 36v70q0 33 33 33" opacity=".45" />
    </g>
    <g fill="#7dd3fc" filter="url(#why-glow)">{[[254,17],[254,145],[254,303]].map(([cx,cy]) => <circle key={cy} cx={cx} cy={cy} r="5" />)}</g>
    <text x="96" y="205" textAnchor="middle" fill="#91c7e7" fontSize="8" letterSpacing="1">SERVICES HUB</text>
    <g stroke="#7cc9f4" fill="#183951">{[17,145,303].map(cy => <g key={cy}><circle cx="254" cy={cy} r="6" /><circle cx="254" cy={cy} r="2" fill="#a5e1ff" /></g>)}</g>
  </svg>
}

export function WhyIllustration({ index }: { index: number }) {
  return <svg className="why-illustration" viewBox="0 0 210 112" fill="none" aria-hidden="true" stroke="#69a5c9" strokeWidth="1.25" strokeLinejoin="round">
    {index === 0 ? <>
      <path d="M26 56l43-25 43 25-43 25z" fill="#26475c" /><path d="M39 56l30-17 30 17-30 17z" fill="#39627b" />
      {Array.from({length: 5}, (_, i) => <path key={i} d={`M${30+i*8} ${52-i*4.6}l-12-7-12 0 M${34+i*8} ${66+i*4.5}l-10 6-13 0 M${78+i*8} ${79-i*4.5}l10 6 13 0`} />)}
      <rect x="123" y="14" width="80" height="82" rx="4" fill="#142c3e" /><path d="M123 26h80 M135 37h28 M140 45h45 M140 53h25 M147 61h43 M135 69h38 M140 77h28" />
      <circle cx="131" cy="20" r="2" fill="#78b9da" /><circle cx="138" cy="20" r="2" />
    </> : index === 1 ? <>
      <rect x="5" y="29" width="43" height="57" rx="3" fill="#183348" /><path d="M13 38h27v39H13z M18 45l17 25 M35 45L18 70 M49 57h17 M108 57h20 M166 57h28" />
      <path d="M67 55l24-14 22 12-25 15z M67 55v13l21 13 25-15V53 M128 48h36v18h-36z M132 57h5l4-6 5 12 5-10 5 4h4 M180 47l14-8 14 8-14 8z M180 47v17l14 8 14-8V47" fill="#26475c" />
    </> : <>
      <rect x="5" y="18" width="65" height="34" rx="4" fill="#183348" /><rect x="5" y="66" width="65" height="30" rx="4" fill="#183348" />
      <path d="M13 29h42 M13 36h32 M13 79h40 M13 86h25 M70 35l30 19 M70 81l30-21 M117 56l22-24 M117 56l22 28" />
      <circle cx="108" cy="57" r="12" fill="#26475c" /><path d="M102 57l5 5 8-11" />
      <rect x="140" y="10" width="65" height="37" rx="4" fill="#183348" /><rect x="140" y="65" width="65" height="37" rx="4" fill="#183348" />
      <path d="M146 37l13-12 10 7 13-14 16 5 M146 92l11-9 10 4 12-14 19 6" />
    </>}
  </svg>
}
