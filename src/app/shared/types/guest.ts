// Tipos compatíveis com Supabase Database
import type { Database } from '@/lib/supabase'

// Re-exportando os tipos do Supabase para manter compatibilidade
export type Guest = Database['public']['Tables']['guests']['Row'] & {
  companions?: Companion[]
  gifts?: Gift[]
}

export type Companion = Database['public']['Tables']['companions']['Row']

export type Gift = Database['public']['Tables']['gifts']['Row']

// Tipos para inserção
export type GuestInsert = Database['public']['Tables']['guests']['Insert']
export type CompanionInsert = Database['public']['Tables']['companions']['Insert']
export type GiftInsert = Database['public']['Tables']['gifts']['Insert']

// Tipos para atualização
export type GuestUpdate = Database['public']['Tables']['guests']['Update']
export type CompanionUpdate = Database['public']['Tables']['companions']['Update']
export type GiftUpdate = Database['public']['Tables']['gifts']['Update']

// Tipos legados para compatibilidade (serão removidos gradualmente)
export interface LegacyGuest {
  id: number;
  name: string;
  email: string;
  phone?: string;
  aliases?: string;
  companions: LegacyCompanion[];
  gifts: LegacyGift[];
  createdAt: Date;
  updatedAt: Date;
  isConfirmed?: boolean;
}

export interface LegacyCompanion {
  id: number;
  name: string;
  guestId: number;
  principal: boolean;
  confirmed?: boolean;
  guest?: LegacyGuest;
  drink: boolean;
  eatMeat: boolean;
  createdAt: Date;
}

// Legacy types - DEPRECATED: Use gift.ts instead
export interface LegacyGift {
  id: number;
  itemNumber: number;
  buyLocation: string;
  type: string;
  value: string;
  guestId: number;
  guest?: Guest;
  createdAt: Date;
}

export interface GiftOption {
  id: number;
  itemNumber: number;
  name: string;
  description: string;
}

// DTOs para criação/atualização
export interface CreateGuestDto {
  name: string;
  email: string;
  phone?: string;
  aliases?: string;
}

export interface CreateCompanionDto {
  name: string;
  guestId: number;
  principal?: boolean;
  drink?: boolean;
  eatMeat?: boolean;
}

// Filtros e queries
export interface GuestFilters {
  search?: string;
  hasCompanions?: boolean;
  hasGifts?: boolean;
  page?: number;
  limit?: number;
}

export interface GuestStats {
  totalGuests: number;
  totalCompanions: number;
  totalGifts: number;
  averageCompanionsPerGuest: number;
  guestsWithDrinkPreference: number;
  guestsWithMeatPreference: number;
}
