import { motion } from 'framer-motion'

export default function HeroUI({ sound, onSoundToggle, entering }) {
    return (
        <>
            {/* TOP LEFT — Space Coordinates */}
            <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: entering ? 0 : 1, y: entering ? 8 : 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                style={{
                    position: 'fixed',
                    top: 28,
                    left: 32,
                    zIndex: 10,
                    fontFamily: "'Space Mono', monospace",
                    pointerEvents: 'none',
                }}
            >
                <p style={{
                    color: 'rgba(255,255,255,0.55)',
                    fontSize: '11px',
                    letterSpacing: '0.15em',
                    lineHeight: 2,
                    margin: 0,
                }}>
                    RA 12h 29m 06s<br />
                    DEC +12° 58′ 01″<br />
                    MILKY WAY — LOCAL GROUP
                </p>
            </motion.div>

            {/* TOP RIGHT — Description */}
            <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: entering ? 0 : 1, y: entering ? 8 : 0 }}
                transition={{ duration: 0.8, delay: 0.7 }}
                style={{
                    position: 'fixed',
                    top: 28,
                    right: 32,
                    zIndex: 10,
                    fontFamily: "'Space Mono', monospace",
                    textAlign: 'right',
                    pointerEvents: 'none',
                }}
            >
                <p style={{
                    color: 'rgba(255,255,255,0.5)',
                    fontSize: '11px',
                    letterSpacing: '0.1em',
                    lineHeight: 2,
                    margin: 0,
                }}>
          ////// CONSTELLA<br />
                    A living universe where<br />
                    every thought becomes<br />
                    a star in the sky.
                </p>
            </motion.div>

            {/* BOTTOM LEFT — Mission data + scroll hint */}
            <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: entering ? 0 : 1, y: entering ? 8 : 0 }}
                transition={{ duration: 0.8, delay: 1.0 }}
                style={{
                    position: 'fixed',
                    bottom: 28,
                    left: 32,
                    zIndex: 10,
                    fontFamily: "'Space Mono', monospace",
                    pointerEvents: 'none',
                }}
            >
                <p style={{
                    color: 'rgba(255,255,255,0.55)',
                    fontSize: '11px',
                    letterSpacing: '0.15em',
                    lineHeight: 2,
                    margin: 0,
                }}>
                    MISSION_START: 2024.03.04<br />
                    STATUS: ACTIVE
                </p>
                <motion.p
                    animate={{ opacity: entering ? 0 : [0.2, 0.6, 0.2] }}
                    transition={{ duration: 2.5, repeat: Infinity }}
                    style={{
                        color: 'rgba(255,255,255,0.7)',
                        fontSize: '11px',
                        letterSpacing: '0.15em',
                        marginTop: 8,
                        marginBottom: 0,
                        fontFamily: "'Space Mono', monospace",
                    }}
                >
                    ↓ scroll to discover
                </motion.p>
            </motion.div>

            {/* BOTTOM RIGHT — Sound toggle */}
            <motion.button
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: entering ? 0 : 1, y: entering ? 8 : 0 }}
                transition={{ duration: 0.8, delay: 1.2 }}
                onClick={onSoundToggle}
                style={{
                    position: 'fixed',
                    bottom: 28,
                    right: 32,
                    zIndex: 10,
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    fontFamily: "'Space Mono', monospace",
                    color: 'rgba(255,255,255,0.55)',
                    fontSize: '11px',
                    letterSpacing: '0.15em',
                    pointerEvents: 'all',
                    transition: 'color 0.3s',
                    padding: 0,
                }}
                onMouseEnter={e => e.currentTarget.style.color = 'rgba(255,255,255,0.7)'}
                onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.55)'}
            >
                {sound ? '[♪] SOUND: ON' : '[♪] SOUND: OFF'}
            </motion.button>
        </>
    )
}