"use client";

import Image from "next/image";
import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";
import { useInView } from "@/hooks/useInView";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface Props {
  src: string;
  poster: string;
  alt: string;
  loop?: boolean;
  className?: string;
  /** Taille indicative du poster pour next/image. */
  sizes?: string;
  onEnded?: () => void;
}

/**
 * Vidéo muette lue uniquement à l'écran (preload none, pause hors écran).
 * En mouvement réduit : seul le poster est affiché.
 */
export const AutoVideo = forwardRef<HTMLVideoElement | null, Props>(function AutoVideo(
  { src, poster, alt, loop = true, className = "", sizes = "100vw", onEnded },
  ref,
) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduced = useReducedMotion();
  const visible = useInView(videoRef, "50px");
  useImperativeHandle<HTMLVideoElement | null, HTMLVideoElement | null>(ref, () => videoRef.current, []);

  useEffect(() => {
    const v = videoRef.current;
    if (!v || reduced) return;
    if (visible) {
      v.play().catch(() => undefined);
    } else {
      v.pause();
    }
  }, [visible, reduced, src]);

  if (reduced) {
    return <Image src={poster} alt={alt} fill sizes={sizes} className={`object-cover ${className}`} />;
  }

  return (
    <video
      ref={videoRef}
      className={`absolute inset-0 h-full w-full object-cover ${className}`}
      src={src}
      poster={poster}
      muted
      playsInline
      loop={loop}
      preload="none"
      aria-label={alt}
      onEnded={onEnded}
    />
  );
});
