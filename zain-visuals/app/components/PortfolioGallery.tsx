"use client";

import { useEffect, useState } from "react";

type Shot = {
  id: string;
  type: "photo";
  src: string;
  alt: string;
};

export default function PortfolioGallery({ shots }: { shots: Shot[] }) {
  const [selectedShot, setSelectedShot] = useState<Shot | null>(null);

  // Close fullscreen with Escape
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setSelectedShot(null);
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Prevent scrolling while fullscreen image is open
  useEffect(() => {
    document.body.style.overflow = selectedShot ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedShot]);

  return (
    <>
      {/* Gallery */}
      <div className="grid grid-cols-2 gap-3.5 md:grid-cols-4">
        {shots.map((shot) => (
          <button
            key={shot.id}
            type="button"
            onClick={() => setSelectedShot(shot)}
            className="group relative aspect-[3/4] overflow-hidden bg-black"
            aria-label={`Open ${shot.alt}`}
          >
            <img
              src={shot.src}
              alt={shot.alt}
              className="
                h-full
                w-full
                object-cover
                transition-all
                duration-500
                ease-out
                group-hover:scale-[1.03]
                group-hover:brightness-110
              "
            />

            {/* Hover overlay */}
            <div
              className="
                absolute inset-0
                bg-black/0
                transition-all duration-500
                group-hover:bg-black/10
              "
            />

            {/* Fullscreen indicator */}
            <div
              className="
                absolute bottom-4 right-4
                flex h-9 w-9 items-center justify-center
                border border-white/30
                bg-black/20
                text-white
                opacity-0
                backdrop-blur-sm
                transition-all duration-500
                group-hover:opacity-100
              "
            >
              ↗
            </div>
          </button>
        ))}
      </div>

      {/* Fullscreen */}
      {selectedShot && (
        <div
          className="
            fixed inset-0 z-50
            flex items-center justify-center
            bg-black/95
            p-6
          "
          onClick={() => setSelectedShot(null)}
        >
          {/* Close */}
          <button
            type="button"
            onClick={() => setSelectedShot(null)}
            className="
              absolute right-6 top-6 z-10
              flex h-10 w-10
              items-center justify-center
              text-2xl text-white
              opacity-70
              transition-opacity
              hover:opacity-100
            "
            aria-label="Close fullscreen image"
          >
            ×
          </button>

          {/* Image */}
          <img
            src={selectedShot.src}
            alt={selectedShot.alt}
            className="
              max-h-[90vh]
              max-w-[92vw]
              object-contain
              animate-in
            "
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );
}