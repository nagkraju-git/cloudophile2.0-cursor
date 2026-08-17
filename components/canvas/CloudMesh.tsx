import { backbone, continentPath, hubPoint, hubs, mapSize, regional, routePath } from '@/lib/cloud-infrastructure'

function Grid() {
  const meridians = [-120, -60, 0, 60, 120]
  const parallels = [-60, -30, 0, 30, 60]
  return (
    <g className="hero-infra-grid">
      {meridians.map((lng) => {
        const x = ((lng + 180) / 360) * mapSize.width
        return <line key={lng} x1={x} y1={18} x2={x} y2={mapSize.height - 18} />
      })}
      {parallels.map((lat) => {
        const y = ((90 - lat) / 180) * mapSize.height
        return <line key={lat} x1={24} y1={y} x2={mapSize.width - 24} y2={y} />
      })}
      <text x="28" y="86">60°N</text>
      <text x="28" y="258">0°</text>
      <text x="860" y="32">60°E</text>
    </g>
  )
}

export function CloudMesh() {
  const flows = [
    { id: 'iad-lhr', d: routePath('iad', 'lhr'), dur: '7.5s', delay: '0s' },
    { id: 'sfo-nrt', d: routePath('sfo', 'nrt'), dur: '9s', delay: '1.2s' },
    { id: 'fra-bom', d: routePath('fra', 'dxb'), dur: '6.5s', delay: '0.6s' },
    { id: 'bom-sin', d: routePath('bom', 'sin'), dur: '5.8s', delay: '2s' },
    { id: 'sin-syd', d: routePath('sin', 'syd'), dur: '6.2s', delay: '2.8s' },
    { id: 'iad-gru', d: routePath('iad', 'gru'), dur: '6.8s', delay: '1.6s' },
    { id: 'nrt-syd', d: routePath('nrt', 'syd'), dur: '7.2s', delay: '3.4s' },
  ]

  return (
    <div className="hero-infra pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="hero-infra-wash" />
      <svg className="hero-infra-svg" viewBox={`0 0 ${mapSize.width} ${mapSize.height}`} preserveAspectRatio="xMidYMid slice" role="presentation">
        <Grid />
        <path className="hero-infra-land" d={continentPath} />
        {backbone.map(([from, to]) => (
          <path key={`${from}-${to}`} className="hero-infra-backbone" d={routePath(from, to)} fill="none" />
        ))}
        {regional.map(([from, to]) => (
          <path key={`r-${from}-${to}`} className="hero-infra-regional" d={routePath(from, to)} fill="none" />
        ))}
        {flows.map((flow) => (
          <circle key={flow.id} className="hero-infra-packet" r="3.2">
            <animateMotion path={flow.d} dur={flow.dur} begin={flow.delay} repeatCount="indefinite" />
          </circle>
        ))}
        {hubs.map((hub) => {
          const point = hubPoint(hub.id)
          const radius = hub.rank === 'core' ? 6.2 : 3.6
          return (
            <g key={hub.id} transform={`translate(${point.x} ${point.y})`}>
              {hub.rank === 'core' ? <circle className="hero-infra-halo" r={radius + 7} /> : null}
              <circle className={hub.rank === 'core' ? 'hero-infra-core' : 'hero-infra-zone'} r={radius} />
              {hub.label ? (
                <text className="hero-infra-label" x={8} y={-8}>{hub.name}</text>
              ) : null}
            </g>
          )
        })}
        <g className="hero-infra-legend">
          <circle cx="742" cy="468" r="4.5" className="hero-infra-core" />
          <text x="752" y="471">Regions</text>
          <path d="M818 468 H858" className="hero-infra-backbone" />
          <text x="864" y="471">Backbone</text>
        </g>
      </svg>
      <div className="hero-infra-vignette" />
    </div>
  )
}
