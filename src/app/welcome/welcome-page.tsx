"use client";

import { useState } from "react";
import Polaroid from "../shared/components/composites/polaroid";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../shared/components/ui/card";
import { CheckCircle, XCircle, ArrowRight } from "lucide-react";
import { Input } from "@/app/shared/components/ui/input";
import { Button } from "@/app/shared/components/ui/button";
import { LoadingSpinner } from "../shared/components/ui/loading-spinner";
import { Guest } from "../shared/types/guest";
import { useWedding } from "@/contexts/wedding-context";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { useGuests } from "../../hooks/use-supabase-guests";

export default function WelcomePage() {
  const router = useRouter();
  const { updateGuest } = useWedding();

  const { guests, loading: guestsLoading } = useGuests();
  const [searchName, setSearchName] = useState("");
  const [searchResult, setSearchResult] = useState<{
    found: boolean;
    guest: Guest | null;
    searchedName: string;
    matchType: "name" | "alias" | null;
  } | null>(null);
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = async () => {
    if (!searchName.trim()) return;
    setIsSearching(true);
    await new Promise((resolve) => setTimeout(resolve, 500));
    const searchTerm = searchName.trim().toLowerCase();
    let foundGuest = guests.find(
      (guest) => guest.name.toLowerCase() === searchTerm
    );
    if (foundGuest) {
      setSearchResult({
        found: true,
        guest: foundGuest,
        searchedName: searchName,
        matchType: "name",
      });
      setIsSearching(false);
      return;
    }

    foundGuest = guests.find((guest) => {
      if (!guest.aliases) return false;
      const aliases = guest.aliases
        .split(",")
        .map((alias) => alias.trim().toLowerCase());
      return aliases.includes(searchTerm);
    });

    if (foundGuest) {
      setSearchResult({
        found: true,
        guest: foundGuest,
        searchedName: searchName,
        matchType: "alias",
      });
    } else {
      setSearchResult({
        found: false,
        guest: null,
        searchedName: searchName,
        matchType: null,
      });
    }

    setIsSearching(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  const handleConfirm = () => {
    if (searchResult?.found && searchResult.guest) {
      updateGuest(searchResult.guest);
      // Navegar para a página de guests com o ID na URL
      router.push(`/guests?guestId=${searchResult.guest.id}`);
    }
  };
  return (
    <Card className="w-full sm:w-[768px] lg:w-[768px] mx-auto flex flex-col justify-center gap-4">
      <CardHeader className="flex flex-col w-full justify-center items-center px-4 sm:px-6">
        <Image
          src="/assets/img/monograma.png"
          alt="Monograma Marcos e Carol"
          width={120}
          height={120}
          className="mx-auto  animate-pulse"
        />
        <CardTitle className="text-xl sm:text-2xl font-bold w-fit break-words uppercase text-center">
          Bem-vindo ao nosso chá dos noivos!
        </CardTitle>
      </CardHeader>
      <CardContent className="px-4 sm:px-6">
        <div className="bg-gradient-to-r from-red-50 to-pink-50 py-4 sm:py-6 px-3 sm:px-4 rounded-2xl border border-red-100 mb-4 sm:mb-6 flex flex-col gap-3 sm:gap-4">
          <p className="text-green-700 text-lg sm:text-xl mb-2 sm:mb-3 font-medium text-center leading-relaxed">
            Você está convidado para a nossa celebração!
          </p>
          <p className="text-green-600 text-base sm:text-lg mx-auto font-medium">
            ✨ Será um prazer celebrar com você ✨
          </p>

          <Polaroid
            src="/assets/img/anel.jpeg"
            alt="Foto do Marcos e da Carol"
            className="mx-auto"
          />
        </div>
        {guestsLoading && (
          <LoadingSpinner
            variant="default"
            size="lg"
            message="Carregando lista de convidados"
            showDots={true}
          />
        )}
        {!guestsLoading && (
          <div className="bg-white p-4 sm:p-6 rounded-2xl border border-gray-200 shadow-sm">
            {!searchResult?.found && (
              <h3 className="text-base sm:text-lg font-semibold text-gray-800 mb-3 sm:mb-4 text-center">
                Confirme sua presença
              </h3>
            )}

            <div className="flex gap-2 mb-3 sm:mb-4 flex-col">
              {!searchResult?.found && (
                <Input
                  placeholder="Digite seu nome"
                  value={searchName}
                  onChange={(e) => setSearchName(e.target.value)}
                  onKeyDown={handleKeyPress}
                  disabled={isSearching || guestsLoading}
                  className="h-10 sm:h-12 text-sm sm:text-base"
                />
              )}
              {!searchResult?.found && (
                <Button
                  onClick={handleSearch}
                  disabled={!searchName.trim() || isSearching || guestsLoading}
                  className="h-10 sm:h-12 text-sm sm:text-base"
                >
                  {isSearching ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                      Verificando...
                    </>
                  ) : (
                    <>
                      Confirmar presença
                      <ArrowRight className="ml-2 sm:ml-3 w-4 h-4 sm:w-6 sm:h-6" />
                    </>
                  )}
                </Button>
              )}
            </div>

            {searchResult && (
              <div className="mt-3 sm:mt-4 p-3 sm:p-4 rounded-lg border">
                {searchResult.found && searchResult.guest ? (
                  <div className="text-center">
                    <>
                      <div className="flex items-center justify-center gap-2 mb-2 sm:mb-3">
                        <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6 text-green-500" />
                        <span className="font-semibold text-green-700 text-sm sm:text-base">
                          Convidado encontrado!
                        </span>
                      </div>

                      <div className="bg-green-50 p-3 sm:p-4 rounded-lg">
                        <div className="font-bold text-green-800 text-base sm:text-lg mb-2">
                          <p className="text-green-700 font-bold text-base sm:text-lg">
                            ✓ Olá, {searchName}! Que alegria ter você conosco!
                          </p>
                        </div>

                        <div className="bg-white p-2 sm:p-3 rounded-md mb-3 border border-green-100">
                          <p className="text-green-600 text-xs sm:text-sm">
                            Sua presença ainda não foi confirmada. Clique abaixo
                            para confirmar sua participação no nosso grande dia!
                          </p>
                        </div>

                        <Button
                          className="mt-2 sm:mt-3 w-full bg-green-600 hover:bg-green-700 h-10 sm:h-12 text-sm sm:text-base"
                          onClick={handleConfirm}
                        >
                          Confirmar presença
                        </Button>
                      </div>
                    </>
                  </div>
                ) : (
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-2 mb-2 sm:mb-3">
                      <XCircle className="w-5 h-5 sm:w-6 sm:h-6 text-red-500" />
                      <span className="font-semibold text-red-700 text-sm sm:text-base">
                        Convidado não encontrado
                      </span>
                    </div>

                    <div className="bg-red-50 p-3 sm:p-4 rounded-lg">
                      <p className="text-red-600 mb-2 sm:mb-3 text-sm sm:text-base">
                        Não encontramos &quot;{searchResult.searchedName}&quot; na lista
                        de convidados.
                      </p>
                      <p className="text-red-500 text-xs sm:text-sm mb-3 sm:mb-4">
                        Verifique a grafia ou tente com um apelido diferente.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )}

            {guestsLoading && (
              <LoadingSpinner
                variant="inline"
                size="md"
                message="Carregando lista de convidados"
                showDots={true}
              />
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
