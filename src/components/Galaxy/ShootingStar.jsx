import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function ShootingStar({ targetPosition, color, onComplete }) {
  const meshRef = useRef()
  const progressRef = useRef(0)
  const exploded = useRef(false)

  // Start from galaxy center
  const start = new THREE.Vector3(0, 0, 0)
  const end = new THREE.Vector3(
    targetPosition.x,
    targetPosition.y,
    targetPosition.z
  )

  useFrame((_, delta) => {
    if (exploded.current) return

    progressRef.current += delta * 0.8 // speed of comet

    if (progressRef.current >= 1) {
      progressRef.current = 1
      exploded.current = true
      onComplete?.()
      return
    }

    // Move comet along path
    const current = start.clone().lerp(end, progressRef.current)
    if (meshRef.current) {
      meshRef.current.position.copy(current)
    }
  })

  if (exploded.current) return null

  return (
    <group>
      {/* Comet core */}
      <mesh ref={meshRef} position={[0, 0, 0]}>
        <sphereGeometry args={[0.5, 8, 8]} />
        <meshBasicMaterial
          color="#ffffff"
          transparent
          opacity={1}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      {/* Comet glow */}
      <mesh ref={meshRef} position={[0, 0, 0]}>
        <sphereGeometry args={[1.2, 8, 8]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={0.3}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </group>
  )
}
