import { CONSTELLATIONS } from '../../data/constellations'
import ConstellationCluster from './ConstellationCluster'

// Simple seeded random using the thought id
function seededRandom(seed) {
    let hash = 0
    for (let i = 0; i < seed.length; i++) {
        hash = seed.charCodeAt(i) + ((hash << 5) - hash)
    }
    return (hash & 0x7fffffff) / 0x7fffffff
}

export default function ConstellationSystem({ onStarClick, thoughts }) {
    // Merge real thoughts from DB into the right constellation
    const enriched = CONSTELLATIONS.map(constellation => {
        const realStars = thoughts
            .filter(t => t.category === constellation.id)
            .map(t => ({
                // Use id as seed — same id always = same position
                x: (seededRandom(t.id) - 0.5) * 18,
                y: (seededRandom(t.id + 'y') - 0.5) * 18,
                z: (seededRandom(t.id + 'z') - 0.5) * 18,
                thought: t.thought,
                author: t.author,
                createdAt: new Date(t.created_at).toLocaleDateString(),
                id: t.id,
                // Mark as new if submitted in last 10 seconds
                isNew: Date.now() - new Date(t.created_at).getTime() < 10000,
            }))

        return {
            ...constellation,
            // Combine placeholder stars + real stars from DB
            stars: [...constellation.stars, ...realStars],
        }
    })

    return (
        <group>
            {enriched.map((constellation) => (
                <ConstellationCluster
                    key={constellation.id}
                    data={constellation}
                    onStarClick={onStarClick}
                />
            ))}
        </group>
    )
}