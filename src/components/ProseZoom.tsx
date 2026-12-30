"use client";

import { createContext, useContext, type ReactNode } from "react";

import { useLightbox } from "@/components/Lightbox";
import type { Media } from "@/content/types";

/**
 * Lets the pictures inside a journal post open full screen when clicked, like
 * the pictures in the Work section. `ProseGallery` holds every picture in the
 * post, in order; each `Zoomable` opens the viewer at its own picture.
 */
const OpenContext = createContext<((index: number) => void) | null>(null);

export function ProseGallery({ items, children }: { items: Media[]; children: ReactNode }) {
  const { open, lightbox } = useLightbox(items);
  return (
    <OpenContext.Provider value={open}>
      {children}
      {lightbox}
    </OpenContext.Provider>
  );
}

export function Zoomable({ index, label, children }: { index: number; label: string; children: ReactNode }) {
  const open = useContext(OpenContext);
  if (!open) return <>{children}</>;
  return (
    <button
      type="button"
      onClick={() => open(index)}
      aria-label={`Open ${label || "picture"} full screen`}
      className="block w-full cursor-zoom-in p-0 text-left"
    >
      {children}
    </button>
  );
}
