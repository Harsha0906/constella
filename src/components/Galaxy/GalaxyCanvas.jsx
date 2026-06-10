import { useRef, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import * as THREE from 'three'
import StarField from './StarField'
import DeepStarField from './DeepStarField'
import NebulaClouds from './NebulaClouds'
import ConstellationSystem from './ConstellationSystem'
import ShootingStarSystem from './ShootingStarSystem'
import StarRing from './StarRing'

THREE.ColorManagement.enabled = true

function Controls({ userStar, onFlightComplete }) {
  const controlsRef = useRef()
  const settled = useRef(false)
  const flownTo = useRef(false)
  const targetRef = useRef(new THREE.Vector3(0, 0, 0))

  useEffect(() => {
    if (userStar && !flownTo.current) {
      flownTo.current = true

      targetRef.current = new THREE.Vector3(
        userStar.position.x,
        userStar.position.y,
        userStar.position.z
      )

      setTimeout(() => {
        flownTo.current = false
        onFlightComplete?.()
      }, 10000)
    }

    if (!userStar) {
      flownTo.current = false
      targetRef.current = new THREE.Vector3(0, 0, 0)
    }
  }, [userStar, onFlightComplete])

  useFrame((state, delta) => {
    if (state.camera.position.z > 82) {
      state.camera.position.z -= delta * 12
      controlsRef.current?.update()
      return
    }

    if (!settled.current) {
      settled.current = true
      if (controlsRef.current) {
        controlsRef.current.autoRotate = false
      }
    }

    if (controlsRef.current) {
      controlsRef.current.target.lerp(targetRef.current, 0.02)
    }

    controlsRef.current?.update()
  })

  return (
    <OrbitControls
      ref={controlsRef}
      enableZoom={true}
      enablePan={false}
      enableRotate={true}
      rotateSpeed={0.4}
      zoomSpeed={0.6}
      minDistance={20}
      maxDistance={300}
      enableDamping={true}
      dampingFactor={0.04}
      autoRotate={true}
      autoRotateSpeed={0.12}
    />
  )
}

export default function GalaxyCanvas({
  onStarClick,
  thoughts,
  shootingThought,
  onShootingComplete,
  userStar,
  onFlightComplete,
}) {
  return (
    <Canvas
      camera={{ position: [0, 0, 120], fov: 75, near: 0.1, far: 10000 }}
      style={{ background: 'transparent' }}
      gl={{ antialias: true }}
    >
      <color attach="background" args={['#00000f']} />

      <ambientLight intensity={0.38} />
      <pointLight position={[0, 50, 50]} intensity={1.2} distance={520} color="#ffffff" />
      <pointLight position={[-120, 40, -80]} intensity={0.55} distance={850} color="#7c3aed" />
      <pointLight position={[140, -30, -60]} intensity={0.4} distance={850} color="#38beff" />

      <StarField />
      <DeepStarField />
      <NebulaClouds />

      <ConstellationSystem onStarClick={onStarClick} thoughts={thoughts} />

      {shootingThought && (
        <ShootingStarSystem
          newThought={shootingThought}
          onComplete={onShootingComplete}
        />
      )}

      {userStar && (
        <StarRing
          position={userStar.position}
          color={userStar.color}
          duration={10}
        />
      )}

      <EffectComposer>
        <Bloom
          intensity={0.62}
          luminanceThreshold={0.34}
          luminanceSmoothing={0.88}
          mipmapBlur
          radius={0.62}
        />
      </EffectComposer>

      <Controls userStar={userStar} onFlightComplete={onFlightComplete} />
    </Canvas>
  )
}
