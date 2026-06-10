import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function Explosion({ position, color, onComplete }) {
  const ringRef = useRef()
  const ring2Ref = useRef()
  const progressRef = useRef(0)
  const done = useRef(false)

  useFrame((_, delta) => {
    if (done.current) return
    progressRef.current += delta * 1.2

    const p = Math.min(progressRef.current, 1)

    // Expand rings outward
    if (ringRef.current) {
      ringRef.current.scale.setScalar(1 + p * 6)
      ringRef.current.material.opacity = (1 - p) * 0.6
    }
    if (ring2Ref.current) {
      ring2Ref.current.scale.setScalar(1 + p * 4)
      ring2Ref.current.material.opacity = (1 - p) * 0.4
    }

    if (p >= 1 && !done.current) {
      done.current = true
      onComplete?.()
    }
  })

  return (
    <group position={[position.x, position.y, position.z]}>
      {/* Outer ring */}
      <mesh ref={ringRef}>
        <ringGeometry args={[0.8, 1.2, 32]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={0.6}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      {/* Inner ring */}
      <mesh ref={ring2Ref}>
        <ringGeometry args={[0.4, 0.7, 32]} />
        <meshBasicMaterial
          color="#ffffff"
          transparent
          opacity={0.4}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </group>
  )
}
