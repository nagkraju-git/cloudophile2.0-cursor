'use client'

import { Line } from '@react-three/drei'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import type { LineSegments2 } from 'three-stdlib'
import * as THREE from 'three'

const vertexShader = `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uSize;
  attribute float aScale;
  varying float vPulse;
  void main() {
    vec3 p = position;
    vPulse = 0.9 + 0.1 * sin(uTime * 0.9 + p.x * 0.35);
    vec4 viewPosition = viewMatrix * modelMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * viewPosition;
    gl_PointSize = aScale * uPixelRatio * (uSize / -viewPosition.z);
  }
`

const fragmentShader = `
  uniform vec3 uColor;
  varying float vPulse;
  void main() {
    vec2 offset = gl_PointCoord - vec2(0.5);
    float distanceToCenter = length(offset);
    float core = 1.0 - smoothstep(0.08, 0.28, distanceToCenter);
    float halo = 1.0 - smoothstep(0.18, 0.5, distanceToCenter);
    float strength = max(core, halo * 0.42);
    gl_FragColor = vec4(uColor, strength * vPulse);
  }
`

function seededRandom(seed: number) {
  const value = Math.sin(seed * 999.91) * 43758.5453
  return value - Math.floor(value)
}

function NodeField() {
  const group = useRef<THREE.Group>(null)
  const material = useRef<THREE.ShaderMaterial>(null)
  const lines = useRef<LineSegments2>(null)
  const pixelRatio = useThree((state) => Math.min(state.gl.getPixelRatio(), 2))

  const { positions, scales, linePoints } = useMemo(() => {
    const count = 88
    const pointPositions = new Float32Array(count * 3)
    const pointScales = new Float32Array(count)
    const points: [number, number, number][] = []
    const linePoints: [number, number, number][] = []

    for (let index = 0; index < count; index += 1) {
      const x = (seededRandom(index + 1) - 0.5) * 13
      const y = (seededRandom(index + 101) - 0.5) * 7
      const z = (seededRandom(index + 201) - 0.5) * 2.4 - 0.8
      pointPositions.set([x, y, z], index * 3)
      pointScales[index] = 2.1 + seededRandom(index + 301) * 2.2
      points.push([x, y, z])
    }

    for (let index = 0; index < count; index += 1) {
      for (let other = index + 1; other < count; other += 1) {
        const dx = points[index][0] - points[other][0]
        const dy = points[index][1] - points[other][1]
        const dz = points[index][2] - points[other][2]
        const distance = Math.hypot(dx, dy, dz)
        if (distance < 2.35) {
          linePoints.push(points[index], points[other])
        }
      }
    }

    return { positions: pointPositions, scales: pointScales, linePoints }
  }, [])

  useFrame((state, delta) => {
    if (!group.current || !material.current) return
    const elapsed = state.clock.elapsedTime
    const sizeSettle = 1 - Math.pow(1 - Math.min(elapsed / 3.8, 1), 2.2)
    material.current.uniforms.uTime.value = elapsed
    material.current.uniforms.uSize.value = THREE.MathUtils.lerp(38, 24, sizeSettle)
    const lineMaterial = lines.current?.material
    if (lineMaterial && !Array.isArray(lineMaterial)) {
      lineMaterial.opacity = THREE.MathUtils.lerp(0.18, 0.1, sizeSettle)
    }
    group.current.rotation.y += delta * 0.012
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, state.pointer.y * 0.03, 2.2, delta)
    group.current.rotation.z = THREE.MathUtils.damp(group.current.rotation.z, -state.pointer.x * 0.02, 2.2, delta)
  })

  return (
    <group ref={group} rotation={[0.06, 0, -0.05]}>
      <Line
        ref={lines}
        segments
        points={linePoints}
        color="#10213d"
        lineWidth={1.05}
        transparent
        opacity={0.18}
        depthWrite={false}
        toneMapped={false}
      />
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
          toneMapped={false}
          uniforms={{
            uTime: { value: 0 },
            uPixelRatio: { value: pixelRatio },
            uColor: { value: new THREE.Color('#1877f2') },
            uSize: { value: 38 },
          }}
        />
      </points>
    </group>
  )
}

export function CloudMesh() {
  return (
    <div className="cloud-mesh pointer-events-none absolute inset-0" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 7], fov: 52 }}
        dpr={[1, 2]}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance', stencil: false }}
      >
        <NodeField />
      </Canvas>
    </div>
  )
}
