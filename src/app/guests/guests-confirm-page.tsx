"use client";

import { Card } from "../shared/components/ui/card";
import { Heart, ArrowRight, User, Wine, Utensils } from "lucide-react";
import { Button } from "@/app/shared/components/ui/button";
import { useWedding } from "@/contexts/wedding-context";
import { Checkbox } from "../shared/components/ui/checkbox";
import { Guest } from "../shared/types/guest";
import { useEffect, useState } from "react";
import { useCompanions } from "@/hooks/use-supabase-companions";

interface GuestsConfirmProps {
  guest: Guest | null;
  onNextStep: () => void;
}

export default function GuestsConfirm({ 
  guest, 
  onNextStep, 
}: GuestsConfirmProps) {
  const { formData, addCompanions, updateCompanionPreferences } = useWedding();
  const [isSaving, setIsSaving] = useState(false);
  
  const { companions, updateCompanion } = useCompanions(guest?.id || null);

  useEffect(() => {
    if (companions) {
      addCompanions(companions);
    }
  }, [companions, addCompanions]);

  const handleSaveAndNext = async () => {
    if (!guest?.id) return;
    
    try {
      setIsSaving(true);
      
      // Salvar todas as preferências dos acompanhantes no Supabase
      const savePromises = formData.companions.map(companion => {
        return updateCompanion(companion.id, {
          confirmed: companion.confirmed ?? false,
          drink: companion.drink ?? false,
          eat_meat: companion.eat_meat ?? false,
        });
      });
      
      await Promise.all(savePromises);
      
      // Aguardar um pouco para garantir que o contexto seja completamente atualizado
      await new Promise(resolve => setTimeout(resolve, 200));
      
      
      onNextStep();
    } catch (error) {
      console.error('Erro ao salvar confirmações:', error);
      alert('❌ Erro ao salvar suas confirmações. Tente novamente.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Card className="w-full sm:w-[768px] lg:w-[768px] mx-auto min-h-[600px] p-8 bg-white/95 backdrop-blur-md shadow-2xl border-2 border-white/30 rounded-3xl">
      <div className="text-center mb-8">
        <Heart className="w-16 h-16 text-red-500 mx-auto mb-6 animate-pulse" />
        <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-green-800 to-emerald-700 bg-clip-text text-transparent mb-4">
          Olá, {guest?.name}!
        </h1>
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-2xl border border-blue-100">
          <p className="text-green-700 text-lg font-medium">
            Conte-nos sobre suas preferências e acompanhantes:
          </p>
        </div>
      </div>

      <div className="space-y-6 mb-8">
        <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-2xl p-6 border-2 border-yellow-200">
          <div className="flex items-center mb-4">
            <User className="w-6 h-6 text-green-700 mr-3" />
            <h3 className="text-xl font-bold text-green-900">
              Suas preferências, {guest?.name}:
            </h3>
          </div>

          <div className="space-y-4">
            <div className="flex items-center space-x-4 p-4 rounded-xl bg-white/80 border border-yellow-100">
              <Checkbox
                id="guest-drinks"
                checked={formData.companions.find((c) => c.principal)?.drink ?? false}
                onCheckedChange={(checked) => {
                  const principal = formData.companions.find(
                    (c) => c.principal
                  );
                  if (principal) {
                    updateCompanionPreferences({
                      companionId: principal.id,
                      confirmed: true,
                      drink: !!checked,
                      eat_meat: principal.eat_meat || false,
                    });
                  }
                }}
                className="border-2 border-blue-400 data-[state=checked]:bg-blue-500 data-[state=checked]:border-blue-500 w-6 h-6"
              />
              <Wine className="w-6 h-6 text-blue-600" />
              <label
                htmlFor="guest-drinks"
                className="text-green-800 font-bold text-lg cursor-pointer"
              >
                Bebo álcool
              </label>
            </div>

            <div className="flex items-center space-x-4 p-4 rounded-xl bg-white/80 border border-yellow-100">
              <Checkbox
                id="guest-eat_meat"
                checked={formData.companions.find((c) => c.principal)?.eat_meat ?? false}
                onCheckedChange={(checked) => {
                  const principal = formData.companions.find(
                    (c) => c.principal
                  );
                  if (principal) {
                    updateCompanionPreferences({
                      companionId: principal.id,
                      confirmed: true,
                      eat_meat: !!checked,
                      drink: principal.drink || false,
                    });
                  }
                }}
                className="border-2 border-orange-400 data-[state=checked]:bg-orange-500 data-[state=checked]:border-orange-500 w-6 h-6"
              />
              <Utensils className="w-6 h-6 text-orange-600" />
              <div className="flex-1">
                <label
                  htmlFor="guest-meat"
                  className="text-green-800 font-bold text-lg cursor-pointer"
                >
                  Como carne
                </label>
                <p className="text-green-600 text-sm mt-1">
                  💡 Não se preocupe! Pensaremos em opções vegetarianas deliciosas para quem não come carne
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white/60 rounded-2xl p-6 backdrop-blur-sm border border-white/50">
          <h3 className="text-xl font-bold text-green-900 mb-4 text-center">
            Acompanhantes (opcional):
          </h3>

          <div className="space-y-4">
            {formData.companions
              .filter((x) => x.name !== formData.guest?.name)
              .map((companion) => (
                <div key={companion.id} className="space-y-3">
                  <div className="flex items-center space-x-4 p-4 rounded-xl hover:bg-white/80 transition-all duration-300 border border-green-100 hover:border-green-300 hover:shadow-md">
                    <Checkbox
                      id={`companion-${companion.id}`}
                      checked={companion.confirmed ?? false}
                      onCheckedChange={(checked) =>
                        updateCompanionPreferences({
                          companionId: companion.id,
                          confirmed: !!checked,
                          drink: companion.drink || false,
                          eat_meat: companion.eat_meat || false,
                        })
                      }
                      className="border-2 border-green-400 data-[state=checked]:bg-red-500 data-[state=checked]:border-red-500 w-6 h-6"
                    />
                    <label
                      htmlFor={`companion-${companion.id}`}
                      className="text-green-900 font-semibold cursor-pointer flex-1 text-lg"
                    >
                      {companion.name}
                    </label>
                  </div>

                  {companion.confirmed && (
                    <div className="ml-8 pl-4 border-l-3 border-green-300 space-y-3 bg-green-50/50 p-3 rounded-xl">
                      <div className="flex items-center space-x-3">
                        <Checkbox
                          id={`${companion}-drinks`}
                          checked={companion.drink || false}
                          onCheckedChange={(checked) => {
                            updateCompanionPreferences({
                              companionId: companion.id,
                              confirmed: true,
                              eat_meat: companion.eat_meat || false,
                              drink: !!checked,
                            });
                          }}
                          className="border-2 border-blue-400 data-[state=checked]:bg-blue-500 data-[state=checked]:border-blue-500 w-5 h-5"
                        />
                        <Wine className="w-5 h-5 text-blue-600" />
                        <label
                          htmlFor={`${companion}-drinks`}
                          className="text-green-800 font-medium cursor-pointer"
                        >
                          Bebe álcool
                        </label>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Checkbox
                          id={`${companion}-meat`}
                          checked={companion.eat_meat || false}
                          onCheckedChange={(checked) => {
                            updateCompanionPreferences({
                              companionId: companion.id,
                              confirmed: true,
                              eat_meat: !!checked,
                              drink: companion.drink || false,
                            });
                          }}
                          className="border-2 border-orange-400 data-[state=checked]:bg-orange-500 data-[state=checked]:border-orange-500 w-5 h-5"
                        />
                        <Utensils className="w-5 h-5 text-orange-600" />
                        <div className="flex-1">
                          <label
                            htmlFor={`${companion}-meat`}
                            className="text-green-800 font-medium cursor-pointer"
                          >
                            Come carne
                          </label>
                          <p className="text-green-600 text-xs mt-1">
                            💡 Opções vegetarianas disponíveis
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
          </div>
        </div>
      </div>

      <div className="text-center mb-6">
        <div className="bg-green-50 p-4 rounded-2xl border border-green-200">
          <p className="text-green-700 font-bold text-lg mb-2">
            Total de pessoas: {formData.companions.filter((c) => c.confirmed && !c.principal).length + 1}
          </p>
          <div className="text-sm text-green-600 space-y-1">
            <p>• {formData.guest?.name} (você)</p>
            {formData.companions.filter((c) => c.confirmed && !c.principal).length > 0 && (
              <p>
                • {formData.companions.filter((c) => c.confirmed && !c.principal).length}{" "}
                acompanhante
                {formData.companions.filter((c) => c.confirmed && !c.principal).length !== 1
                  ? "s"
                  : ""}
              </p>
            )}
          </div>
        </div>
        
        {/* Aviso sobre salvamento */}
        <div className="bg-blue-50 p-3 rounded-xl border border-blue-200 mt-4">
          <p className="text-blue-700 text-sm font-medium">
            💾 Ao clicar em &quot;Finalizar Confirmação&quot;, suas preferências serão salvas e você será direcionado para a próxima etapa.
          </p>
        </div>
      </div>

      <Button
        onClick={handleSaveAndNext}
        disabled={isSaving}
        className="w-full bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white py-6 text-xl font-bold rounded-2xl shadow-lg transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
      >
        {isSaving ? "Salvando..." : "Finalizar Confirmação"}
        <ArrowRight className="ml-3 w-6 h-6" />
      </Button>
    </Card>
  );
}
