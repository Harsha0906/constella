import { useMemo } from 'react'
import * as THREE from 'three'

export default function CometTrail({ start, end, color, progress }) {
  const points = useMemo(() => {
    const s = new THREE.Vector3(...start)
    const e = new THREE.Vector3(...end)

    // Trail goes from slightly behind current position back toward start
    return Array.from({ length: 12 }, (_, i) => {
      const t = Math.max(0, progress - i * 0.04)
      return s.clone().lerp(e, t)
    })
  }, [progress])

  return (
    <group>
      {points.map((pt, i) => (
        <mesh key={i} position={[pt.x, pt.y, pt.z]}>
          <sphereGeometry args={[0.3 * (1 - i / 12), 6, 6]} />
          <meshBasicMaterial
            color={i === 0 ? '#ffffff' : color}
            transparent
            opacity={(1 - i / 12) * 0.6}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      ))}
    </group>
  )
}
