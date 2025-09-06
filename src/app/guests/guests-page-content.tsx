"use client";

import { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useWedding } from "@/contexts/wedding-context";
import { Guest } from "../shared/types/guest";
import GuestsConfirm from "./guests-confirm-page";
import { LoadingSpinner } from "../shared/components/ui/loading-spinner";
import ConfirmationPage from "./confirmation-page";
import GiftListPage from "./gift-list-page";
import { useGuest } from "../../hooks/use-supabase-guests";

export default function GuestsPageContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const guestIdFromUrl = searchParams.get('guestId');
  
  const { formData, updateGuest } = useWedding();
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [localGuest, setLocalGuest] = useState<Guest | null>(null);
  
  // Buscar guest da URL se necessário
  const { guest: guestFromApi, loadCount, loading } = useGuest(
    guestIdFromUrl ? parseInt(guestIdFromUrl) : null
  );
  
  // Determinar qual guest usar (contexto tem prioridade)
  const currentGuest = formData.guest || localGuest || guestFromApi;
  
  // Efeito para configurar o guest quando vier da URL
  useEffect(() => {
    if (guestIdFromUrl && guestFromApi && !formData.guest) {
      setLocalGuest(guestFromApi);
      updateGuest(guestFromApi);
    }
  }, [guestIdFromUrl, guestFromApi, formData.guest, updateGuest]);
  
  // Efeito para definir a página inicial baseada no guest
  useEffect(() => {
    if (currentGuest) {
      setCurrentPage(1);
    }
  }, [currentGuest]);
  
  const nextPage = () => {
    setCurrentPage(prev => prev + 1);
  };
  
  // Loading state
  if (loading) {
    return (
      <main className="z-20 flex items-center justify-center min-h-screen">
        <div className="w-full sm:w-[768px] lg:w-[768px] mx-auto p-8">
          <LoadingSpinner 
            variant="default" 
            size="xl"
            message="Carregando suas informações"
          />
        </div>
      </main>
    );
  }
  
  if (guestIdFromUrl && !currentGuest && loadCount > 0) {
    return (
      <main className="z-20 flex items-center justify-center min-h-screen">
        <div className="w-full sm:w-[768px] lg:w-[768px] mx-auto p-8">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-red-600 mb-4">Convidado não encontrado</h2>
            <p className="text-gray-600 mb-4">
              Não foi possível encontrar o convidado com ID: {guestIdFromUrl}
            </p>
            <button 
              onClick={() => router.push('/')}
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg"
            >
              Voltar ao início
            </button>
          </div>
        </div>
      </main>
    );
  }

  const renderPage = () => {
    switch (currentPage) {
      case 1:
        return <GuestsConfirm guest={currentGuest} onNextStep={nextPage} />;
      case 2:
        return <ConfirmationPage onNext={nextPage} />
      case 3:
        return <GiftListPage />;
      default:
        return <GuestsConfirm guest={currentGuest} onNextStep={nextPage} />;
    }
  };
  
  return (
    <main className="z-20">
      {renderPage()}
    </main>
  );
}
