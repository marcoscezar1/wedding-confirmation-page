import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import type { Database } from '@/lib/supabase'

type Companion = Database['public']['Tables']['companions']['Row']

export function useCompanions(guestId: number | null) {
  const [companions, setCompanions] = useState<Companion[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (guestId) {
      fetchCompanions(guestId)
    }
  }, [guestId])

  async function fetchCompanions(id: number) {
    try {
      setLoading(true)
      
      const { data, error } = await supabase
        .from('companions')
        .select('*')
        .eq('guest_id', id)
        .order('principal', { ascending: false })
        .order('name')

      if (error) throw error

      setCompanions(data || [])
    } catch (error) {
      console.error('Error fetching companions:', error)
      setError(error instanceof Error ? error.message : 'Unknown error')
    } finally {
      setLoading(false)
    }
  }

  async function updateCompanion(companionId: number, updates: Partial<Companion>) {
    try {
      const { error } = await supabase
        .from('companions')
        .update(updates)
        .eq('id', companionId)

      if (error) throw error

      // Atualizar estado local
      setCompanions(prev => 
        prev.map(companion => 
          companion.id === companionId 
            ? { ...companion, ...updates }
            : companion
        )
      )
    } catch (error) {
      console.error('Error updating companion:', error)
      throw error
    }
  }

  return { 
    companions, 
    loading, 
    error, 
    updateCompanion,
    refetch: () => guestId && fetchCompanions(guestId) 
  }
}
