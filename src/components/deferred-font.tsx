"use client";
import { useEffect } from "react";
/** The annotation face loads after the critical image and the two reading fonts. */
export default function DeferredFont() {
  useEffect(() => {
    const timer = setTimeout(() => {
      const face = new FontFace(
        "IBM Plex Mono",
        "url('/fonts/ibm-plex-mono-latin-400-normal.woff2')",
        { display: "swap" },
      );
      document.fonts.add(face);
      void face.load().catch(() => {});
    }, 3500);
    return () => clearTimeout(timer);
  }, []);
  return null;
}
