import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const TRAIL_COUNT = 15

export default function ShootingStarSystem({ newThought, onComplete }) {
  const groupRef = useRef()
  const coreRef = useRef()
  const trailRefs = useRef([])
  const ringRef = useRef()
  const ring2Ref = useRef()

  const progressRef = useRef(0)
  const phaseRef = useRef('traveling') // traveling → exploding → done
  const explodeProgress = useRef(0)
  const completed = useRef(false)

  const start = new THREE.Vector3(0, 0, 0)
  const end = new THREE.Vector3(
    newThought.position.x,
    newThought.position.y,
    newThought.position.z
  )

  useFrame((_, delta) => {
    if (completed.current) return

    if (phaseRef.current === 'traveling') {
      progressRef.current += delta * 0.65

      if (progressRef.current >= 1) {
        progressRef.current = 1
        phaseRef.current = 'exploding'
      }

      const p = progressRef.current
      const current = start.clone().lerp(end, p)

      // Move core
      if (coreRef.current) {
        coreRef.current.position.copy(current)
        coreRef.current.visible = true
      }

      // Move trail particles behind the comet
      trailRefs.current.forEach((mesh, i) => {
        if (!mesh) return
        const trailP = Math.max(0, p - i * 0.035)
        const trailPos = start.clone().lerp(end, trailP)
        mesh.position.copy(trailPos)
        const scale = (1 - i / TRAIL_COUNT) * 0.8
        mesh.scale.setScalar(scale)
        mesh.material.opacity = (1 - i / TRAIL_COUNT) * 0.7
        mesh.visible = true
      })
    }

    if (phaseRef.current === 'exploding') {
      // Hide comet
      if (coreRef.current) coreRef.current.visible = false
      trailRefs.current.forEach(m => { if (m) m.visible = false })

      explodeProgress.current += delta * 1.5

      const ep = Math.min(explodeProgress.current, 1)

      if (ringRef.current) {
        ringRef.current.visible = true
        ringRef.current.scale.setScalar(1 + ep * 8)
        ringRef.current.material.opacity = (1 - ep) * 0.8
      }

      if (ring2Ref.current) {
        ring2Ref.current.visible = true
        ring2Ref.current.scale.setScalar(1 + ep * 5)
        ring2Ref.current.material.opacity = (1 - ep) * 0.5
      }

      if (ep >= 1 && !completed.current) {
        completed.current = true
        onComplete?.()
      }
    }
  })

  return (
    <group ref={groupRef}>
      {/* Comet core */}
      <mesh ref={coreRef} visible={false}>
        <sphereGeometry args={[0.6, 8, 8]} />
        <meshBasicMaterial
          color="#ffffff"
          transparent
          opacity={1}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      {/* Trail particles */}
      {Array.from({ length: TRAIL_COUNT }).map((_, i) => (
        <mesh
          key={i}
          ref={el => trailRefs.current[i] = el}
          visible={false}
        >
          <sphereGeometry args={[0.45, 6, 6]} />
          <meshBasicMaterial
            color={i < 3 ? '#ffffff' : newThought.color}
            transparent
            opacity={0}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      ))}

      {/* Explosion rings — at target position */}
      <mesh
        ref={ringRef}
        position={[end.x, end.y, end.z]}
        visible={false}
      >
        <ringGeometry args={[0.6, 1.0, 32]} />
        <meshBasicMaterial
          color={newThought.color}
          transparent
          opacity={0}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      <mesh
        ref={ring2Ref}
        position={[end.x, end.y, end.z]}
        visible={false}
      >
        <ringGeometry args={[0.3, 0.55, 32]} />
        <meshBasicMaterial
          color="#ffffff"
          transparent
          opacity={0}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </group>
  )
}