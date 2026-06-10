import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export default function ThoughtCounter({ count }) {
    const [displayed, setDisplayed] = useState(0)

    useEffect(() => {
        if (count === 0) return
        let start = displayed
        const duration = 1200
        const startTime = performance.now()

        function tick(now) {
            const elapsed = now - startTime
            const progress = Math.min(elapsed / duration, 1)
            const eased = 1 - Math.pow(1 - progress, 3)
            setDisplayed(Math.floor(start + (count - start) * eased))
            if (progress < 1) requestAnimationFrame(tick)
        }

        requestAnimationFrame(tick)
    }, [count])

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 0.8 }}
            style={{
                position: 'fixed',
                bottom: 32,
                left: 32,
                zIndex: 200,
                fontFamily: "'Syne', sans-serif",
                pointerEvents: 'none',
            }}
        >
            <p style={{
                color: '#ffffff',
                fontSize: '32px',
                fontWeight: 300,
                letterSpacing: '-0.02em',
                lineHeight: 1,
                marginBottom: 4,
            }}>
                {displayed.toLocaleString()}
            </p>
            <p style={{
                color: '#4a4870',
                fontSize: '10px',
                letterSpacing: '0.25em',
            }}>
                THOUGHTS IN THE GALAXY
            </p>
        </motion.div>
    )
}