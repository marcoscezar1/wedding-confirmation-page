"use client";

import Image from "next/image";
import { Heart, X } from "lucide-react";
import { useState } from "react";

interface DecorativePolaroidProps {
  src: string;
  alt: string;
  rotation: number;
  position: { top: string; left: string };
  size?: 'sm' | 'md' | 'lg' | 'xl';
  caption?: string;
  backText?: string;
}

export default function DecorativePolaroid({
  src,
  alt,
  rotation,
  position,
  size = 'sm',
  caption = "Memória ❤️",
  backText = "Uma lembrança especial do nosso amor que guardamos para sempre no coração. Cada momento ao seu lado é uma benção."
}: DecorativePolaroidProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);

  const sizeClasses = {
    sm: 'w-20 h-24',
    md: 'w-24 h-28',
    lg: 'w-28 h-32',
    xl: 'w-32 h-36',
  };

  const handleClick = () => {
    setIsModalOpen(true);
    setIsFlipped(false); // Reset flip when opening modal
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setIsFlipped(false);
  };

  const toggleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  return (
    <>
      {/* Polaroid pequena decorativa */}
      <div
        className={`absolute ${sizeClasses[size]} bg-white rounded-sm shadow-md opacity-30 hidden md:block hover:opacity-60 hover:scale-105 transition-all duration-300 cursor-pointer`}
        style={{
          top: position.top,
          left: position.left,
          transform: `rotate(${rotation}deg)`,
          zIndex: 1
        }}
        onClick={handleClick}
      >
        <div className="p-1 h-full flex flex-col">
          {/* Área da imagem */}
          <div className="relative flex-1 overflow-hidden rounded-sm">
            <Image
              src={src}
              alt={alt}
              fill
              sizes="120px"
              className="object-cover"
            />
          </div>
          
          {/* Área do caption pequeno */}
          <div className="text-center pt-1">
            <Heart className="w-2 h-2 text-red-400 mx-auto" />
          </div>
        </div>
      </div>

      {/* Modal ampliado */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
          <div className="relative">
            {/* Botão fechar */}
            <button
              onClick={closeModal}
              className="absolute -top-12 right-0 text-white hover:text-red-300 transition-colors z-10"
            >
              <X className="w-8 h-8" />
            </button>

            {/* Polaroid ampliada com efeito flip */}
            <div 
              className="relative w-80 h-96 bg-white rounded-lg shadow-2xl cursor-pointer perspective-1000"
              onClick={toggleFlip}
              style={{ perspective: '1000px' }}
            >
              <div 
                className={`relative w-full h-full transition-transform duration-700 transform-style-preserve-3d ${isFlipped ? 'rotate-y-180' : ''}`}
                style={{ transformStyle: 'preserve-3d' }}
              >
                {/* Frente da polaroid */}
                <div 
                  className="absolute inset-0 w-full h-full bg-white rounded-lg p-4 flex flex-col backface-hidden"
                  style={{ backfaceVisibility: 'hidden' }}
                >
                  <div className="relative flex-1 overflow-hidden rounded-md mb-3">
                    <Image
                      src={src}
                      alt={alt}
                      fill
                      sizes="320px"
                      className="object-cover"
                    />
                  </div>
                  <div className="text-center">
                    <p className="text-gray-700 font-handwriting text-lg">{caption}</p>
                    <Heart className="w-4 h-4 text-red-500 mx-auto mt-1" />
                  </div>
                  <div className="absolute bottom-2 right-2 text-xs text-gray-400">
                    Clique para virar
                  </div>
                </div>

                {/* Verso da polaroid */}
                <div 
                  className="absolute inset-0 w-full h-full bg-gradient-to-br from-red-50 to-pink-50 rounded-lg p-6 flex flex-col justify-center rotate-y-180 backface-hidden"
                  style={{ 
                    backfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg)'
                  }}
                >
                  <div className="text-center">
                    <Heart className="w-8 h-8 text-red-500 mx-auto mb-4" />
                    <p className="text-gray-700 font-handwriting text-base leading-relaxed">
                      {backText}
                    </p>
                    <div className="mt-6">
                      <p className="text-sm text-gray-500 italic">💕 Com amor 💕</p>
                    </div>
                  </div>
                  <div className="absolute bottom-2 right-2 text-xs text-gray-400">
                    Clique para virar
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
