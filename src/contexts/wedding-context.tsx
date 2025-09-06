"use client";

import { Companion, Gift, Guest } from "@/app/shared/types/guest";
import { createContext, useContext, useState, useCallback, type ReactNode } from "react";

interface CompanionPreferences {
  companionId: number;
  confirmed: boolean;
  drink: boolean;
  eat_meat: boolean;
}

interface WeddingFormData {
  guest: Guest | null;
  companions: Companion[];
  gifts: Gift[];
}

interface WeddingContextType {
  page: number;
  formData: WeddingFormData;
  onNextPage: () => void;
  updateGuest: (guest: Guest) => void;
  addCompanions: (companions: Companion[]) => void;
  updateCompanionPreferences: (preferences: CompanionPreferences) => void;
  updateGifts: (gifts: Gift[]) => void;
}

const WeddingContext = createContext<WeddingContextType | undefined>(undefined);

const initialFormData: WeddingFormData = {
  guest: null,
  companions: [],
  gifts: [],
};

export function WeddingProvider({ children }: { children: ReactNode }) {
  const [formData, setFormData] = useState<WeddingFormData>(initialFormData);
  const [page, setPage] = useState(1);

  const updateGuest = useCallback((guest: Guest) => {
    setFormData((prev) => ({ ...prev, guest }));
  }, []);

  const addCompanions = useCallback((companions: Companion[]) => {
    setFormData((prev) => ({ ...prev, companions }));
  }, []);

  const updateCompanionPreferences = useCallback((preferences: CompanionPreferences) => {
    setFormData((prev) => {
      const updatedCompanions = [...prev.companions];
      const companionIndex = updatedCompanions.findIndex(
        (c) => c.id === preferences.companionId
      );
      if (companionIndex !== -1) {
        updatedCompanions[companionIndex] = {
          ...updatedCompanions[companionIndex],
          ...preferences,
        };
      }
      return { ...prev, companions: updatedCompanions };
    });
  }, []);

  const updateGifts = useCallback((gifts: Gift[]) => {
    setFormData((prev) => ({ ...prev, gifts }));
  }, []);

  const onNextPage = useCallback(() => {
    setPage((prev) => prev + 1);
  }, []);

  return (
    <WeddingContext.Provider
      value={{
        page,
        formData,
        onNextPage,
        updateGuest,
        addCompanions,
        updateCompanionPreferences,
        updateGifts,
      }}
    >
      {children}
    </WeddingContext.Provider>
  );
}

export function useWedding() {
  const context = useContext(WeddingContext);
  if (context === undefined) {
    throw new Error("useWedding must be used within a WeddingProvider");
  }
  return context;
}
