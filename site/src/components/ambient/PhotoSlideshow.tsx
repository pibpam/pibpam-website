"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

export interface Slide {
  src: string;
  alt: string;
  /** Ponto focal da foto (CSS object-position). */
  position?: string;
}

interface PhotoSlideshowProps {
  slides: Slide[];
  sizes: string;
  priority?: boolean;
}

/** Tempo que cada foto fica na tela. */
const INTERVAL_MS = 6000;

/**
 * Fotos que se alternam sozinhas com um esmaecimento, sem controles.
 * - Só a primeira é pedida de saída (LCP); a seguinte é baixada enquanto a atual aparece.
 * - A troca espera a próxima foto carregar, para nunca mostrar o fundo vazio.
 * - Com `prefers-reduced-motion` fica parada na primeira.
 */
export function PhotoSlideshow({ slides, sizes, priority = false }: PhotoSlideshowProps) {
  const [active, setActive] = useState(0);
  /** Índice mais alto já colocado no DOM. */
  const [mounted, setMounted] = useState(0);
  const loaded = useRef(new Set<number>());

  useEffect(() => {
    if (slides.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = setInterval(() => {
      const next = (active + 1) % slides.length;
      if (document.hidden || !loaded.current.has(next)) return;
      setActive(next);
      // Começa a baixar a foto seguinte.
      setMounted((current) => Math.max(current, next + 1));
    }, INTERVAL_MS);

    return () => clearInterval(timer);
  }, [active, slides.length]);

  return slides.slice(0, mounted + 1).map((slide, index) => (
    <Image
      key={slide.src}
      src={slide.src}
      alt={slide.alt}
      aria-hidden={index !== active}
      fill
      priority={priority && index === 0}
      loading={priority && index === 0 ? undefined : "eager"}
      sizes={sizes}
      onLoad={() => {
        loaded.current.add(index);
        // A segunda só é pedida depois que a primeira chegou.
        if (index === 0) setMounted((current) => Math.max(current, 1));
      }}
      className={`object-cover transition-opacity duration-[1500ms] ease-in-out ${index === active ? "opacity-100" : "opacity-0"}`}
      style={{ objectPosition: slide.position ?? "50% 50%" }}
    />
  ));
}
