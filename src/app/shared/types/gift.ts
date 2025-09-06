// Tipos unificados para presentes

export interface GiftSuggestion {
  id: number;
  name: string;
  description: string | null;
  price_range: string | null;
  category: string | null;
  image_url: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Gift {
  id: number;
  guest_id: number;
  gift_type: 'PIX' | 'GIFT_ITEM' | 'CUSTOM';
  
  // Para PIX
  pix_value?: number | null;
  pix_message?: string | null;
  
  // Para itens da lista
  gift_suggestion_id?: number | null;
  gift_suggestion?: GiftSuggestion; // Relação populada
  
  // Para presentes customizados
  custom_gift_name?: string | null;
  custom_gift_description?: string | null;
  purchase_location?: string | null;
  
  // Metadados
  given_at: string;
  notes?: string | null;
  created_at: string;
  updated_at: string;
}

// Tipos para criação de novos presentes
export interface CreateGiftPix {
  guest_id: number;
  gift_type: 'PIX';
  pix_value: number;
  pix_message?: string;
  notes?: string;
}

export interface CreateGiftItem {
  guest_id: number;
  gift_type: 'GIFT_ITEM';
  gift_suggestion_id: number;
  purchase_location?: string;
  notes?: string;
}

export interface CreateGiftCustom {
  guest_id: number;
  gift_type: 'CUSTOM';
  custom_gift_name: string;
  custom_gift_description?: string;
  purchase_location?: string;
  notes?: string;
}

export type CreateGift = CreateGiftPix | CreateGiftItem | CreateGiftCustom;

// Valores PIX pré-definidos
export interface PixValue {
  value: number;
  message: string;
  emoji: string;
}

// Estatísticas de presentes
export interface GiftStats {
  totalPix: number;
  totalGifts: number;
  pixCount: number;
  itemCount: number;
  customCount: number;
}
