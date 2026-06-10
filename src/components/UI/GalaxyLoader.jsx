import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const MESSAGES = [
    "Mapping constellations...",
    "Placing your stars...",
    "Connecting to the universe...",
    "Awakening thoughts...",
    "Ready.",
]

export default function GalaxyLoader({ onComplete }) {
    const [progress, setProgress] = useState(0)
    const [messageIndex, setMessageIndex] = useState(0)
    const [done, setDone] = useState(false)

    useEffect(() => {
        // Progress bar animation
        const interval = setInterval(() => {
            setProgress(prev => {
                if (prev >= 100) {
                    clearInterval(interval)
                    return 100
                }
                // Slow down near end — feels more real
                const increment = prev < 60
                    ? Math.random() * 8 + 4
                    : prev < 90
                        ? Math.random() * 3 + 1
                        : Math.random() * 1 + 0.5
                return Math.min(prev + increment, 100)
            })
        }, 120)

        // Cycle messages
        const msgInterval = setInterval(() => {
            setMessageIndex(prev => {
                if (prev >= MESSAGES.length - 1) {
                    clearInterval(msgInterval)
                    return prev
                }
                return prev + 1
            })
        }, 600)

        // Minimum display time — 2.5 seconds
        const completeTimer = setTimeout(() => {
            setDone(true)
            setTimeout(onComplete, 800) // fade out then call complete
        }, 2800)

        return () => {
            clearInterval(interval)
            clearInterval(msgInterval)
            clearTimeout(completeTimer)
        }
    }, [])

    return (
        <AnimatePresence>
            {!done ? (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8 }}
                    style={{
                        position: 'fixed',
                        inset: 0,
                        background: '#00000f',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        zIndex: 1000,
                        fontFamily: "'Cormorant Garamond', serif",
                    }}
                >
                    {/* Star symbol */}
                    <motion.p
                        animate={{ opacity: [0.3, 1, 0.3] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        style={{
                            fontSize: '24px',
                            color: '#b983ff',
                            marginBottom: 32,
                            letterSpacing: '0.2em',
                        }}
                    >
                        ✦
                    </motion.p>

                    {/* Title */}
                    <p style={{
                        color: 'rgba(255,255,255,0.15)',
                        fontSize: '11px',
                        letterSpacing: '0.4em',
                        marginBottom: 48,
                        fontFamily: "'Syne', sans-serif",
                    }}>
                        CONSTELLA
                    </p>

                    {/* Progress bar */}
                    <div style={{
                        width: 240,
                        height: 1,
                        background: 'rgba(255,255,255,0.08)',
                        borderRadius: 2,
                        marginBottom: 20,
                        overflow: 'hidden',
                    }}>
                        <motion.div
                            style={{
                                height: '100%',
                                background: 'linear-gradient(90deg, #7c3aed, #b983ff)',
                                borderRadius: 2,
                                width: `${progress}%`,
                            }}
                            transition={{ duration: 0.1 }}
                        />
                    </div>

                    {/* Percentage */}
                    <p style={{
                        color: 'rgba(255,255,255,0.2)',
                        fontSize: '11px',
                        fontFamily: "'Syne', sans-serif",
                        letterSpacing: '0.2em',
                        marginBottom: 16,
                    }}>
                        {Math.floor(progress)}%
                    </p>

                    {/* Status message */}
                    <AnimatePresence mode="wait">
                        <motion.p
                            key={messageIndex}
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={{ duration: 0.4 }}
                            style={{
                                color: 'rgba(255,255,255,0.35)',
                                fontSize: '15px',
                                fontStyle: 'italic',
                                letterSpacing: '0.05em',
                            }}
                        >
                            {MESSAGES[messageIndex]}
                        </motion.p>
                    </AnimatePresence>
                </motion.div>
            ) : (
                <motion.div
                    initial={{ opacity: 1 }}
                    animate={{ opacity: 0 }}
                    transition={{ duration: 0.8 }}
                    style={{
                        position: 'fixed',
                        inset: 0,
                        background: '#00000f',
                        zIndex: 1000,
                        pointerEvents: 'none',
                    }}
                />
            )}
        </AnimatePresence>
    )
}