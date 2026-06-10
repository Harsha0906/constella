import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

export function useThoughts() {
    const [thoughts, setThoughts] = useState([])
    const [loading, setLoading] = useState(true)

    // Fetch all thoughts on load
    useEffect(() => {
        fetchThoughts()

        // Realtime subscription
        const channel = supabase
            .channel('thoughts-channel')
            .on(
                'postgres_changes',
                { event: 'INSERT', schema: 'public', table: 'thoughts' },
                (payload) => {
                    // New thought arrived — add it to state
                    setThoughts(prev => [...prev, payload.new])
                }
            )
            .subscribe()

        return () => supabase.removeChannel(channel)
    }, [])

    async function fetchThoughts() {
        setLoading(true)
        const { data, error } = await supabase
            .from('thoughts')
            .select('*')
            .order('created_at', { ascending: true })

        if (!error) setThoughts(data)
        setLoading(false)
    }

    async function addThought(newThought) {
        const { data, error } = await supabase
            .from('thoughts')
            .insert([{
                thought: newThought.thought,
                author: newThought.author || 'Anonymous',
                category: newThought.category,
            }])
            .select()
            .single()

        if (error) {
            console.error('Insert error:', error)
            return null
        }
        return data
    }

    return { thoughts, loading, addThought }
}