import { useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { motion, AnimatePresence } from 'framer-motion'
import AsteroidModel from './AsteroidModel'

const ASTEROIDS = [
  { label: 'ASTEROID_01', model: '/models/asteroid-01.glb' },
  { label: 'ASTEROID_02', model: '/models/asteroid-02.glb' },
  { label: 'ASTEROID_03', model: '/models/asteroid-03.glb' },
]

export default function MeteorSection({ index = 0, onAsteroidClick }) {
  const asteroid = ASTEROIDS[index]
  const [zooming, setZooming] = useState(false)
  const mouseRef = useRef({ x: 0, y: 0 })

  function handleMouseMove(e) {
    mouseRef.current = {
      x: (e.clientX / window.innerWidth - 0.5) * 2,
      y: (e.clientY / window.innerHeight - 0.5) * 2,
    }
  }

  function handleClick() {
    if (zooming) return
    setZooming(true)

    setTimeout(() => {
      onAsteroidClick?.(index)
      setZooming(false)
    }, 1000)
  }

  return (
    <div
      style={{ width: '100vw', height: '100vh', position: 'relative' }}
      onMouseMove={handleMouseMove}
    >
      <div style={{ position: 'absolute', inset: 0, zIndex: 1 }}>
        <Canvas
          camera={{ position: [0, 0, 7], fov: 45 }}
          gl={{ antialias: true, alpha: true }}
          style={{ background: 'transparent' }}
        >
          <ambientLight intensity={0.72} />
          <hemisphereLight args={['#cfd8ff', '#12091f', 0.55]} />
          <AsteroidModel
            path={asteroid.model}
            mouseRef={mouseRef}
            zooming={zooming}
          />
        </Canvas>
      </div>

      <div
        onClick={handleClick}
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 5,
          cursor: zooming ? 'default' : 'pointer',
        }}
      />

      <AnimatePresence>
        {!zooming && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'absolute',
              bottom: '18%',
              width: '100%',
              textAlign: 'center',
              zIndex: 10,
              pointerEvents: 'none',
            }}
          >
            <p
              style={{
                fontFamily: "'Space Mono', monospace",
                color: 'rgba(185,131,255,0.84)',
                fontSize: '10px',
                letterSpacing: '0.3em',
                marginBottom: 8,
              }}
            >
              {asteroid.label}
            </p>

            <motion.p
              animate={{ opacity: [0.25, 0.72, 0.25] }}
              transition={{ duration: 2.5, repeat: Infinity }}
              style={{
                fontFamily: "'Space Mono', monospace",
                color: 'rgba(255,255,255,0.34)',
                fontSize: '10px',
                letterSpacing: '0.2em',
              }}
            >
              CLICK TO EXPLORE ↗
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
