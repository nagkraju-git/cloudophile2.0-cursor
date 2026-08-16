'use client'

import { Canvas, useFrame } from '@react-three/fiber'
import { useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'

const PRIMARY = '#1877f2'

const vertexShader = `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uSize;
  attribute float aScale;
  varying float vPulse;

  void main() {
    vec3 p = position;
    p.y += sin(p.x * 0.62 + uTime * 0.34) * 0.09;
    p.x += cos(p.z * 0.55 + uTime * 0.22) * 0.05;
    vPulse = 0.82 + 0.18 * sin(uTime * 0.9 + p.x + p.y);
    vec4 viewPosition = viewMatrix * modelMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * viewPosition;
    gl_PointSize = aScale * uSize * uPixelRatio * (26.0 / -viewPosition.z);
  }
`

const fragmentShader = `
  uniform vec3 uColor;
  uniform float uOpacity;
  varying float vPulse;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    float circle = 1.0 - smoothstep(0.34, 0.49, d);
    float core = 1.0 - smoothstep(0.0, 0.2, d);
    vec3 color = mix(uColor, vec3(1.0), core * 0.28);
    gl_FragColor = vec4(color, circle * vPulse * uOpacity);
  }
`

function seeded(seed: number) {
  const value = Math.sin(seed * 999.91) * 43758.5453
  return value - Math.floor(value)
}

function gaussian(seed: number) {
  return (seeded(seed) + seeded(seed + 17) + seeded(seed + 41) + seeded(seed + 73)) / 4 - 0.5
}

function NodeField() {
  const group = useRef<THREE.Group>(null)
  const material = useRef<THREE.ShaderMaterial>(null)
  const lineMaterial = useRef<THREE.LineBasicMaterial>(null)
  const reduceMotion = useRef(false)

  useEffect(() => {
    reduceMotion.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  }, [])

  const { positions, scales, connections } = useMemo(() => {
    const count = 128
    const points: Array<[number, number, number]> = []
    const pointScales = new Float32Array(count)
    const lobes = [
      { cx: 1.7, cy: 0.35, cz: -0.35, rx: 4.4, ry: 2.15, rz: 1.45 },
      { cx: 0.15, cy: 0.95, cz: 0.15, rx: 3.3, ry: 1.75, rz: 1.2 },
      { cx: 0.55, cy: -0.55, cz: -0.5, rx: 3.6, ry: 1.9, rz: 1.25 },
    ]

    for (let index = 0; index < count; index += 1) {
      const lobe = lobes[index % lobes.length]
      const scatter = seeded(index + 9) > 0.78
      const x = scatter ? (seeded(index + 1) - 0.45) * 12 : lobe.cx + gaussian(index + 1) * lobe.rx * 2.2
      const y = scatter ? (seeded(index + 101) - 0.5) * 6.4 : lobe.cy + gaussian(index + 101) * lobe.ry * 2.2
      const z = scatter ? (seeded(index + 201) - 0.5) * 2.8 - 0.6 : lobe.cz + gaussian(index + 201) * lobe.rz * 2.2
      points.push([x, y, z])
      const hub = index % 13 === 0
      pointScales[index] = hub ? 3.6 + seeded(index + 301) * 2.4 : 1.35 + seeded(index + 301) * 2.85
    }

    const pointPositions = new Float32Array(count * 3)
    points.forEach((point, index) => pointPositions.set(point, index * 3))

    const linePositions: number[] = []
    const maxLinks = 3
    const linkDistance = 2.35
    for (let index = 0; index < count; index += 1) {
      const linked: Array<{ other: number; dist: number }> = []
      for (let other = 0; other < count; other += 1) {
        if (other === index) continue
        const dx = points[index][0] - points[other][0]
        const dy = points[index][1] - points[other][1]
        const dz = points[index][2] - points[other][2]
        const dist = Math.hypot(dx, dy, dz)
        if (dist < linkDistance) linked.push({ other, dist })
      }
      linked.sort((a, b) => a.dist - b.dist)
      for (const link of linked.slice(0, maxLinks)) {
        if (link.other < index) continue
        linePositions.push(...points[index], ...points[link.other])
      }
    }

    return {
      positions: pointPositions,
      scales: pointScales,
      connections: new Float32Array(linePositions),
    }
  }, [])

  useFrame((state, delta) => {
    if (!group.current || !material.current) return
    const elapsed = state.clock.elapsedTime
    const settle = 1 - Math.pow(1 - Math.min(elapsed / 4.8, 1), 2.4)
    material.current.uniforms.uTime.value = elapsed
    material.current.uniforms.uOpacity.value = THREE.MathUtils.lerp(1, 0.36, settle)
    material.current.uniforms.uSize.value = THREE.MathUtils.lerp(1.38, 1, settle)
    if (lineMaterial.current) {
      lineMaterial.current.opacity = THREE.MathUtils.lerp(0.42, 0.16, settle)
    }
    if (reduceMotion.current) return
    group.current.rotation.y += delta * 0.014
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, state.pointer.y * 0.04, 0.03)
    group.current.rotation.z = THREE.MathUtils.lerp(group.current.rotation.z, -state.pointer.x * 0.028, 0.03)
  })

  return (
    <group ref={group} position={[1.15, 0.08, 0]} rotation={[0.08, -0.18, -0.06]}>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[connections, 3]} />
        </bufferGeometry>
        <lineBasicMaterial ref={lineMaterial} color={PRIMARY} transparent opacity={0.42} depthWrite={false} />
      </lineSegments>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-aScale" args={[scales, 1]} />
        </bufferGeometry>
        <shaderMaterial
          ref={material}
          vertexShader={vertexShader}
          fragmentShader={fragmentShader}
          transparent
          depthWrite={false}
          blending={THREE.NormalBlending}
          uniforms={{
            uTime: { value: 0 },
            uPixelRatio: { value: typeof window === 'undefined' ? 1 : Math.min(window.devicePixelRatio, 1.75) },
            uColor: { value: new THREE.Color(PRIMARY) },
            uOpacity: { value: 1 },
            uSize: { value: 1.38 },
          }}
        />
      </points>
    </group>
  )
}

export function CloudMesh() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <div className="hero-atmosphere pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="hero-atmosphere-wash" />
      {mounted ? (
        <Canvas
          className="absolute inset-0"
          camera={{ position: [0, 0, 7.2], fov: 52 }}
          dpr={[1, 1.75]}
          gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
        >
          <NodeField />
        </Canvas>
      ) : null}
      <div className="hero-atmosphere-vignette" />
    </div>
  )
}
