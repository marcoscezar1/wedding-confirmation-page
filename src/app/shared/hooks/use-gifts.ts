import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../../../lib/supabase';
import { GiftSuggestion, Gift, CreateGift, GiftStats } from '../types/gift';

export function useGifts() {
  const [giftSuggestions, setGiftSuggestions] = useState<GiftSuggestion[]>([]);
  const [gifts, setGifts] = useState<Gift[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Buscar sugestões de presentes
  const fetchGiftSuggestions = useCallback(async () => {
    try {
      const { data, error } = await supabase
        .from('gift_suggestions')
        .select('*')
        .order('priority', { ascending: false })
        .order('category', { ascending: true })
        .order('name', { ascending: true });

      if (error) throw error;
      setGiftSuggestions(data || []);
      return data || [];
    } catch (err) {
      console.error('Erro ao buscar sugestões de presentes:', err);
      setError(err instanceof Error ? err.message : 'Erro ao buscar sugestões de presentes');
      return [];
    }
  }, []);

  // Buscar presentes dados por um convidado específico
  const fetchGuestGifts = useCallback(async (guestId: number) => {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('guest_gifts')
        .select(`
          *,
          gift_suggestion:gift_suggestions(*)
        `)
        .eq('guest_id', guestId)
        .order('created_at', { ascending: false });

      if (error) {
        throw error
      }
      
      setGifts(data || []);
      return data || [];
    } catch (err) {
      console.error('❌ Erro ao buscar presentes do convidado:', err)
      setError(err instanceof Error ? err.message : 'Erro ao buscar presentes do convidado');
      return [];
    } finally {
      setLoading(false)
    }
  }, []);

  // Adicionar um novo presente
  const addGift = useCallback(async (giftData: CreateGift): Promise<Gift | null> => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('guest_gifts')
        .insert([giftData])
        .select(`
          *,
          gift_suggestion:gift_suggestions(*)
        `)
        .single();

      if (error) throw error;

      // Atualizar a lista local
      setGifts(prev => [data, ...prev]);
      return data;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao adicionar presente');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  // Buscar todos os presentes dados (para administração)
  const fetchAllGifts = useCallback(async () => {
    try {
      const { data, error } = await supabase
        .from('guest_gifts')
        .select(`
          *,
          guest:guests(name),
          gift_suggestion:gift_suggestions(*)
        `)
        .order('created_at', { ascending: false });

      if (error) throw error;
      return data || [];
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao buscar todos os presentes');
      return [];
    }
  }, []);

  // Estatísticas dos presentes
  const getGiftStats = async (): Promise<GiftStats | null> => {
    try {
      // Total em PIX
      const { data: pixTotal, error: pixError } = await supabase
        .from('guest_gifts')
        .select('pix_value')
        .eq('gift_type', 'PIX');

      if (pixError) throw pixError;

      const totalPix = pixTotal?.reduce((sum, gift) => sum + (gift.pix_value || 0), 0) || 0;

      // Contagem por tipo
      const { data: giftCounts, error: countError } = await supabase
        .from('guest_gifts')
        .select('gift_type');

      if (countError) throw countError;

      const counts = giftCounts?.reduce((acc, gift) => {
        acc[gift.gift_type] = (acc[gift.gift_type] || 0) + 1;
        return acc;
      }, {} as Record<string, number>) || {};

      return {
        totalPix,
        totalGifts: giftCounts?.length || 0,
        pixCount: counts.PIX || 0,
        itemCount: counts.GIFT_ITEM || 0,
        customCount: counts.CUSTOM || 0,
      };
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao calcular estatísticas');
      return null;
    }
  };

  useEffect(() => {
    const loadInitialData = async () => {
      setLoading(true);
      try {
        await fetchGiftSuggestions();
      } catch (error) {
        console.error('Erro ao carregar dados iniciais:', error);
      } finally {
        setLoading(false);
      }
    };

    loadInitialData();
  }, [fetchGiftSuggestions]);

  return {
    // Data
    giftSuggestions,
    gifts,
    loading,
    error,
    
    // Methods
    fetchGiftSuggestions,
    fetchGuestGifts,
    addGift,
    fetchAllGifts,
    getGiftStats,
  };
}

// Hook específico para um convidado
export function useGuestGifts(guestId: number | null) {
  const [gifts, setGifts] = useState<Gift[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchGifts = useCallback(async () => {
    if (!guestId) return;
    
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('guest_gifts')
        .select(`
          *,
          gift_suggestion:gift_suggestions(*)
        `)
        .eq('guest_id', guestId)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setGifts(data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao buscar presentes');
    } finally {
      setLoading(false);
    }
  }, [guestId]);

  useEffect(() => {
    if (guestId) {
      fetchGifts();
    }
  }, [guestId, fetchGifts]);

  return {
    gifts,
    loading,
    error,
    refetch: fetchGifts,
  };
}
