// Spiral arm math — places clusters along a logarithmic spiral
function spiralPoint(index, total) {
    const angle = (index / total) * Math.PI * 3  // 1.5 full rotations
    const radius = 30 + index * 18               // gets further out
    return {
        x: Math.cos(angle) * radius,
        y: (Math.random() - 0.5) * 20,             // slight vertical scatter
        z: Math.sin(angle) * radius,
    }
}

export const CATEGORIES = [
    { id: 'dreams', label: 'Dreams', color: '#b983ff' },  // bright violet
    { id: 'fears', label: 'Fears', color: '#ff5757' },  // vivid red
    { id: 'memories', label: 'Memories', color: '#ffcc00' },  // bright amber
    { id: 'ideas', label: 'Ideas', color: '#00ffaa' },  // neon emerald
    { id: 'secrets', label: 'Secrets', color: '#38beff' },  // electric blue
    { id: 'wishes', label: 'Wishes', color: '#ff6ec7' },  // hot pink
]

// ── Per-category seed thoughts ───────────────────────────────────────────────

const dreamThoughts = [
    { thought: "I dreamt of a staircase that never ended.", author: "Riya", createdAt: "2 days ago" },
    { thought: "Flying over cities made of glass and light.", author: "Arjun", createdAt: "3 days ago" },
    { thought: "I keep dreaming of a door I never open.", author: "Anonymous", createdAt: "1 week ago" },
    { thought: "Last night I was someone else entirely.", author: "Meera", createdAt: "4 days ago" },
    { thought: "A dream where time ran backwards.", author: "Anonymous", createdAt: "5 days ago" },
    { thought: "I dreamt the ocean spoke to me.", author: "Karan", createdAt: "1 day ago" },
    { thought: "Falling but never hitting the ground.", author: "Anonymous", createdAt: "6 days ago" },
    { thought: "A childhood home I've never been to.", author: "Priya", createdAt: "2 weeks ago" },
    { thought: "I was a bird. It felt more real than this.", author: "Anonymous", createdAt: "3 days ago" },
    { thought: "The sky was green and nobody noticed.", author: "Dev", createdAt: "1 day ago" },
]

const fearThoughts = [
    { thought: "That one day I'll run out of time.", author: "Anonymous", createdAt: "1 day ago" },
    { thought: "Being forgotten by everyone I love.", author: "Sneha", createdAt: "3 days ago" },
    { thought: "The silence after a phone call drops.", author: "Anonymous", createdAt: "5 days ago" },
    { thought: "That I'm not as brave as I pretend.", author: "Rohan", createdAt: "1 week ago" },
    { thought: "Deep water. Always deep water.", author: "Anonymous", createdAt: "2 days ago" },
    { thought: "Becoming my worst version permanently.", author: "Aisha", createdAt: "4 days ago" },
    { thought: "That nobody really knows me.", author: "Anonymous", createdAt: "6 days ago" },
    { thought: "Losing people before I say enough.", author: "Vikram", createdAt: "3 days ago" },
    { thought: "The dark when the power goes out.", author: "Anonymous", createdAt: "1 day ago" },
    { thought: "That some doors close forever.", author: "Anonymous", createdAt: "2 weeks ago" },
]

const memoryThoughts = [
    { thought: "The smell of rain on my grandmother's roof.", author: "Nisha", createdAt: "1 week ago" },
    { thought: "A summer that felt endless at age nine.", author: "Anonymous", createdAt: "3 days ago" },
    { thought: "The last time I laughed without thinking.", author: "Kabir", createdAt: "5 days ago" },
    { thought: "My father's hands teaching me to write.", author: "Anonymous", createdAt: "2 weeks ago" },
    { thought: "A song that takes me back every time.", author: "Divya", createdAt: "1 day ago" },
    { thought: "The exact blue of that afternoon sky.", author: "Anonymous", createdAt: "4 days ago" },
    { thought: "Riding bikes until the streetlights came on.", author: "Rahul", createdAt: "6 days ago" },
    { thought: "A friend I lost touch with but never forgot.", author: "Anonymous", createdAt: "1 week ago" },
    { thought: "The first time I felt truly proud of myself.", author: "Leena", createdAt: "2 days ago" },
    { thought: "Fireflies. Hundreds of them. Just once.", author: "Anonymous", createdAt: "3 weeks ago" },
]

const ideaThoughts = [
    { thought: "What if buildings could grow like trees?", author: "Aman", createdAt: "2 days ago" },
    { thought: "A library where books choose their readers.", author: "Anonymous", createdAt: "1 day ago" },
    { thought: "Music that changes based on your heartbeat.", author: "Zara", createdAt: "4 days ago" },
    { thought: "Cities designed around silence, not speed.", author: "Anonymous", createdAt: "1 week ago" },
    { thought: "What if we mapped emotions like geography?", author: "Nikhil", createdAt: "3 days ago" },
    { thought: "A phone that gets simpler as you age.", author: "Anonymous", createdAt: "5 days ago" },
    { thought: "Clothing that changes color with your mood.", author: "Tara", createdAt: "2 days ago" },
    { thought: "Schools built inside forests.", author: "Anonymous", createdAt: "6 days ago" },
    { thought: "What if dreams could be recorded?", author: "Isha", createdAt: "1 day ago" },
    { thought: "A mirror that shows who you could be.", author: "Anonymous", createdAt: "3 days ago" },
]

const secretThoughts = [
    { thought: "I still write letters I never send.", author: "Anonymous", createdAt: "1 day ago" },
    { thought: "I pretend to be okay more than I am.", author: "Anonymous", createdAt: "3 days ago" },
    { thought: "I've memorized a poem I've never recited.", author: "Anonymous", createdAt: "1 week ago" },
    { thought: "Sometimes I drive with no destination.", author: "Anonymous", createdAt: "2 days ago" },
    { thought: "I root for the villain sometimes.", author: "Anonymous", createdAt: "4 days ago" },
    { thought: "I still check an old friend's profile sometimes.", author: "Anonymous", createdAt: "5 days ago" },
    { thought: "I talk to myself more than anyone else.", author: "Anonymous", createdAt: "1 day ago" },
    { thought: "There's a version of my life I gave up on.", author: "Anonymous", createdAt: "2 weeks ago" },
    { thought: "I'm afraid people can see through me.", author: "Anonymous", createdAt: "3 days ago" },
    { thought: "I've forgiven people who never apologized.", author: "Anonymous", createdAt: "6 days ago" },
]

const wishThoughts = [
    { thought: "To sit by the ocean with nothing due.", author: "Pooja", createdAt: "1 day ago" },
    { thought: "That kindness was louder than cruelty.", author: "Anonymous", createdAt: "2 days ago" },
    { thought: "To speak every language, just for a day.", author: "Aryan", createdAt: "1 week ago" },
    { thought: "That time moved slower in good moments.", author: "Anonymous", createdAt: "3 days ago" },
    { thought: "To go back and hug someone I miss.", author: "Anonymous", createdAt: "4 days ago" },
    { thought: "A world where art is essential not extra.", author: "Sia", createdAt: "5 days ago" },
    { thought: "To know what my future self would say.", author: "Anonymous", createdAt: "2 days ago" },
    { thought: "That every person felt loved today.", author: "Anonymous", createdAt: "1 day ago" },
    { thought: "To live one day with no fear at all.", author: "Raj", createdAt: "6 days ago" },
    { thought: "More time. Always more time.", author: "Anonymous", createdAt: "3 days ago" },
]

// Map category id → thoughts array
const THOUGHTS_MAP = {
    dreams: dreamThoughts,
    fears: fearThoughts,
    memories: memoryThoughts,
    ideas: ideaThoughts,
    secrets: secretThoughts,
    wishes: wishThoughts,
}

// ── Generate star positions local to each cluster center ─────────────────────
function clusterStars(thoughtList) {
    return thoughtList.map(t => ({
        x: (Math.random() - 0.5) * 18,
        y: (Math.random() - 0.5) * 18,
        z: (Math.random() - 0.5) * 18,
        ...t
    }))
}

export const CONSTELLATIONS = [
    { ...CATEGORIES[0], center: spiralPoint(0, 6), stars: clusterStars(dreamThoughts) },
    { ...CATEGORIES[1], center: spiralPoint(1, 6), stars: clusterStars(fearThoughts) },
    { ...CATEGORIES[2], center: spiralPoint(2, 6), stars: clusterStars(memoryThoughts) },
    { ...CATEGORIES[3], center: spiralPoint(3, 6), stars: clusterStars(ideaThoughts) },
    { ...CATEGORIES[4], center: spiralPoint(4, 6), stars: clusterStars(secretThoughts) },
    { ...CATEGORIES[5], center: spiralPoint(5, 6), stars: clusterStars(wishThoughts) },
]