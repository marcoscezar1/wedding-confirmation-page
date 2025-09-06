import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import type { Database } from '@/lib/supabase'

type Guest = Database['public']['Tables']['guests']['Row']

export function useGuests() {
  const [guests, setGuests] = useState<Guest[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchGuests()
  }, [])

  async function fetchGuests() {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('guests')
        .select('*')
        .order('name')

      if (error) throw error

      setGuests(data || [])
    } catch (error) {
      console.error('Error fetching guests:', error)
      setError(error instanceof Error ? error.message : 'Unknown error')
    } finally {
      setLoading(false)
    }
  }

  return { guests, loading, error, refetch: fetchGuests }
}

export function useGuest(guestId: number | null) {
  const [guest, setGuest] = useState<Guest | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [loadCount, setLoadCount] = useState(0)

  useEffect(() => {
    if (guestId) {
      fetchGuest(guestId)
    }
  }, [guestId])

  async function fetchGuest(id: number) {
    try {
      setLoading(true)
      setLoadCount(prev => prev + 1)
      
      const { data, error } = await supabase
        .from('guests')
        .select('*')
        .eq('id', id)
        .single()

      if (error) throw error

      setGuest(data)
    } catch (error) {
      console.error('Error fetching guest:', error)
      setError(error instanceof Error ? error.message : 'Unknown error')
      setGuest(null)
    } finally {
      setLoading(false)
    }
  }

  return { guest, loading, error, loadCount, refetch: () => guestId && fetchGuest(guestId) }
}
