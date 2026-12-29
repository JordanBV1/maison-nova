import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Float, Lightformer } from '@react-three/drei'
import * as THREE from 'three'

// Monograma "N" de Maison Nova, extruido en oro pulido.
function buildN() {
  const shape = new THREE.Shape()
  shape.moveTo(-0.75, -0.95)
  shape.lineTo(-0.41, -0.95)
  shape.lineTo(-0.41, 0.18)
  shape.lineTo(0.41, -0.95)
  shape.lineTo(0.75, -0.95)
  shape.lineTo(0.75, 0.95)
  shape.lineTo(0.41, 0.95)
  shape.lineTo(0.41, -0.18)
  shape.lineTo(-0.41, 0.95)
  shape.lineTo(-0.75, 0.95)
  shape.closePath()
  return shape
}

function Monogram() {
  const group = useRef<THREE.Group>(null)
  const geometry = useMemo(
    () =>
      new THREE.ExtrudeGeometry(buildN(), {
        depth: 0.4,
        bevelEnabled: true,
        bevelSegments: 6,
        bevelSize: 0.09,
        bevelThickness: 0.09,
        curveSegments: 8,
      }),
    [],
  )

  useFrame((state) => {
    const g = group.current
    if (!g) return
    const t = state.clock.elapsedTime
    g.rotation.y = Math.sin(t * 0.55) * 0.38 + state.pointer.x * 0.28
    g.rotation.x = -state.pointer.y * 0.18
  })

  return (
    <group ref={group}>
      <mesh geometry={geometry} position={[0, 0, -0.2]}>
        <meshPhysicalMaterial
          color="#d9b877"
          metalness={1}
          roughness={0.2}
          clearcoat={0.5}
          clearcoatRoughness={0.15}
        />
      </mesh>
      <mesh>
        <torusGeometry args={[1.62, 0.02, 16, 180]} />
        <meshStandardMaterial color="#c9a96a" metalness={1} roughness={0.25} />
      </mesh>
      <mesh>
        <torusGeometry args={[1.8, 0.007, 12, 180]} />
        <meshStandardMaterial color="#c9a96a" metalness={1} roughness={0.3} />
      </mesh>
    </group>
  )
}

export default function Monogram3D() {
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 0, 6.4], fov: 34 }}
      gl={{ antialias: true, alpha: true }}
      style={{ background: 'transparent' }}
      aria-hidden="true"
    >
      <ambientLight intensity={0.4} />
      <directionalLight position={[4, 5, 6]} intensity={1.6} color="#fff3df" />
      <pointLight position={[-4, -2, 3]} intensity={30} color="#e2bd7c" />

      {/* Entorno de estudio para los reflejos del oro (sin descargas externas) */}
      <Environment resolution={256} frames={1}>
        <Lightformer form="circle" intensity={4} position={[0, 5, -6]} scale={10} color="#ffffff" />
        <Lightformer form="rect" intensity={3} position={[-6, 2, 4]} scale={[6, 6, 1]} color="#f3d7a1" />
        <Lightformer form="rect" intensity={2} position={[6, 1, 3]} scale={[5, 8, 1]} color="#b07a45" />
        <Lightformer form="ring" intensity={3} position={[0, -3, 6]} scale={4} color="#fff2dd" />
      </Environment>

      <Float speed={1.3} rotationIntensity={0.15} floatIntensity={0.55}>
        <Monogram />
      </Float>
    </Canvas>
  )
}
