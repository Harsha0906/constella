import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function StarRing({ position, color, duration = 10 }) {
    const ring1Ref = useRef()
    const ring2Ref = useRef()
    const ring3Ref = useRef()
    const startTime = useRef(null)

    useFrame((state) => {
        if (!startTime.current) startTime.current = state.clock.elapsedTime

        const elapsed = state.clock.elapsedTime - startTime.current
        const remaining = Math.max(0, duration - elapsed)

        // Fade out in last 2 seconds
        const fadeOpacity = Math.min(remaining / 2, 1)

        // Pulse
        const pulse = Math.sin(state.clock.elapsedTime * 2.5) * 0.5 + 0.5
        const slowPulse = Math.sin(state.clock.elapsedTime * 1.2) * 0.5 + 0.5

        if (ring1Ref.current) {
            ring1Ref.current.material.opacity = fadeOpacity * (0.7 + pulse * 0.3)
            ring1Ref.current.scale.setScalar(1 + pulse * 0.12)
        }

        if (ring2Ref.current) {
            ring2Ref.current.material.opacity = fadeOpacity * (0.4 + slowPulse * 0.3)
            ring2Ref.current.scale.setScalar(1 + slowPulse * 0.2)
        }

        if (ring3Ref.current) {
            ring3Ref.current.material.opacity = fadeOpacity * (0.15 + pulse * 0.1)
            ring3Ref.current.scale.setScalar(1 + pulse * 0.3)
        }
    })

    return (
        <group position={[position.x, position.y, position.z]}>

            {/* Inner tight ring */}
            <mesh ref={ring1Ref} rotation={[Math.PI / 2, 0, 0]}>
                <ringGeometry args={[2.2, 3.0, 64]} />
                <meshBasicMaterial
                    color={color}
                    transparent
                    opacity={0.7}
                    side={THREE.DoubleSide}
                    blending={THREE.AdditiveBlending}
                    depthWrite={false}
                />
            </mesh>

            {/* Mid ring */}
            <mesh ref={ring2Ref} rotation={[Math.PI / 2, 0, 0]}>
                <ringGeometry args={[3.5, 4.2, 64]} />
                <meshBasicMaterial
                    color={color}
                    transparent
                    opacity={0.4}
                    side={THREE.DoubleSide}
                    blending={THREE.AdditiveBlending}
                    depthWrite={false}
                />
            </mesh>

            {/* Outer glow ring */}
            <mesh ref={ring3Ref} rotation={[Math.PI / 2, 0, 0]}>
                <ringGeometry args={[5.0, 6.5, 64]} />
                <meshBasicMaterial
                    color={color}
                    transparent
                    opacity={0.15}
                    side={THREE.DoubleSide}
                    blending={THREE.AdditiveBlending}
                    depthWrite={false}
                />
            </mesh>

            {/* Center glow point */}
            <mesh>
                <sphereGeometry args={[0.8, 16, 16]} />
                <meshBasicMaterial
                    color="#ffffff"
                    transparent
                    opacity={0.9}
                    blending={THREE.AdditiveBlending}
                    depthWrite={false}
                />
            </mesh>

        </group>
    )
}