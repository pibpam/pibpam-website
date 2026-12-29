"use client";

import { useEffect, useRef, type ReactNode } from "react";

interface ScrollRevealProps {
  /** Atraso em ms, para escalonar itens que aparecem juntos. */
  delay?: number;
  className?: string;
  children: ReactNode;
}

/**
 * Faz o bloco subir e aparecer quando entra na tela. O HTML sai visível do servidor:
 * só é escondido o que está abaixo da dobra, então sem JS nada some nem pisca.
 */
export function ScrollReveal({ delay = 0, className, children }: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (element.getBoundingClientRect().top < window.innerHeight) return;

    element.style.opacity = "0";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        element.style.opacity = "";
        element.animate(
          [
            { opacity: 0, transform: "translateY(32px) scale(0.96)" },
            { opacity: 1, transform: "none" },
          ],
          { duration: 700, delay, easing: "cubic-bezier(0.2, 0.7, 0.2, 1)", fill: "backwards" },
        );
      },
      { rootMargin: "0px 0px -24px 0px" },
    );
    observer.observe(element);

    return () => {
      observer.disconnect();
      element.style.opacity = "";
    };
  }, [delay]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
