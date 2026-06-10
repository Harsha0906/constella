// ThoughtCard.jsx - Read a thought
import { motion, AnimatePresence } from 'framer-motion'

export default function ThoughtCard({ data, onClose }) {
    const { thought, author, createdAt, color, screenX, screenY } = data

    // Keep card on screen — clamp position
    const cardW = 320
    const cardH = 200
    const x = Math.min(Math.max(screenX - cardW / 2, 16), window.innerWidth - cardW - 16)
    const y = Math.min(Math.max(screenY - cardH - 24, 16), window.innerHeight - cardH - 16)

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0, scale: 0.85, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.85, y: 10 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                style={{
                    position: 'fixed',
                    left: x,
                    top: y,
                    width: cardW,
                    zIndex: 100,
                    pointerEvents: 'all',

                    // Frosted glass
                    background: 'rgba(5, 5, 20, 0.72)',
                    backdropFilter: 'blur(20px)',
                    WebkitBackdropFilter: 'blur(20px)',

                    // Constellation color border glow
                    border: `1px solid ${color}55`,
                    borderRadius: '16px',
                    boxShadow: `0 0 24px ${color}33, 0 0 60px ${color}18, inset 0 0 20px rgba(255,255,255,0.02)`,

                    padding: '24px',
                    fontFamily: "'Syne', sans-serif",
                }}
            >
                {/* Glow dot — constellation color */}
                <div style={{
                    width: 8, height: 8,
                    borderRadius: '50%',
                    background: color,
                    boxShadow: `0 0 10px ${color}`,
                    marginBottom: 14,
                }} />

                {/* Thought text */}
                <p style={{
                    color: '#f0eee8',
                    fontSize: '15px',
                    lineHeight: 1.7,
                    fontWeight: 300,
                    letterSpacing: '0.02em',
                    marginBottom: 20,
                    fontStyle: 'italic',
                }}>
                    "{thought}"
                </p>

                {/* Footer — author + time */}
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                }}>
                    <span style={{ color: color, fontSize: '12px', letterSpacing: '0.1em' }}>
                        — {author}
                    </span>
                    <span style={{ color: '#4a4870', fontSize: '11px' }}>
                        {createdAt}
                    </span>
                </div>

                {/* Close button */}
                <button
                    onClick={onClose}
                    style={{
                        position: 'absolute',
                        top: 12, right: 14,
                        background: 'none',
                        border: 'none',
                        color: '#4a4870',
                        fontSize: '18px',
                        cursor: 'pointer',
                        lineHeight: 1,
                        transition: 'color 0.2s',
                    }}
                    onMouseEnter={e => e.target.style.color = color}
                    onMouseLeave={e => e.target.style.color = '#4a4870'}
                >
                    ✕
                </button>
            </motion.div>
        </AnimatePresence>
    )
}