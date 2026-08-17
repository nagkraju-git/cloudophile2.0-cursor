'use client'

import { Canvas, useFrame } from '@react-three/fiber'
import { useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'

const SITE_BLUE = new THREE.Color('#1877f2')
const LIGHT_BLUE = new THREE.Color('#1877f2').lerp(new THREE.Color('#ffffff'), 0.34)

const vertexShader = `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uSize;
  attribute float aScale;
  varying float vPulse;

  void main() {
    vec3 p = position;
    p.y += sin(p.x * 0.7 + uTime * 0.32) * 0.16;
    p.x += cos(p.y * 0.45 + uTime * 0.2) * 0.14;
    p.z += sin(p.x * 0.35 + uTime * 0.18) * 0.1;
    vPulse = 0.74 + 0.26 * sin(uTime * 0.85 + p.x + p.y);
    vec4 viewPosition = viewMatrix * modelMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * viewPosition;
    gl_PointSize = aScale * uSize * uPixelRatio * (20.0 / -viewPosition.z);
  }
`

const fragmentShader = `
  uniform vec3 uColor;
  uniform float uShine;
  uniform float uOpacity;
  varying float vPulse;

  void main() {
    float d = distance(gl_PointCoord, vec2(0.5));
    float glow = smoothstep(0.5, 0.08, d);
    float core = smoothstep(0.22, 0.0, d);
    vec3 color = mix(uColor, vec3(1.0), core * (0.22 + uShine * 0.38));
    gl_FragColor = vec4(color, glow * vPulse * uOpacity * (0.88 + uShine * 0.22));
  }
`

function seededRandom(seed: number) {
  const value = Math.sin(seed * 999.91) * 43758.5453
  return value - Math.floor(value)
}

function NodeField() {
  const group = useRef<THREE.Group>(null)
  const material = useRef<THREE.ShaderMaterial>(null)
  const lineMaterial = useRef<THREE.LineBasicMaterial>(null)
  const reduceMotion = useRef(false)
  const color = useMemo(() => SITE_BLUE.clone(), [])

  useEffect(() => {
    reduceMotion.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  }, [])

  const { positions, scales, connections } = useMemo(() => {
    const count = 118
    const pointPositions = new Float32Array(count * 3)
    const pointScales = new Float32Array(count)
    const linePositions: number[] = []

    for (let index = 0; index < count; index += 1) {
      const x = (seededRandom(index + 1) - 0.5) * 13
      const y = (seededRandom(index + 101) - 0.5) * 7
      const z = (seededRandom(index + 201) - 0.5) * 3 - 1
      pointPositions.set([x, y, z], index * 3)
      const large = seededRandom(index + 401) > 0.72
      pointScales[index] = large
        ? 3.4 + seededRandom(index + 301) * 2.6
        : 0.85 + seededRandom(index + 301) * 1.55

      if (index > 0 && index % 3 !== 0) {
        const previous = (index - 1) * 3
        linePositions.push(
          pointPositions[previous], pointPositions[previous + 1], pointPositions[previous + 2],
          x, y, z,
        )
      }
      if (index > 5 && index % 4 === 0) {
        const skip = (index - 5) * 3
        linePositions.push(
          pointPositions[skip], pointPositions[skip + 1], pointPositions[skip + 2],
          x, y, z,
        )
      }
      if (index > 9 && index % 7 === 0) {
        const skip = (index - 9) * 3
        linePositions.push(
          pointPositions[skip], pointPositions[skip + 1], pointPositions[skip + 2],
          x, y, z,
        )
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
    const settle = 1 - Math.pow(1 - Math.min(elapsed / 11.5, 1), 1.65)
    color.copy(SITE_BLUE).lerp(LIGHT_BLUE, settle)
    material.current.uniforms.uTime.value = elapsed
    material.current.uniforms.uColor.value.copy(color)
    material.current.uniforms.uShine.value = THREE.MathUtils.lerp(1.35, 0.42, settle)
    material.current.uniforms.uOpacity.value = THREE.MathUtils.lerp(1, 0.68, settle)
    material.current.uniforms.uSize.value = THREE.MathUtils.lerp(1.18, 1, settle)
    if (lineMaterial.current) {
      lineMaterial.current.color.copy(color)
      lineMaterial.current.opacity = THREE.MathUtils.lerp(0.34, 0.14, settle)
    }
    if (reduceMotion.current) return
    group.current.rotation.y += delta * 0.012
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, state.pointer.y * 0.035, 0.025)
    group.current.rotation.z = THREE.MathUtils.lerp(group.current.rotation.z, -state.pointer.x * 0.025, 0.025)
  })

  return (
    <group ref={group} rotation={[0.08, 0, -0.08]}>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[connections, 3]} />
        </bufferGeometry>
        <lineBasicMaterial ref={lineMaterial} color="#1877f2" transparent opacity={0.34} depthWrite={false} />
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
          blending={THREE.AdditiveBlending}
          uniforms={{
            uTime: { value: 0 },
            uPixelRatio: { value: typeof window === 'undefined' ? 1 : Math.min(window.devicePixelRatio, 1.5) },
            uColor: { value: SITE_BLUE.clone() },
            uShine: { value: 1.35 },
            uOpacity: { value: 1 },
            uSize: { value: 1.18 },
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
          camera={{ position: [0, 0, 7], fov: 52 }}
          dpr={[1, 1.5]}
          gl={{ alpha: true, antialias: false, powerPreference: 'high-performance' }}
        >
          <NodeField />
        </Canvas>
      ) : null}
      <div className="hero-atmosphere-vignette" />
    </div>
  )
}
