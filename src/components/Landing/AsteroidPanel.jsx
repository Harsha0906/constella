import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const DATA = [
    {
        label: 'ASTEROID_01',
        title: 'What is Constella?',
        subtitle: 'A living universe of human thought',
        content:
            'Constella is a living galaxy built from human thoughts. Every thought you release becomes a star placed in its constellation, glowing with your words forever. It is not a social network. It is not a journal. It is something in between: a shared universe of anonymous human expression floating in space.',
        points: [
            'Every thought becomes a permanent star',
            '6 constellations, each a category of thought',
            'Anonymous, poetic, and eternal',
        ],
    },
    {
        label: 'ASTEROID_02',
        title: 'How it works',
        subtitle: 'Simple. Poetic. Permanent.',
        content:
            'Choose a constellation: Dreams, Fears, Memories, Ideas, Secrets, or Wishes. Write your thought. Release it. Watch a comet cross the galaxy and become your star. Click any star to read the thought inside. Every star is a real human thought preserved in space.',
        points: [
            'Choose the constellation that fits your thought',
            'Write and release it into the galaxy',
            'Click any star to read what lives inside',
        ],
    },
    {
        label: 'ASTEROID_03',
        title: 'The Galaxy So Far',
        subtitle: 'Growing every moment',
        content:
            'Constella is alive and growing. Real thoughts from real humans are being released into the galaxy every day: fears whispered into the void, dreams launched into orbit, memories crystallized into starlight. Every visit adds to the universe. Every thought matters.',
        points: [
            'Real thoughts from real humans every day',
            'Dreams into orbit, fears into the void',
            'Every visit adds to the universe',
        ],
    },
]

function ScrambleText({ text, trigger }) {
    const [displayed, setDisplayed] = useState(text)
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'

    useEffect(() => {
        let iteration = 0

        const id = setInterval(() => {
            setDisplayed(
                text
                    .split('')
                    .map((char, i) => {
                        if (char === ' ') return ' '
                        if (i < iteration) return text[i]
                        return chars[Math.floor(Math.random() * chars.length)]
                    })
                    .join('')
            )

            iteration += 1.35

            if (iteration >= text.length) {
                clearInterval(id)
                setDisplayed(text)
            }
        }, 30)

        return () => clearInterval(id)
    }, [text, trigger])

    return <>{displayed}</>
}

function KeyPoint({ text, delay }) {
    const [hovered, setHovered] = useState(false)

    return (
        <motion.div
            initial={{ opacity: 0, x: -14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, delay }}
            onHoverStart={() => setHovered(true)}
            onHoverEnd={() => setHovered(false)}
            style={{
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                marginBottom: 16,
                cursor: 'default',
            }}
        >
            <motion.div
                animate={{
                    scale: hovered ? 1.18 : [1, 1.12, 1],
                    opacity: hovered ? 1 : [0.45, 1, 0.45],
                    boxShadow: hovered
                        ? '0 0 18px #b983ff, 0 0 36px rgba(185,131,255,0.75)'
                        : '0 0 8px rgba(185,131,255,0.55)',
                }}
                transition={{
                    duration: hovered ? 0.18 : 2.2,
                    repeat: hovered ? 0 : Infinity,
                }}
                style={{
                    width: 6,
                    height: 6,
                    borderRadius: '50%',
                    background: '#b983ff',
                    flexShrink: 0,
                }}
            />

            <motion.p
                animate={{
                    color: hovered ? 'rgba(255,255,255,0.96)' : 'rgba(240,238,232,0.72)',
                    textShadow: hovered
                        ? '0 0 18px rgba(185,131,255,0.45)'
                        : '0 0 0 rgba(0,0,0,0)',
                }}
                transition={{ duration: 0.2 }}
                style={{
                    fontFamily: "'Space Mono', monospace",
                    fontSize: '11px',
                    letterSpacing: '0.08em',
                    margin: 0,
                    lineHeight: 1.75,
                }}
            >
                {text}
            </motion.p>
        </motion.div>
    )
}

export default function AsteroidPanel({ index, onClose }) {
    const data = DATA[index]
    const [scrambleTrigger, setScrambleTrigger] = useState(0)
    const [titleHovered, setTitleHovered] = useState(false)

    useEffect(() => {
        const t = setTimeout(() => {
            setScrambleTrigger((v) => v + 1)
        }, 140)

        return () => clearTimeout(t)
    }, [index])

    if (!data) return null

    return (
        <AnimatePresence>
            <>
                <motion.div
                    key="backdrop"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.28 }}
                    onClick={onClose}
                    style={{
                        position: 'fixed',
                        inset: 0,
                        zIndex: 9998,
                        background: 'rgba(0,0,8,0.65)',
                        backdropFilter: 'blur(12px)',
                        WebkitBackdropFilter: 'blur(12px)',
                    }}
                />

                <div
                    style={{
                        position: 'fixed',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        zIndex: 9999,
                        width: 'min(640px, calc(100vw - 48px))',
                        maxHeight: 'min(78vh, 860px)',
                    }}
                >
                    <motion.div
                        key="panel"
                        initial={{ opacity: 0, scale: 0.9, y: 28 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 18 }}
                        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                        style={{
                            position: 'relative',
                            overflow: 'hidden',
                            background:
                                'linear-gradient(180deg, rgba(16,10,34,0.84), rgba(7,5,20,0.78))',
                            backdropFilter: 'blur(48px) saturate(180%)',
                            WebkitBackdropFilter: 'blur(48px) saturate(180%)',
                            borderRadius: 24,
                            border: '1px solid rgba(255,255,255,0.05)',
                            boxShadow:
                                '0 0 0 1px rgba(185,131,255,0.1), inset 0 1px 0 rgba(255,255,255,0.07), 0 24px 64px rgba(0,0,0,0.6)',
                            padding: '42px 44px 38px',
                            color: '#f0eee8',
                        }}
                    >
                        <motion.div
                            animate={{ x: ['-140%', '140%'] }}
                            transition={{
                                duration: 3.2,
                                repeat: Infinity,
                                repeatDelay: 3.8,
                                ease: 'linear',
                            }}
                            style={{
                                position: 'absolute',
                                inset: 0,
                                background:
                                    'linear-gradient(110deg, transparent 30%, rgba(185,131,255,0.12) 50%, transparent 70%)',
                                pointerEvents: 'none',
                            }}
                        />

                        <div
                            style={{
                                position: 'relative',
                                zIndex: 1,
                                maxHeight: 'calc(78vh - 24px)',
                                overflowY: 'auto',
                                paddingRight: 6,
                                scrollbarWidth: 'none',
                            }}
                        >
                            <div
                                style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    marginBottom: 28,
                                }}
                            >
                                <p
                                    style={{
                                        fontFamily: "'Space Mono', monospace",
                                        color: 'rgba(185,131,255,0.72)',
                                        fontSize: '10px',
                                        letterSpacing: '0.3em',
                                        margin: 0,
                                    }}
                                >
                                    {data.label} //////
                                </p>

                                <motion.button
                                    onClick={onClose}
                                    whileHover={{
                                        color: 'rgba(255,80,80,0.9)',
                                        textShadow: '0 0 12px rgba(255,80,80,0.55)',
                                    }}
                                    transition={{ duration: 0.18 }}
                                    style={{
                                        background: 'none',
                                        border: 'none',
                                        color: 'rgba(255,255,255,0.28)',
                                        fontFamily: "'Space Mono', monospace",
                                        fontSize: '10px',
                                        letterSpacing: '0.15em',
                                        cursor: 'pointer',
                                        padding: 0,
                                    }}
                                >
                                    [CLOSE ×]
                                </motion.button>
                            </div>

                            <motion.h2
                                onHoverStart={() => setTitleHovered(true)}
                                onHoverEnd={() => setTitleHovered(false)}
                                animate={{
                                    color: titleHovered ? '#ffffff' : '#f7f2ff',
                                    textShadow: titleHovered
                                        ? '0 0 18px rgba(185,131,255,0.5), 0 0 40px rgba(185,131,255,0.34)'
                                        : '0 0 0 rgba(0,0,0,0)',
                                }}
                                transition={{ duration: 0.22 }}
                                style={{
                                    fontFamily: "'Cormorant Garamond', serif",
                                    fontWeight: 300,
                                    fontSize: 'clamp(34px, 4vw, 50px)',
                                    lineHeight: 1.1,
                                    margin: '0 0 8px',
                                    letterSpacing: '0.01em',
                                    cursor: 'default',
                                }}
                            >
                                <ScrambleText text={data.title} trigger={scrambleTrigger} />
                            </motion.h2>

                            <p
                                style={{
                                    fontFamily: "'Cormorant Garamond', serif",
                                    color: 'rgba(185,131,255,0.78)',
                                    fontSize: '16px',
                                    fontStyle: 'italic',
                                    letterSpacing: '0.05em',
                                    margin: '0 0 24px',
                                }}
                            >
                                {data.subtitle}
                            </p>

                            <motion.div
                                initial={{ scaleX: 0 }}
                                animate={{ scaleX: 1 }}
                                transition={{ duration: 0.75, delay: 0.15 }}
                                style={{
                                    height: 1,
                                    background:
                                        'linear-gradient(90deg, rgba(124,58,237,0.95), rgba(185,131,255,0.35), transparent)',
                                    transformOrigin: 'left',
                                    marginBottom: 28,
                                }}
                            />

                            <p
                                style={{
                                    fontFamily: "'Cormorant Garamond', serif",
                                    color: 'rgba(248,244,255,0.82)',
                                    fontSize: '19px',
                                    lineHeight: 1.95,
                                    fontStyle: 'italic',
                                    letterSpacing: '0.01em',
                                    margin: '0 0 30px',
                                }}
                            >
                                {data.content}
                            </p>

                            <motion.div
                                initial={{ scaleX: 0 }}
                                animate={{ scaleX: 1 }}
                                transition={{ duration: 0.6, delay: 0.25 }}
                                style={{
                                    height: 1,
                                    background:
                                        'linear-gradient(90deg, transparent, rgba(185,131,255,0.22), transparent)',
                                    transformOrigin: 'center',
                                    marginBottom: 20,
                                }}
                            />

                            {data.points.map((point, i) => (
                                <KeyPoint key={point} text={point} delay={0.3 + i * 0.1} />
                            ))}
                        </div>
                    </motion.div>
                </div>
            </>
        </AnimatePresence>
    )
}
