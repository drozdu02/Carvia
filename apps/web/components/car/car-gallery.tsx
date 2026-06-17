"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Heart, Share2, ZoomIn } from "lucide-react";
import { Button } from "@carvia/ui/button";
import { ListingImage } from "@/lib/listing";
import CarPlaceholderLight from "@/assets/car-placeholder-light.png";

interface CarGalleryProps {
  images: ListingImage[];
}

export const CarGallery = ({ images }: CarGalleryProps) => {
  const [currentImage, setCurrentImage] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImage((prev) => (prev - 1 + images.length) % images.length);
  };

  const urlImages = images.map((img) => `/api/images/${img.filename}`);

  return (
    <div className="relative">
      <div className="relative aspect-16/10 overflow-hidden rounded-lg bg-muted">
        <Image
          src={urlImages[currentImage] ?? CarPlaceholderLight}
          alt={images[currentImage]?.filename || "Zdjęcie samochodu"}
          fill
          className="object-cover"
          priority
        />

        {urlImages && urlImages.length > 1 && (
          <>
            {currentImage > 0 && (
              <Button
                variant="secondary"
                size="icon"
                className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-background/80 hover:bg-background"
                onClick={prevImage}
              >
                <ChevronLeft className="h-5 w-5" />
              </Button>
            )}
            {currentImage < urlImages.length - 1 && (
              <Button
                variant="secondary"
                size="icon"
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-background/80 hover:bg-background"
                onClick={nextImage}
              >
                <ChevronRight className="h-5 w-5" />
              </Button>
            )}
          </>
        )}

        {urlImages && urlImages.length > 1 && (
          <div className="absolute bottom-3 left-3 rounded-full bg-foreground/80 px-3 py-1 text-sm font-medium text-background">
            {currentImage + 1}/{urlImages.length}
          </div>
        )}

        <div className="absolute right-3 top-3 flex gap-2">
          <Button
            variant="secondary"
            size="icon"
            className="rounded-full bg-background/80 hover:bg-background"
            onClick={() => setIsFavorite(!isFavorite)}
          >
            <Heart
              className={`h-5 w-5 ${isFavorite ? "fill-destructive text-destructive" : ""}`}
            />
          </Button>
          <Button
            variant="secondary"
            size="icon"
            className="rounded-full bg-background/80 hover:bg-background"
            onClick={() => navigator.clipboard.writeText(window.location.href)}
          >
            <Share2 className="h-5 w-5" />
          </Button>
          <Button
            variant="secondary"
            size="icon"
            className="rounded-full bg-background/80 hover:bg-background"
          >
            <ZoomIn className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {urlImages.length > 0 && (
        <div className="mt-3 flex gap-2 overflow-x-auto pb-2">
          {urlImages.map((img, index) => (
            <button
              key={index}
              onClick={() => setCurrentImage(index)}
              className={`relative h-16 w-24 shrink-0 overflow-hidden rounded-md transition-all ${
                currentImage === index
                  ? "ring-2 ring-primary"
                  : "opacity-70 hover:opacity-100"
              }`}
            >
              <Image
                src={img ?? CarPlaceholderLight}
                alt={`Miniatura ${index + 1}`}
                fill
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
