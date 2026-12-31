import { Project } from '../types'

export default function HomeProjectVisual({ project, index, preferReference = false }: { project: Project; index: number; preferReference?: boolean }) {
  const category = `${project.category} ${project.title}`.toLowerCase()
  const referenceArt = (!project.image || preferReference) && (
    (/blood.*glucose|glucose.*blood/.test(category) && '/images/project-blood-reference.png') ||
    (/bus tracking/.test(category) && '/images/project-tracking-reference.png') ||
    (/wearable patch antenna/.test(category) && '/images/project-antenna-reference.png')
  )
  if (referenceArt) return <div className="home-project-visual home-project-reference"><img src={referenceArt} alt="" loading="lazy" /></div>
  const antenna = /antenna|\brf\b|wireless/.test(category)
  const route = /tracking|telemetry|gps|transport/.test(category)
  const automation = /home automation/.test(category)

  return <div className="home-project-visual" aria-hidden="true">
    <svg viewBox="0 0 400 260" className="home-project-diagram" fill="none">
      <text x="12" y="104" className="home-project-index">{String(index + 1).padStart(2, '0')}</text>
      <g className="diagram-guides" strokeWidth="1">
        <path d="M14 116h92 M60 15v105 M116 139h21 M126 129v21 M350 35h20 M360 25v20" />
        <circle cx="60" cy="67" r="42" strokeDasharray="3 5" />
      </g>
      {antenna ? <g className="diagram-lines" strokeWidth="1.4">
        {[32, 48, 66, 85, 105].map(radius => <ellipse key={radius} cx="247" cy="143" rx={radius} ry={radius * .48} transform="rotate(-22 247 143)" />)}
        <path className="diagram-fill" d="M160 145l95-48 87 43-96 55z" />
        <path className="diagram-accent" d="M193 143l62-31 52 26-62 35z" />
        <path d="M245 173l-33 24-22 2 M190 199l-13 12 M311 120l27-26h36" />
      </g> : route ? <g className="diagram-lines" strokeWidth="1.5">
        <path d="M129 125l42-21 33 17 47-31 45 14 67-28 M133 170l48-30 30 12 47-29 52 13 59-35 M148 210l47-34 33 12 47-29 56 14 44-28 M173 105l22 71 37 43 M251 90l-7 55 31 14 15 54 M309 96l1 40 21 37" />
        <path className="diagram-route" d="M151 198l31-30 32 6 35-35 28-9 31-29 42-13" />
        {[[151,198],[214,174],[249,139],[308,101],[350,88]].map(([cx,cy]) => <circle key={cx} cx={cx} cy={cy} r="5" className="diagram-node" />)}
      </g> : <g className="diagram-lines" strokeWidth="1.4">
        <path d="M96 189l49 24 41-20 M267 161l40 20 66-33 M269 132l42-22 50 22 M159 151l-44-20-32 16" />
        <path className="diagram-fill" d="M142 150l86-44 83 40-87 48z" />
        <path className="diagram-accent" d="M176 150l51-26 49 23-52 29z" />
        {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M${151+i*11} ${153+i*5.5}l-12 6 M${234+i*10} ${111+i*4.8}l10-5 M${231+i*10} ${190-i*5.5}l10 5`} />)}
        <circle cx="96" cy="189" r="3" className="diagram-node" /><circle cx="373" cy="148" r="3" className="diagram-node" />
      </g>}
    </svg>
    {(project.image || automation) && <img src={project.image || '/images/esp8266-nodemcu.jpg'} alt="" loading="lazy" />}
  </div>
}
