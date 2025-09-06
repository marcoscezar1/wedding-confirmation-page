"use client"

import { useState, useEffect } from "react"
import { Heart, Gift, ShoppingCart, Check } from "lucide-react"
import { useWedding } from "@/contexts/wedding-context"
import { useGifts } from "../shared/hooks/use-gifts"
import { Card } from "../shared/components/ui/card"
import { Input } from "../shared/components/ui/input"
import { Button } from "../shared/components/ui/button"
import { CreateGift, PixValue, GiftSuggestion, Gift as GiftType } from "../shared/types/gift"

// Valores PIX com mensagens mais engraçadas
const pixValues: PixValue[] = [
  { value: 50, message: "Pro café da manhã (que vai virar almoço) ☕😴", emoji: "☕" },
  { value: 100, message: "Pra pizza quando brigarem pela primeira vez 🍕💔", emoji: "🍕" },
  { value: 150, message: "Pro primeiro móvel que vão montar juntos (boa sorte!) 🔨😅", emoji: "🔨" },
  { value: 200, message: "Pra quando descobrirem que casamento é caro! 💸🤣", emoji: "💸" },
  { value: 300, message: "Pro fundo de emergência das sogras 👵💰", emoji: "👵" },
  { value: 500, message: "Pra lua de mel ou conta de luz (vida real né) ⚡", emoji: "⚡" },
]

export default function GiftListPage() {
  const { formData } = useWedding()
  const { giftSuggestions, gifts, loading, addGift, fetchGuestGifts, fetchAllGifts } = useGifts()
  
  const [selectedPixValue, setSelectedPixValue] = useState<number | null>(null)
  const [customValue, setCustomValue] = useState("")
  const [purchaseLocation, setPurchaseLocation] = useState("")
  const [customGiftName, setCustomGiftName] = useState("")
  const [customGiftDescription, setCustomGiftDescription] = useState("")
  const [allGivenGifts, setAllGivenGifts] = useState<GiftType[]>([]) // Presentes já dados por todos
  const [availableGiftSuggestions, setAvailableGiftSuggestions] = useState<GiftSuggestion[]>([]) // Presentes ainda disponíveis
  const [notification, setNotification] = useState<{
    show: boolean;
    message: string;
    type: 'success' | 'error';
  }>({ show: false, message: '', type: 'success' })

  // Função para mostrar notificação
  const showNotification = (message: string, type: 'success' | 'error' = 'success') => {
    setNotification({ show: true, message, type });
    setTimeout(() => {
      setNotification({ show: false, message: '', type: 'success' });
    }, 4000);
  };

  // Buscar presentes do convidado quando o componente carrega
  useEffect(() => {
    if (formData.guest?.id) {
      // Forçar a busca dos presentes
      const loadGifts = async () => {
        try {
          await fetchGuestGifts(formData.guest!.id)
        } catch (error) {
          console.error('❌ Erro ao buscar presentes:', error)
        }
      }
      
      loadGifts()
    }
  }, [formData.guest?.id, fetchGuestGifts])

  // Buscar todos os presentes dados e filtrar sugestões disponíveis
  useEffect(() => {
    const loadAllGiftsAndFilterSuggestions = async () => {
      try {
        // Buscar todos os presentes já dados
        const allGifts = await fetchAllGifts()
        setAllGivenGifts(allGifts)

        // Filtrar sugestões que ainda não foram escolhidas
        const chosenGiftIds = new Set(
          allGifts
            .filter(gift => gift.gift_type === 'GIFT_ITEM' && gift.gift_suggestion_id)
            .map(gift => gift.gift_suggestion_id)
        )

        const available = giftSuggestions.filter(suggestion => !chosenGiftIds.has(suggestion.id))
        setAvailableGiftSuggestions(available)
      } catch (error) {
        console.error('❌ Erro ao carregar presentes:', error)
      }
    }

    if (giftSuggestions.length > 0) {
      loadAllGiftsAndFilterSuggestions()
    }
  }, [giftSuggestions, fetchAllGifts])

  const handlePixValueSelect = (value: number) => {
    setSelectedPixValue(value)
  }

  const handleCustomPixValue = () => {
    const value = Number.parseFloat(customValue)
    if (!isNaN(value) && value > 0) {
      setSelectedPixValue(value)
    }
  }

  const handlePixGift = async () => {
    if (!selectedPixValue || !formData.guest?.id) return

    const pixMessage = pixValues.find(p => p.value === selectedPixValue)?.message || 
                      `Contribuição de R$ ${selectedPixValue}`

    const giftData: CreateGift = {
      guest_id: formData.guest.id,
      gift_type: 'PIX',
      pix_value: selectedPixValue,
      pix_message: pixMessage,
    }

    const result = await addGift(giftData)
    if (result) {
      setSelectedPixValue(null)
      setCustomValue("")
      showNotification("PIX confirmado! Obrigado pela contribuição! 💕", 'success')
      
      // Recarregar os presentes do usuário
      fetchGuestGifts(formData.guest.id)
    } else {
      showNotification("Erro ao confirmar PIX. Tente novamente.", 'error')
    }
  }

  const handleGiftItemSelect = async (giftId: number) => {
    if (!formData.guest?.id) return

    const giftData: CreateGift = {
      guest_id: formData.guest.id,
      gift_type: 'GIFT_ITEM',
      gift_suggestion_id: giftId,
      purchase_location: purchaseLocation || "Não informado",
    }

    const result = await addGift(giftData)
    if (result) {
      // Remover o presente da lista de disponíveis
      setAvailableGiftSuggestions(prev => prev.filter(g => g.id !== giftId))
      setPurchaseLocation("")
      showNotification("Presente confirmado! Obrigado! 🎁", 'success')
      
      // Recarregar os presentes do usuário
      fetchGuestGifts(formData.guest.id)
    } else {
      showNotification("Erro ao confirmar presente. Tente novamente.", 'error')
    }
  }

  const handleCustomGift = async () => {
    if (!customGiftName.trim() || !formData.guest?.id) return

    const giftData: CreateGift = {
      guest_id: formData.guest.id,
      gift_type: 'CUSTOM',
      custom_gift_name: customGiftName,
      custom_gift_description: customGiftDescription,
      purchase_location: purchaseLocation || "Não informado",
    }

    const result = await addGift(giftData)
    if (result) {
      setCustomGiftName("")
      setCustomGiftDescription("")
      setPurchaseLocation("")
      showNotification("Presente personalizado confirmado! Obrigado! 💝", 'success')
      
      // Recarregar os presentes do usuário
      fetchGuestGifts(formData.guest.id)
    } else {
      showNotification("Erro ao confirmar presente personalizado. Tente novamente.", 'error')
    }
  }

  return (
    <>
      {/* Notification */}
      {notification.show && (
        <div className={`fixed top-4 right-4 z-50 max-w-md transform transition-all duration-500 ease-out ${
          notification.type === 'success'
            ? 'bg-gradient-to-r from-green-400 to-emerald-500'
            : 'bg-gradient-to-r from-red-400 to-red-600'
        } text-white p-4 rounded-2xl shadow-2xl border-l-4 ${
          notification.type === 'success' ? 'border-green-600' : 'border-red-700'
        } animate-slide-in backdrop-blur-sm`}>
          <div className="flex items-start space-x-3">
            <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
              notification.type === 'success' ? 'bg-green-600' : 'bg-red-700'
            }`}>
              <span className="text-lg font-bold">
                {notification.type === 'success' ? '✓' : '✕'}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-sm leading-tight">{notification.message}</p>
              <div className={`mt-2 h-1 rounded-full ${
                notification.type === 'success' ? 'bg-green-300' : 'bg-red-300'
              } animate-pulse`}></div>
            </div>
          </div>
        </div>
      )}

      <Card className="w-full sm:w-[768px] lg:w-[768px] mx-auto min-h-[700px] p-8 bg-white/95 backdrop-blur-md shadow-2xl border-2 border-white/30 rounded-3xl">
      <div className="text-center mb-8">
        <Gift className="w-20 h-20 text-yellow-500 mx-auto mb-6 animate-bounce" />
        <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-green-800 to-emerald-700 bg-clip-text text-transparent mb-4">
          Lista de Presentes
        </h1>
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-2xl border border-purple-100 mb-4">
          <p className="text-green-700 text-lg font-bold mb-2">
            Algumas sugestões para quem deseja contribuir com nossa jornada juntos
          </p>
          <div className="flex items-center justify-center space-x-3">
            <span className="text-2xl font-bold bg-gradient-to-r from-green-800 to-emerald-700 bg-clip-text text-transparent">
              MARCOS
            </span>
            <Heart className="text-red-500 animate-pulse" size={20} />
            <span className="text-2xl font-bold bg-gradient-to-r from-green-800 to-emerald-700 bg-clip-text text-transparent">
              CAROL
            </span>
          </div>
        </div>
        <p className="text-green-600 text-sm italic font-medium">
          Lembrando: sua presença já é o presente mais importante! 💕
        </p>
      </div>

      <div className="space-y-6 mb-8">
        {/* PIX Option */}
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-2xl border border-green-200">
          <h3 className="text-green-900 font-bold text-2xl mb-4 flex items-center justify-center">
            💰 PIX - Contribuição Livre
          </h3>
          <p className="text-green-700 text-base mb-4 text-center font-medium">
            A forma mais prática! Que tal uma ajudinha para o Marcos & Carol começarem a vida juntos? 😄
          </p>

          <div className="grid grid-cols-2 gap-3 mb-4">
            {pixValues.map((pix) => (
              <button
                key={pix.value}
                onClick={() => handlePixValueSelect(pix.value)}
                className={`p-4 rounded-xl border text-center hover:shadow-md transition-all duration-300 ${
                  selectedPixValue === pix.value
                    ? "bg-green-200 border-green-400"
                    : "bg-white/90 border-green-100 hover:bg-green-50"
                }`}
              >
                <p className="text-green-900 font-bold text-xl">
                  {pix.emoji} R$ {pix.value}
                </p>
                <p className="text-green-600 text-xs font-medium">{pix.message}</p>
              </button>
            ))}
          </div>

          <div className="bg-white/90 p-4 rounded-xl border border-green-100 mb-4">
            <p className="text-green-800 font-bold mb-2 text-center">Ou outro valor que desejar:</p>
            <div className="flex space-x-2">
              <Input
                type="number"
                placeholder="Digite o valor"
                value={customValue}
                onChange={(e) => setCustomValue(e.target.value)}
                className="text-sm lg:text-base sm:text-xl font-bold text-green-900 rounded-xl"
              />
              <Button
                onClick={handleCustomPixValue}
                className="bg-green-500 hover:bg-green-600 text-white px-6 rounded-xl"
              >
                Confirmar
              </Button>
            </div>
          </div>

          {selectedPixValue && (
            <div className="bg-gradient-to-r from-green-100 to-emerald-100 p-4 rounded-xl border border-green-300 mb-4">
              <p className="text-green-800 text-lg font-bold text-center mb-3">
                💰 Valor selecionado: R$ {selectedPixValue}
              </p>
              <Button
                onClick={handlePixGift}
                disabled={loading}
                className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white py-3 text-lg font-bold rounded-xl transform hover:scale-105 transition-all duration-300"
              >
                {loading ? "Salvando..." : "Confirmar PIX"}
              </Button>
            </div>
          )}

          <div className="bg-gradient-to-r from-yellow-100 to-orange-100 p-4 rounded-xl border border-yellow-200">
            <p className="text-green-800 text-base text-center font-bold">
              PIX: marcos.carol.casamento@gmail.com
            </p>
          </div>
        </div>

        {/* Store Links */}
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-2xl border border-purple-200">
          <h3 className="text-green-900 font-bold text-2xl mb-4 flex items-center justify-center">
            🛒 Listas nas Lojas Online
          </h3>
          <p className="text-green-700 text-base mb-4 text-center font-medium">
            Prefere comprar direto nas lojas? Temos listas prontas para facilitar! 🛍️
          </p>

          <div className="space-y-3">
            <Button
              className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white py-4 text-lg font-bold rounded-xl transform hover:scale-105 transition-all duration-300"
              onClick={() => window.open("https://www.amazon.com.br/hz/wishlist/ls/166GD7AKUV4KQ/ref=nav_wishlist_lists_2", "_blank")}
            >
              🛒 Lista na Amazon
            </Button>
            <Button
              className="w-full bg-gradient-to-r from-yellow-800 to-yellow-500 hover:from-yellow-900 hover:to-yellow-600 text-white py-4 text-lg font-bold rounded-xl transform hover:scale-105 transition-all duration-300"
              onClick={() => window.open("https://www.mercadolivre.com.br/presentes/carol-e-marcos-q2myb", "_blank")}
            >
              🛍️ Lista no Mercado Livre
            </Button>
          </div>
        </div>

        {/* Lista de Presentes do Supabase */}
        <div className="bg-white/90 p-6 rounded-2xl border border-gray-200">
          <h3 className="text-green-900 font-bold text-2xl mb-4 flex items-center justify-center">
            📋 Lista Completa do Marcos & Carol
          </h3>
          <p className="text-green-700 text-base mb-4 text-center font-medium">
            Escolha um item da nossa lista ou adicione seu próprio presente:
          </p>

          {loading ? (
            <div className="text-center py-8">
              <p className="text-green-600">Carregando presentes...</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 gap-3 max-h-64 overflow-y-auto mb-4">
                {availableGiftSuggestions.length > 0 ? (
                  availableGiftSuggestions.map((gift: GiftSuggestion, index) => (
                    <div
                      key={gift.id}
                      className="flex items-center space-x-4 p-4 rounded-xl bg-white/90 hover:bg-white transition-all duration-300 border border-green-100 shadow-sm hover:shadow-md"
                    >
                      <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-full flex items-center justify-center font-bold text-lg">
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        <h4 className="text-green-900 font-bold text-lg">{gift.name}</h4>
                        {gift.category && (
                          <span className="inline-block bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full mt-1">
                            {gift.category}
                          </span>
                        )}
                      </div>
                      <Button
                        onClick={() => handleGiftItemSelect(gift.id)}
                        disabled={loading}
                        className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white px-4 py-2 rounded-xl"
                      >
                        <ShoppingCart className="w-4 h-4 mr-2" />
                        Escolher
                      </Button>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8">
                    <p className="text-green-600 text-lg font-bold">🎉 Todos os presentes da lista já foram escolhidos!</p>
                    <p className="text-green-500 text-sm mt-2">Que tal uma contribuição PIX ou um presente personalizado?</p>
                  </div>
                )}
              </div>

              {/* Seção de Presente Personalizado */}
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-xl border border-purple-200">
                <h4 className="text-green-900 font-bold text-lg mb-3 text-center">
                  🎁 Presente Personalizado
                </h4>
                <div className="space-y-3">
                  <Input
                    type="text"
                    placeholder="Nome do presente"
                    value={customGiftName}
                    onChange={(e) => setCustomGiftName(e.target.value)}
                    className="w-full font-medium rounded-xl"
                  />
                  <Button
                    onClick={handleCustomGift}
                    disabled={loading || !customGiftName.trim()}
                    className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white py-3 text-lg font-bold rounded-xl transform hover:scale-105 transition-all duration-300"
                  >
                    {loading ? "Salvando..." : "Adicionar Presente Personalizado"}
                  </Button>
                </div>
              </div>

            </>
          )}
        </div>
      </div>

      {/* Resumo dos presentes salvos */}
      {gifts.length > 0 && (
        <div className="bg-gradient-to-r from-green-100 to-emerald-100 p-6 rounded-2xl border border-green-300 mt-6 shadow-lg">
          <h3 className="text-green-900 font-bold text-xl mb-4 text-center flex items-center justify-center">
            🎉 Seus presentes confirmados:
          </h3>
          <div className="space-y-3">
            {gifts.map((gift: GiftType, index: number) => (
              <div key={gift.id} className="flex items-center justify-between bg-white/70 p-4 rounded-xl shadow-sm border border-green-200 hover:shadow-md transition-all duration-300">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-full flex items-center justify-center font-bold text-sm">
                    {index + 1}
                  </div>
                  <Check className="w-5 h-5 text-green-600" />
                  <div className="flex-1">
                    <p className="text-green-700 font-medium">
                      {gift.gift_type === "PIX" && `💰 PIX: R$ ${gift.pix_value}`}
                      {gift.gift_type === "GIFT_ITEM" && gift.gift_suggestion && 
                        `🎁 ${gift.gift_suggestion.name}`}
                      {gift.gift_type === "CUSTOM" && 
                        `🎁 ${gift.custom_gift_name}`}
                    </p>
                    {gift.created_at && (
                      <p className="text-green-600 text-xs mt-1">
                        Confirmado em: {new Date(gift.created_at).toLocaleString('pt-BR')}
                      </p>
                    )}
                  </div>
                </div>
                <span className="text-green-600 text-xs bg-green-100 px-2 py-1 rounded-full">
                  Confirmado
                </span>
              </div>
            ))}
          </div>
          
          <div className="mt-6 text-center bg-white/50 p-4 rounded-xl">
            <p className="text-green-600 text-sm italic font-medium">
              Obrigado por fazer parte da nossa história! ❤️
            </p>
            <p className="text-green-500 text-xs mt-2">
              Total de presentes confirmados: {gifts.length}
            </p>
          </div>
        </div>
      )}
    </Card>
    </>
  )
}
