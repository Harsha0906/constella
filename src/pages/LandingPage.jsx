import { useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import StarField from '../components/Galaxy/StarField'
import DeepStarField from '../components/Galaxy/DeepStarField'
import NebulaClouds from '../components/Galaxy/NebulaClouds'
import TextParticles from '../components/Landing/TextParticles'
import GalaxyLoader from '../components/UI/GalaxyLoader'
import HeroUI from '../components/Landing/HeroUI'
import MeteorSection from '../components/Landing/MeteorSection'
import AsteroidPanel from '../components/Landing/AsteroidPanel'

export default function LandingPage() {
  const navigate = useNavigate()
  const [phase, setPhase] = useState('idle')
  const [sound, setSound] = useState(false)
  const [activePanelIndex, setActivePanelIndex] = useState(null)

  function handleEnter() {
    setPhase('entering')
    setTimeout(() => {
      setPhase('loading')
    }, 1800)
  }

  function handleLoaderComplete() {
    navigate('/galaxy')
  }

  return (
    <>
      <div
        style={{
          width: '100vw',
          height: '100vh',
          background: '#00000f',
          position: 'relative',
          overflowY: activePanelIndex !== null ? 'hidden' : 'scroll',
          overflowX: 'hidden',
          scrollSnapType: activePanelIndex !== null ? 'none' : 'y mandatory',
        }}
      >
        {phase === 'loading' && (
          <GalaxyLoader onComplete={handleLoaderComplete} />
        )}

        <div style={{ position: 'fixed', inset: 0, zIndex: 0 }}>
          <Canvas
            camera={{ position: [0, 0, 120], fov: 75 }}
            gl={{ antialias: true }}
          >
            <ambientLight intensity={0.3} />
            <StarField />
            <DeepStarField />
            <NebulaClouds />
          </Canvas>
        </div>

        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 1,
            pointerEvents: 'none',
            background: `
              radial-gradient(ellipse 80% 60% at 20% 50%, rgba(76,29,149,0.12) 0%, transparent 70%),
              radial-gradient(ellipse 60% 80% at 80% 30%, rgba(14,116,144,0.10) 0%, transparent 70%)
            `,
          }}
        />

        <div
          style={{
            height: '100vh',
            position: 'relative',
            zIndex: 2,
            scrollSnapAlign: 'start',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            marginTop: '-40px',
            pointerEvents: 'none',
          }}
        >
          <TextParticles entering={phase === 'entering' || phase === 'loading'} />

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: phase === 'idle' ? 1 : 0 }}
            transition={{ duration: 1.2, delay: phase === 'idle' ? 1.5 : 0 }}
            style={{
              color: 'rgba(255,255,255,0.55)',
              fontSize: '15px',
              letterSpacing: '0.25em',
              fontFamily: "'Cormorant Garamond', serif",
              fontStyle: 'italic',
              fontWeight: 300,
              marginTop: 8,
              marginBottom: 28,
            }}
          >
            a galaxy of human thoughts
          </motion.p>

          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: phase === 'idle' ? 1 : 0, y: 0 }}
            transition={{ duration: 0.8, delay: phase === 'idle' ? 2 : 0 }}
            onClick={handleEnter}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onMouseEnter={(e) => {
              e.currentTarget.style.border = '1px solid rgba(255,255,255,0.4)'
              e.currentTarget.style.color = 'rgba(255,255,255,1)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.border = '1px solid rgba(255,255,255,0.15)'
              e.currentTarget.style.color = 'rgba(255,255,255,0.7)'
            }}
            style={{
              pointerEvents: 'all',
              background: 'transparent',
              border: '1px solid rgba(255,255,255,0.15)',
              borderRadius: '50px',
              padding: '14px 52px',
              color: 'rgba(255,255,255,0.7)',
              fontFamily: "'Cormorant Garamond', serif",
              fontStyle: 'italic',
              fontSize: '18px',
              letterSpacing: '0.15em',
              cursor: 'pointer',
              backdropFilter: 'blur(8px)',
              transition: 'border 0.3s, color 0.3s',
            }}
          >
            Enter the Galaxy
          </motion.button>
        </div>

        <div
          style={{
            position: 'fixed',
            inset: 0,
            pointerEvents: 'none',
            zIndex: 10,
          }}
        >
          <HeroUI
            sound={sound}
            onSoundToggle={() => setSound((prev) => !prev)}
            entering={phase === 'entering' || phase === 'loading'}
          />
        </div>

        <AnimatePresence>
          {phase === 'entering' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.8, ease: 'easeInOut' }}
              style={{
                position: 'fixed',
                inset: 0,
                background: '#00000f',
                zIndex: 999,
                pointerEvents: 'none',
              }}
            />
          )}
        </AnimatePresence>

        {[0, 1, 2].map((i) => (
          <div
            key={i}
            style={{
              height: '100vh',
              scrollSnapAlign: 'start',
              position: 'relative',
              zIndex: 2,
            }}
          >
            <MeteorSection
              index={i}
              onAsteroidClick={(idx) => setActivePanelIndex(idx)}
            />
          </div>
        ))}
      </div>

      {activePanelIndex !== null && (
        <AsteroidPanel
          index={activePanelIndex}
          onClose={() => setActivePanelIndex(null)}
        />
      )}
    </>
  )
}
