// StarField.jsx - Background stars
import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function StarField() {
    const meshRef = useRef()
    const COUNT = 15000

    const { positions, colors, sizes } = useMemo(() => {
        const positions = new Float32Array(COUNT * 3)
        const colors = new Float32Array(COUNT * 3)
        const sizes = new Float32Array(COUNT)

        const colorPalette = [
            new THREE.Color('#ffffff'),  // pure white
            new THREE.Color('#b0c8ff'),  // bright blue-white
            new THREE.Color('#c084fc'),  // vivid purple
            new THREE.Color('#38beff'),  // electric cyan
            new THREE.Color('#e8d5ff'),  // soft lavender
            new THREE.Color('#ffdd99'),  // warm gold
            new THREE.Color('#ff9de2'),  // pink (rare)
        ]

        for (let i = 0; i < COUNT; i++) {
            // Spread stars in a giant sphere
            const theta = Math.random() * Math.PI * 2
            const phi = Math.acos(2 * Math.random() - 1)
            const radius = 200 + Math.random() * 800

            positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta)
            positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta)
            positions[i * 3 + 2] = radius * Math.cos(phi)

            // Random color from palette
            const col = colorPalette[Math.floor(Math.random() * colorPalette.length)]
            colors[i * 3] = col.r
            colors[i * 3 + 1] = col.g
            colors[i * 3 + 2] = col.b

            // Size variation — most tiny, few bright
            sizes[i] = Math.random() < 0.02
                ? Math.random() * 4 + 3     // rare big bright stars
                : Math.random() * 1.8 + 0.5 // general stars — bigger than before
        }

        return { positions, colors, sizes }
    }, [])

    // Subtle star drift — slowly rotate the star cloud
    useFrame((_, delta) => {
        if (!meshRef.current) return
        meshRef.current.rotation.y += delta * 0.006
        meshRef.current.rotation.x += delta * 0.002
    })

    return (
        <points ref={meshRef}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    count={COUNT}
                    array={positions}
                    itemSize={3}
                />
                <bufferAttribute
                    attach="attributes-color"
                    count={COUNT}
                    array={colors}
                    itemSize={3}
                />
            </bufferGeometry>
            <pointsMaterial
                size={1.2}
                vertexColors
                transparent
                opacity={0.95}
                sizeAttenuation
                depthWrite={false}
            />
        </points>
    )
}