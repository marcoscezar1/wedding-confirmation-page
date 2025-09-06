import Image from "next/image";
import { Heart } from "lucide-react";
import { cn } from "../../lib/utils";
import { Card, CardContent } from "../ui/card";

interface PolaroidProps {
  src: string;
  alt: string;
  className?: string;
  imageClassName?: string;
}

export default function Polaroid({
  src,
  alt,
  className,
  imageClassName,
}: PolaroidProps) {
  return (
    <Card
      className={cn(
        "bg-white shadow-lg transform rotate-1 hover:rotate-0 transition-transform duration-300 border-0 w-full max-w-[240px] sm:max-w-sm mx-auto",
        className
      )}
    >
      <CardContent className="p-3 sm:p-4">
        <div
          className={cn(
            "relative w-full overflow-hidden rounded-sm mb-3 aspect-square",
            imageClassName
          )}
        >
          <Image
            src={src}
            alt={alt}
            fill
            sizes="(max-width: 768px) 280px, (max-width: 1200px) 320px, 360px"
          />
        </div>

        <div className="text-center">
          <div className="">
            <span className="text-gray-700 text-2xl font-handwriting flex items-center justify-center gap-1 sm:gap-2">
              Carol
              <Heart className="w-3 h-3 sm:w-4 sm:h-4 text-heart fill-heart" />
              Marcos
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
