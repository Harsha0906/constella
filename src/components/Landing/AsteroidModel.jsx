import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import * as THREE from 'three'

const CONFIGS = {
  '/models/asteroid-01.glb': {
    scale: 1.2,
    colorBoost: 1.08,
    metalness: 0.04,
    roughness: 0.95,
    lightMultiplier: 1.15,
  },
  '/models/asteroid-02.glb': {
    scale: 0.08,
    colorBoost: 1,
    metalness: 0.06,
    roughness: 0.9,
    lightMultiplier: 1,
  },
  '/models/asteroid-03.glb': {
    scale: 1.2,
    colorBoost: 0.72,
    metalness: 0.02,
    roughness: 0.98,
    lightMultiplier: 0.58,
  },
}

function tuneMaterials(root, config) {
  root.traverse((child) => {
    if (!child.isMesh) return

    const materials = Array.isArray(child.material)
      ? child.material
      : [child.material]

    materials.forEach((material) => {
      if (!material) return

      if ('metalness' in material) material.metalness = config.metalness
      if ('roughness' in material) material.roughness = config.roughness
      if ('envMapIntensity' in material) material.envMapIntensity = 0.85

      if ('color' in material && material.color) {
        material.color.multiplyScalar(config.colorBoost)
      }

      material.needsUpdate = true
    })
  })

  return root
}

export default function AsteroidModel({ path, mouseRef, zooming }) {
  const groupRef = useRef()
  const { scene } = useGLTF(path)
  const config = CONFIGS[path] || CONFIGS['/models/asteroid-01.glb']

  const clonedScene = useMemo(() => {
    const clone = scene.clone(true)
    return tuneMaterials(clone, config)
  }, [scene, config])

  useFrame((state, delta) => {
    if (!groupRef.current) return
    const t = state.clock.elapsedTime

    if (zooming) {
      const current = groupRef.current.scale.x
      const target = config.scale * 6
      groupRef.current.scale.setScalar(current + (target - current) * delta * 2)
      groupRef.current.rotation.y += 0.002
      return
    }

    groupRef.current.rotation.y += 0.0025
    groupRef.current.rotation.x += 0.0006
    groupRef.current.position.y = Math.sin(t * 0.35) * 0.12

    const s = config.scale
    groupRef.current.scale.lerp(new THREE.Vector3(s, s, s), delta * 4)

    if (mouseRef?.current) {
      groupRef.current.rotation.x +=
        (mouseRef.current.y * 0.12 - groupRef.current.rotation.x) * 0.035
      groupRef.current.rotation.y +=
        (mouseRef.current.x * 0.12 - groupRef.current.rotation.y) * 0.035
    }
  })

  const m = config.lightMultiplier

  return (
    <group ref={groupRef} scale={[config.scale, config.scale, config.scale]}>
      <primitive object={clonedScene} />

      <pointLight position={[0, 0, 10]} color="#ffffff" intensity={6.5 * m} distance={26} />
      <pointLight position={[0, 5, 5]} color="#ffffff" intensity={3.8 * m} distance={22} />
      <pointLight position={[-8, 3, -2]} color="#7c3aed" intensity={2.8 * m} distance={18} />
      <pointLight position={[8, -3, -2]} color="#5b21b6" intensity={2.1 * m} distance={16} />
    </group>
  )
}

useGLTF.preload('/models/asteroid-01.glb')
useGLTF.preload('/models/asteroid-02.glb')
useGLTF.preload('/models/asteroid-03.glb')
