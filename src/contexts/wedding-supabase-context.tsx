"use client"

import React, { createContext, useContext, useState, ReactNode } from 'react'
import type { Guest, Companion, Gift } from '@/app/shared/types/guest'

interface WeddingContextType {
  // Guest data
  guest: Guest | null
  setGuest: (guest: Guest | null) => void
  
  // Companions data
  companions: Companion[]
  setCompanions: (companions: Companion[]) => void
  updateCompanion: (companionId: number, updates: Partial<Companion>) => void
  
  // Gifts data
  gifts: Gift[]
  setGifts: (gifts: Gift[]) => void
  addGift: (gift: Omit<Gift, 'id' | 'guest_id' | 'created_at' | 'updated_at'>) => void
  
  // Actions
  clearAll: () => void
}

const WeddingContext = createContext<WeddingContextType | undefined>(undefined)

export function WeddingProvider({ children }: { children: ReactNode }) {
  const [guest, setGuestState] = useState<Guest | null>(null)
  const [companions, setCompanionsState] = useState<Companion[]>([])
  const [gifts, setGiftsState] = useState<Gift[]>([])

  const setGuest = (newGuest: Guest | null) => {
    setGuestState(newGuest)
  }

  const setCompanions = (newCompanions: Companion[]) => {
    setCompanionsState(newCompanions)
  }

  const updateCompanion = (companionId: number, updates: Partial<Companion>) => {
    setCompanionsState(prev => 
      prev.map(companion => 
        companion.id === companionId 
          ? { ...companion, ...updates }
          : companion
      )
    )
  }

  const setGifts = (newGifts: Gift[]) => {
    setGiftsState(newGifts)
  }

  const addGift = (gift: Omit<Gift, 'id' | 'guest_id' | 'created_at' | 'updated_at'>) => {
    if (!guest) return
    
    const newGift: Gift = {
      id: Date.now(), // Temporary ID
      guest_id: guest.id,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      ...gift
    }
    
    setGiftsState(prev => [...prev, newGift])
  }

  const clearAll = () => {
    setGuestState(null)
    setCompanionsState([])
    setGiftsState([])
  }

  return (
    <WeddingContext.Provider value={{
      guest,
      setGuest,
      companions,
      setCompanions,
      updateCompanion,
      gifts,
      setGifts,
      addGift,
      clearAll
    }}>
      {children}
    </WeddingContext.Provider>
  )
}

export function useWeddingSupabase() {
  const context = useContext(WeddingContext)
  if (context === undefined) {
    throw new Error('useWeddingSupabase must be used within a WeddingProvider')
  }
  return context
}
