"use client";

import { Suspense } from "react";
import { LoadingSpinner } from "../shared/components/ui/loading-spinner";
import GuestsPageContent from "./guests-page-content";

export default function Page() {
  return (
    <Suspense 
      fallback={
        <main className="z-20 flex items-center justify-center min-h-screen">
          <div className="w-full sm:w-[768px] lg:w-[768px] mx-auto p-8">
            <LoadingSpinner 
              variant="default" 
              size="xl"
              message="Carregando página"
            />
          </div>
        </main>
      }
    >
      <GuestsPageContent />
    </Suspense>
  );
}