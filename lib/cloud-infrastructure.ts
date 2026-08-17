const WIDTH = 1000
const HEIGHT = 500

export function project(lng: number, lat: number) {
  return {
    x: ((lng + 180) / 360) * WIDTH,
    y: ((90 - lat) / 180) * HEIGHT,
  }
}

function toPath(ring: Array<[number, number]>) {
  return `${ring.map((point, index) => {
    const { x, y } = project(point[0], point[1])
    return `${index === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`
  }).join(' ')} Z`
}

const land: Array<Array<[number, number]>> = [
  [[-168, 71], [-141, 70], [-126, 71], [-105, 68], [-88, 70], [-82, 62], [-77, 55], [-60, 47], [-56, 51], [-64, 60], [-78, 62], [-85, 73], [-120, 74], [-156, 71], [-166, 68]],
  [[-168, 63], [-161, 55], [-152, 58], [-141, 60], [-130, 55], [-124, 48], [-124, 40], [-117, 32], [-106, 31], [-97, 26], [-90, 29], [-84, 30], [-81, 25], [-80, 27], [-82, 31], [-89, 30], [-94, 30], [-97, 28], [-97, 18], [-91, 18], [-87, 21], [-84, 22], [-87, 16], [-91, 14], [-96, 16], [-105, 21], [-113, 27], [-115, 32], [-120, 34], [-124, 40], [-124, 49], [-130, 54], [-141, 59], [-153, 59], [-166, 60]],
  [[-117, 32], [-110, 24], [-105, 20], [-97, 16], [-91, 14], [-83, 9], [-78, 8], [-81, 12], [-87, 16], [-97, 16], [-106, 22], [-112, 29]],
  [[-81, 12], [-77, 8], [-73, 11], [-62, 10], [-60, 5], [-51, 4], [-44, -2], [-35, -7], [-35, -15], [-39, -22], [-48, -28], [-53, -34], [-58, -38], [-65, -42], [-68, -50], [-71, -55], [-76, -52], [-75, -47], [-71, -36], [-72, -22], [-76, -14], [-81, -5], [-80, 1], [-78, 9]],
  [[-10, 36], [-9, 42], [-8, 43], [-2, 43], [-1, 46], [-5, 48], [-5, 54], [1, 51], [5, 53], [8, 58], [12, 66], [16, 69], [25, 71], [31, 70], [28, 64], [40, 68], [44, 65], [40, 60], [30, 60], [29, 54], [24, 45], [29, 41], [19, 40], [12, 36], [3, 36], [-5, 36]],
  [[-17, 21], [-16, 28], [-13, 32], [-5, 36], [10, 37], [11, 33], [25, 32], [32, 31], [34, 28], [43, 12], [51, 12], [51, 3], [43, -11], [41, -16], [35, -20], [32, -27], [27, -33], [20, -35], [18, -33], [14, -22], [12, -17], [13, -6], [9, 4], [4, 5], [-5, 5], [-10, 6], [-17, 13]],
  [[28, 41], [36, 36], [36, 16], [44, 12], [48, 14], [44, 25], [40, 37], [42, 41], [36, 37]],
  [[44, 37], [40, 43], [40, 47], [48, 50], [60, 50], [68, 37], [61, 25], [57, 26], [52, 23], [48, 30], [44, 37]],
  [[60, 45], [55, 57], [67, 73], [90, 76], [130, 71], [160, 66], [178, 67], [170, 60], [160, 55], [145, 50], [140, 35], [136, 35], [129, 33], [122, 31], [120, 25], [110, 20], [105, 3], [109, -3], [115, 5], [109, 14], [100, 13], [95, 6], [98, 22], [94, 22], [88, 22], [80, 10], [73, 19], [68, 24], [61, 25], [67, 35], [75, 39], [70, 47], [80, 45], [87, 47], [94, 48], [87, 54], [73, 55], [67, 45]],
  [[129, 33], [131, 31], [141, 35], [142, 41], [140, 45], [145, 43], [142, 40], [140, 35]],
  [[113, -22], [126, -14], [136, -12], [142, -11], [146, -15], [150, -22], [153, -25], [153, -32], [148, -38], [141, -38], [131, -32], [116, -35], [114, -22]],
  [[165, -34], [175, -38], [179, -37], [178, -46], [172, -47], [166, -45], [165, -41]],
  [[43, -12], [50, -12], [50, -25], [44, -25]],
  [[-7, 54], [-10, 52], [-6, 50], [-5, 54], [-3, 59], [2, 60], [-5, 58]],
  [[115, 5], [104, 1], [103, -4], [114, -8], [119, 0]],
]

export const continentPath = land.map(toPath).join(' ')

export type Hub = {
  id: string
  name: string
  lat: number
  lng: number
  rank: 'core' | 'region'
  label?: boolean
}

export const hubs: Hub[] = [
  { id: 'iad', name: 'Virginia', lat: 38.9, lng: -77.4, rank: 'core' },
  { id: 'sfo', name: 'Oregon', lat: 45.5, lng: -122.7, rank: 'core' },
  { id: 'gru', name: 'São Paulo', lat: -23.55, lng: -46.63, rank: 'core', label: true },
  { id: 'dub', name: 'Dublin', lat: 53.35, lng: -6.26, rank: 'region' },
  { id: 'lhr', name: 'London', lat: 51.5, lng: -0.12, rank: 'core', label: true },
  { id: 'fra', name: 'Frankfurt', lat: 50.11, lng: 8.68, rank: 'core', label: true },
  { id: 'jnb', name: 'Johannesburg', lat: -26.2, lng: 28.05, rank: 'region', label: true },
  { id: 'dxb', name: 'Dubai', lat: 25.2, lng: 55.27, rank: 'region', label: true },
  { id: 'bom', name: 'Mumbai', lat: 19.08, lng: 72.88, rank: 'core', label: true },
  { id: 'sin', name: 'Singapore', lat: 1.35, lng: 103.82, rank: 'core', label: true },
  { id: 'nrt', name: 'Tokyo', lat: 35.68, lng: 139.69, rank: 'core', label: true },
  { id: 'syd', name: 'Sydney', lat: -33.87, lng: 151.21, rank: 'core', label: true },
]

export const backbone: Array<[string, string]> = [
  ['iad', 'sfo'],
  ['iad', 'lhr'],
  ['iad', 'fra'],
  ['iad', 'gru'],
  ['sfo', 'nrt'],
  ['sfo', 'syd'],
  ['lhr', 'dub'],
  ['lhr', 'fra'],
  ['lhr', 'jnb'],
  ['fra', 'dxb'],
  ['fra', 'nrt'],
  ['dxb', 'bom'],
  ['bom', 'sin'],
  ['sin', 'nrt'],
  ['sin', 'syd'],
  ['nrt', 'syd'],
]

export const regional: Array<[string, string]> = [
  ['gru', 'iad'],
  ['jnb', 'bom'],
  ['dxb', 'sin'],
  ['dub', 'fra'],
]

export function hubPoint(id: string) {
  const hub = hubs.find((item) => item.id === id)
  if (!hub) return { x: 0, y: 0 }
  return project(hub.lng, hub.lat)
}

function wrapLng(lng: number) {
  if (lng > 180) return lng - 360
  if (lng < -180) return lng + 360
  return lng
}

export function routePath(fromId: string, toId: string) {
  const from = hubs.find((item) => item.id === fromId)
  const to = hubs.find((item) => item.id === toId)
  if (!from || !to) return ''

  let lng1 = from.lng
  let lng2 = to.lng
  if (lng2 - lng1 > 180) lng2 -= 360
  if (lng1 - lng2 > 180) lng1 -= 360

  const midLng = wrapLng((lng1 + lng2) / 2)
  const midLat = (from.lat + to.lat) / 2 + Math.max(6, Math.abs(lng1 - lng2) * 0.08)
  const start = project(from.lng, from.lat)
  const end = project(to.lng, to.lat)
  const mid = project(midLng, Math.min(78, midLat))

  if (Math.abs(from.lng - to.lng) > 180) {
    const edgeLng = from.lng > 0 ? 180 : -180
    const otherLng = -edgeLng
    const t = Math.abs(edgeLng - from.lng) / Math.abs(lng2 - lng1)
    const edgeLat = from.lat + (to.lat - from.lat) * t
    const a = project(edgeLng, edgeLat + 8)
    const b = project(otherLng, edgeLat + 8)
    return `M${start.x.toFixed(1)} ${start.y.toFixed(1)} Q${a.x.toFixed(1)} ${a.y.toFixed(1)} ${a.x.toFixed(1)} ${a.y.toFixed(1)} M${b.x.toFixed(1)} ${b.y.toFixed(1)} Q${end.x.toFixed(1)} ${(end.y - 18).toFixed(1)} ${end.x.toFixed(1)} ${end.y.toFixed(1)}`
  }

  return `M${start.x.toFixed(1)} ${start.y.toFixed(1)} Q${mid.x.toFixed(1)} ${mid.y.toFixed(1)} ${end.x.toFixed(1)} ${end.y.toFixed(1)}`
}

export const mapSize = { width: WIDTH, height: HEIGHT }
