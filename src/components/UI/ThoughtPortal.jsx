// ThoughtPortal.jsx - Write a thought
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CATEGORIES } from '../../data/constellations'

export default function ThoughtPortal({ onSubmit }) {
    const [open, setOpen] = useState(false)
    const [thought, setThought] = useState('')
    const [author, setAuthor] = useState('')
    const [category, setCategory] = useState(CATEGORIES[0].id)
    const [submitting, setSubmitting] = useState(false)
    const [submitted, setSubmitted] = useState(false)

    const selectedCat = CATEGORIES.find(c => c.id === category)

    async function handleSubmit() {
        if (!thought.trim()) return
        setSubmitting(true)

        await onSubmit({
            thought: thought.trim(),
            author: author.trim() || 'Anonymous',
            category,
            createdAt: new Date().toISOString(),
        })

        setSubmitting(false)
        setSubmitted(true)
        setThought('')
        setAuthor('')

        setTimeout(() => {
            setSubmitted(false)
            setOpen(false)
        }, 2000)
    }

    return (
        <>
            {/* Floating trigger button */}
            <motion.button
                onClick={() => setOpen(true)}
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                style={{
                    position: 'fixed',
                    bottom: 32,
                    right: 32,
                    zIndex: 200,
                    background: 'rgba(5, 5, 20, 0.85)',
                    border: '1px solid rgba(255,255,255,0.15)',
                    borderRadius: '50px',
                    padding: '14px 24px',
                    color: '#f0eee8',
                    fontFamily: "'Syne', sans-serif",
                    fontSize: '13px',
                    letterSpacing: '0.12em',
                    cursor: 'pointer',
                    backdropFilter: 'blur(12px)',
                    boxShadow: '0 0 30px rgba(180,130,255,0.15)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                }}
            >
                <span style={{ fontSize: 16 }}>✦</span>
                ADD THOUGHT
            </motion.button>

            {/* Portal modal */}
            <AnimatePresence>
                {open && (
                    <>
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setOpen(false)}
                            style={{
                                position: 'fixed',
                                inset: 0,
                                background: 'rgba(0,0,0,0.4)',
                                backdropFilter: 'blur(4px)',
                                zIndex: 300,
                            }}
                        />

                        {/* Modal */}
                        <motion.div
                            initial={{ opacity: 0, y: 30, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 30, scale: 0.95 }}
                            transition={{ duration: 0.3, ease: 'easeOut' }}
                            style={{
                                position: 'fixed',
                                bottom: 100,
                                right: 32,
                                width: 360,
                                zIndex: 400,
                                background: 'rgba(5, 5, 22, 0.88)',
                                backdropFilter: 'blur(24px)',
                                WebkitBackdropFilter: 'blur(24px)',
                                border: `1px solid ${selectedCat.color}44`,
                                borderRadius: '20px',
                                boxShadow: `0 0 40px ${selectedCat.color}22, 0 20px 60px rgba(0,0,0,0.5)`,
                                padding: '28px',
                                fontFamily: "'Syne', sans-serif",
                            }}
                        >
                            {/* Header */}
                            <div style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                marginBottom: 20,
                            }}>
                                <div>
                                    <p style={{
                                        color: '#4a4870',
                                        fontSize: '10px',
                                        letterSpacing: '0.2em',
                                        marginBottom: 4,
                                    }}>
                                        RELEASE A THOUGHT
                                    </p>
                                    <h3 style={{
                                        color: selectedCat.color,
                                        fontSize: '18px',
                                        fontWeight: 400,
                                        letterSpacing: '0.05em',
                                    }}>
                                        {selectedCat.label}
                                    </h3>
                                </div>
                                <button
                                    onClick={() => setOpen(false)}
                                    style={{
                                        background: 'none',
                                        border: 'none',
                                        color: '#4a4870',
                                        fontSize: '20px',
                                        cursor: 'pointer',
                                    }}
                                >
                                    ✕
                                </button>
                            </div>

                            {/* Category picker */}
                            <div style={{
                                display: 'flex',
                                gap: 8,
                                flexWrap: 'wrap',
                                marginBottom: 18,
                            }}>
                                {CATEGORIES.map(cat => (
                                    <button
                                        key={cat.id}
                                        onClick={() => setCategory(cat.id)}
                                        style={{
                                            padding: '5px 12px',
                                            borderRadius: '20px',
                                            border: `1px solid ${cat.color}${category === cat.id ? 'ff' : '44'}`,
                                            background: category === cat.id
                                                ? `${cat.color}22`
                                                : 'transparent',
                                            color: category === cat.id ? cat.color : '#4a4870',
                                            fontSize: '11px',
                                            letterSpacing: '0.08em',
                                            cursor: 'pointer',
                                            fontFamily: "'Syne', sans-serif",
                                            transition: 'all 0.2s',
                                        }}
                                    >
                                        {cat.label}
                                    </button>
                                ))}
                            </div>

                            {/* Thought textarea */}
                            <textarea
                                value={thought}
                                onChange={e => setThought(e.target.value)}
                                placeholder="What's on your mind..."
                                maxLength={280}
                                style={{
                                    width: '100%',
                                    minHeight: 100,
                                    background: 'rgba(255,255,255,0.03)',
                                    border: `1px solid rgba(255,255,255,0.08)`,
                                    borderRadius: '12px',
                                    padding: '14px',
                                    color: '#f0eee8',
                                    fontFamily: "'Syne', sans-serif",
                                    fontSize: '14px',
                                    lineHeight: 1.6,
                                    letterSpacing: '0.02em',
                                    resize: 'none',
                                    outline: 'none',
                                    marginBottom: 12,
                                }}
                                onFocus={e => e.target.style.border = `1px solid ${selectedCat.color}66`}
                                onBlur={e => e.target.style.border = '1px solid rgba(255,255,255,0.08)'}
                            />

                            {/* Character count */}
                            <p style={{
                                color: '#4a4870',
                                fontSize: '11px',
                                textAlign: 'right',
                                marginBottom: 12,
                                marginTop: -8,
                            }}>
                                {thought.length}/280
                            </p>

                            {/* Name input */}
                            <input
                                value={author}
                                onChange={e => setAuthor(e.target.value)}
                                placeholder="Your name (optional)"
                                style={{
                                    width: '100%',
                                    background: 'rgba(255,255,255,0.03)',
                                    border: '1px solid rgba(255,255,255,0.08)',
                                    borderRadius: '10px',
                                    padding: '11px 14px',
                                    color: '#f0eee8',
                                    fontFamily: "'Syne', sans-serif",
                                    fontSize: '13px',
                                    outline: 'none',
                                    marginBottom: 18,
                                }}
                                onFocus={e => e.target.style.border = `1px solid ${selectedCat.color}66`}
                                onBlur={e => e.target.style.border = '1px solid rgba(255,255,255,0.08)'}
                            />

                            {/* Submit button */}
                            <motion.button
                                onClick={handleSubmit}
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.97 }}
                                disabled={submitting || !thought.trim()}
                                style={{
                                    width: '100%',
                                    padding: '13px',
                                    borderRadius: '12px',
                                    border: 'none',
                                    background: submitted
                                        ? '#00ffaa22'
                                        : `linear-gradient(135deg, ${selectedCat.color}cc, ${selectedCat.color}88)`,
                                    color: submitted ? '#00ffaa' : '#fff',
                                    fontFamily: "'Syne', sans-serif",
                                    fontSize: '13px',
                                    letterSpacing: '0.15em',
                                    cursor: thought.trim() ? 'pointer' : 'not-allowed',
                                    opacity: thought.trim() ? 1 : 0.5,
                                    boxShadow: submitted
                                        ? '0 0 20px #00ffaa44'
                                        : `0 0 20px ${selectedCat.color}44`,
                                    transition: 'all 0.3s',
                                }}
                            >
                                {submitted
                                    ? '✦ THOUGHT RELEASED'
                                    : submitting
                                        ? 'SENDING...'
                                        : 'RELEASE INTO THE GALAXY ✦'}
                            </motion.button>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    )
}