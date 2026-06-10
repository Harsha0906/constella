import { useState, useRef } from 'react'
import GalaxyCanvas from '../components/Galaxy/GalaxyCanvas'
import ThoughtCard from '../components/UI/ThoughtCard'
import ThoughtPortal from '../components/UI/ThoughtPortal'
import ThoughtCounter from '../components/UI/ThoughtCounter'
import { motion, AnimatePresence } from 'framer-motion'
import { useThoughts } from '../hooks/useThoughts'
import { CONSTELLATIONS } from '../data/constellations'

function seededRandom(seed) {
  let hash = 0
  for (let i = 0; i < seed.length; i++) {
    hash = seed.charCodeAt(i) + ((hash << 5) - hash)
  }
  return (hash & 0x7fffffff) / 0x7fffffff
}

export default function GalaxyPage() {
  const [selectedStar, setSelectedStar] = useState(null)
  const [shootingThought, setShootingThought] = useState(null)
  const [userStar, setUserStar] = useState(null) // tracks user's new star
  const [toast, setToast] = useState(null)
  const { thoughts, loading, addThought } = useThoughts()

  async function handleSubmit(data) {
    const result = await addThought(data)
    if (!result) return

    const constellation = CONSTELLATIONS.find(c => c.id === data.category)
    if (!constellation) return

    const position = {
      x: constellation.center.x + (seededRandom(result.id) - 0.5) * 18,
      y: constellation.center.y + (seededRandom(result.id + 'y') - 0.5) * 18,
      z: constellation.center.z + (seededRandom(result.id + 'z') - 0.5) * 18,
    }

    setShootingThought({ ...result, position, color: constellation.color })

    // Show toast
    setToast(`Your thought is now a star in ${constellation.label}`)
    setTimeout(() => setToast(null), 5000)

    // After comet lands — fly camera to star + show ring
    setTimeout(() => {
      setUserStar({
        position,
        color: constellation.color,
      })
    }, 2500) // wait for comet to finish
  }

  return (
    <div style={{ width: '100vw', height: '100vh', background: '#00000f' }}>
      {loading && (
        <div style={{
          position: 'fixed', inset: 0,
          background: '#00000f',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 999,
          color: '#4a4870',
          fontFamily: "'Syne', sans-serif",
          letterSpacing: '0.3em',
          fontSize: '12px',
        }}>
          LOADING THE GALAXY...
        </div>
      )}

      <GalaxyCanvas
        onStarClick={setSelectedStar}
        thoughts={thoughts}
        shootingThought={shootingThought}
        onShootingComplete={() => setShootingThought(null)}
        userStar={userStar}
        onFlightComplete={() => {
          // Clear ring after 10 seconds
          setTimeout(() => setUserStar(null), 10000)
        }}
      />

      {selectedStar && (
        <ThoughtCard
          data={selectedStar}
          onClose={() => setSelectedStar(null)}
        />
      )}

      <ThoughtPortal onSubmit={handleSubmit} />
      <ThoughtCounter count={thoughts.length} />

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            style={{
              position: 'fixed',
              bottom: 90,
              left: '50%',
              transform: 'translateX(-50%)',
              zIndex: 500,
              background: 'rgba(5,5,20,0.85)',
              backdropFilter: 'blur(12px)',
              border: `1px solid ${CONSTELLATIONS.find(c => c.label === toast?.split(' in ')[1])?.color || '#ffffff'}44`,
              borderRadius: '50px',
              padding: '12px 28px',
              color: '#f0eee8',
              fontFamily: "'Cormorant Garamond', serif",
              fontStyle: 'italic',
              fontSize: '15px',
              letterSpacing: '0.05em',
              whiteSpace: 'nowrap',
              pointerEvents: 'none',
            }}
          >
            ✦ {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}