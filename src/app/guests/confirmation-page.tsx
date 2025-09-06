"use client";
import { useWedding } from "@/contexts/wedding-context";
import { Heart, Gift, Wine, Utensils, Sparkles } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../shared/components/ui/card";
import { Button } from "../shared/components/ui/button";

interface ConfirmationPageProps {
  onNext: () => void;
}

export default function ConfirmationPage({ onNext }: ConfirmationPageProps) {
  const { formData } = useWedding();

  const confirmedCompanions = formData.companions.filter(
    (companion) => companion.confirmed && !companion.principal
  );

  const principalCompanion = formData.companions.find(x => x.principal);

  // Debug: verificar dados do contexto
  console.log('🔍 FormData completo:', formData);
  console.log('🔍 Companions:', formData.companions);
  console.log('🔍 Principal companion:', principalCompanion);
  console.log('🔍 Principal drink:', principalCompanion?.drink, typeof principalCompanion?.drink);
  console.log('🔍 Principal eat_meat:', principalCompanion?.eat_meat, typeof principalCompanion?.eat_meat);
  console.log('🔍 Confirmed companions:', confirmedCompanions);

  return (
    <Card className="w-full sm:w-[768px] lg:w-[768px] mx-auto flex flex-col justify-center gap-4 p-8">
      <CardHeader className="flex flex-col w-full justify-center items-center px-4 sm:px-6">
        <div className="relative h-[60px] mb-6">
          <Heart className="w-16 h-16 sm:w-20 sm:h-20 text-red-500 mx-auto mb-4 animate-pulse absolute top-[15px] left-1/2 transform -translate-x-1/2 -translate-y-2" />

          <Sparkles
            className="absolute top-0 left-[calc(50%-8px)] transform text-yellow-400 animate-bounce"
            size={16}
          />
        </div>
        <CardTitle className="text-xl sm:text-2xl font-bold w-fit break-words text-center">
          Sua confirmação foi recebida com sucesso!
        </CardTitle>
        <CardDescription className="text-base text-primary">
          {formData.guest?.name}, obrigado por confirmar sua presença nesse dia
          tão especial!
        </CardDescription>
      </CardHeader>
      <CardContent className="px-4 sm:px-6">
        <div className="bg-gradient-to-r from-red-50 to-pink-50 py-4 sm:py-6 px-3 sm:px-4 rounded-2xl border border-red-100 mb-4 sm:mb-6 flex flex-col gap-3 sm:gap-4">
          <div className="bg-red-50/90 backdrop-blur-sm p-6 rounded-xl mb-6 border border-red-200">
            <p className="text-green-800 font-bold mb-4 text-lg">
              Suas preferências:
            </p>
            <div className="bg-white/80 p-4 rounded-xl border border-red-100">
              <div className="flex items-center justify-center mb-2">
                <Heart className="w-5 h-5 text-red-400 mr-3" />
                <span className="text-green-700 font-bold text-lg">
                  {formData.guest?.name}
                </span>
              </div>
              <div className="flex justify-center space-x-4 text-sm">
                <span className="flex items-center text-blue-600 font-medium bg-blue-50 px-3 py-1 rounded-lg">
                  <Wine className="w-4 h-4 mr-1" />
                  {principalCompanion?.drink === true ? "Bebe" : "Não bebe"}
                </span>
                <span className="flex items-center text-orange-600 font-medium bg-orange-50 px-3 py-1 rounded-lg">
                  <Utensils className="w-4 h-4 mr-1" />
                  {principalCompanion?.eat_meat === true ? "Come carne" : "Não come carne"}
                </span>
              </div>
            </div>
          </div>

          {confirmedCompanions.length > 0 && (
            <div className="bg-green-50/90 backdrop-blur-sm p-6 rounded-xl mb-8 border border-green-200">
              <p className="text-green-800 font-bold mb-4 text-lg">
                Acompanhantes confirmados:
              </p>
              <div className="grid grid-cols-1 gap-3">
                {confirmedCompanions.map((companion, index) => (
                  <div key={companion.id || index} className="bg-white/70 p-3 rounded-lg">
                    <div className="flex items-center justify-center mb-2">
                      <Heart className="w-4 h-4 text-red-400 mr-3" />
                      <span className="text-green-700 font-medium">
                        {companion.name}
                      </span>
                    </div>
                    <div className="flex justify-center space-x-4 text-xs">
                      <span className="flex items-center text-blue-600">
                        <Wine className="w-3 h-3 mr-1" />
                        {companion.drink === true ? "Bebe" : "Não bebe"}
                      </span>

                      <span className="flex items-center text-orange-600">
                        <Utensils className="w-3 h-3 mr-1" />
                        {companion.eat_meat === true ? "Come carne" : "Não come carne"}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="bg-yellow-50/90 backdrop-blur-sm px-8 py-6 flex flex-col rounded-xl mb-8 border border-yellow-200">
            <Gift className="w-12 h-12 text-yellow-600 mx-auto mb-2" />
            <p className="text-green-800 text-lg mb-4">
              <strong>Sua presença já é o nosso maior presente!</strong>
            </p>
            <p className="text-green-700 text-base">
              Sabemos que você já está fazendo um esforço para estar conosco
              neste dia especial, e isso significa o mundo para nós.
            </p>
            <p className="text-green-600 text-sm mb-3">
              Se você quiser contribuir de alguma forma para nossa nova jornada,
              preparamos uma lista com algumas sugestões. Mas lembre-se: não há
              nenhuma obrigação! ❤️
            </p>
            <Button
              onClick={onNext}
              className="w-full mx-auto bg-yellow-500 hover:bg-yellow-600 text-white py-4 text-lg font-semibold rounded-xl shadow-lg"
            >
              <Gift className="mr-2 w-5 h-5" />
              Ver Lista de Presentes
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
