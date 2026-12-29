import Image from "next/image";
import { AmbientGradient } from "./AmbientGradient";
import { PhotoSlideshow, type Slide } from "./PhotoSlideshow";

interface BackdropProps {
  /** Foto de fundo (opcional). Sem foto, fica só o degradê sobre o pine. */
  image?: string;
  imageAlt?: string;
  /**
   * Várias fotos que se alternam sozinhas, no lugar de `image`. Abaixo de `lg`
   * ocupam só o topo da seção (a seção é alta demais para uma foto paisagem).
   */
  slides?: Slide[];
  /**
   * full: a foto cobre a seção inteira (precisa de imagem grande).
   * right: no desktop a foto ocupa a metade direita e some para a esquerda;
   * serve para fotos menores e deixa o texto à esquerda sobre o escuro.
   */
  layout?: "full" | "right";
  /** Ponto focal da foto (CSS object-position). */
  position?: string;
  priority?: boolean;
}

/**
 * Fundo imersivo das seções escuras. Camadas, de baixo para cima: foto → véu
 * pine (legibilidade) → degradê animado. O pai precisa ser
 * `relative isolate overflow-hidden bg-pine`, com o conteúdo `relative`.
 */
export function Backdrop({ image, imageAlt = "", slides, layout = "full", position = "50% 50%", priority = false }: BackdropProps) {
  const hasPhoto = Boolean(image || slides?.length);
  const slideshow = Boolean(slides?.length);
  const sizes = layout === "right" ? "(min-width: 1024px) 62vw, 100vw" : "100vw";

  return (
    <>
      {hasPhoto && (
        <div
          className={`absolute inset-0 -z-20 ${
            slideshow ? "max-lg:bottom-auto max-lg:h-[75svh] max-lg:[mask-image:linear-gradient(to_bottom,black_70%,transparent)]" : ""
          } ${
            layout === "right" ? "lg:left-auto lg:w-[62%] lg:[mask-image:linear-gradient(to_right,transparent,black_45%)]" : ""
          }`}
        >
          {slides?.length ? (
            <PhotoSlideshow slides={slides} sizes={sizes} priority={priority} />
          ) : (
            image && (
              <Image
                src={image}
                alt={imageAlt}
                fill
                priority={priority}
                sizes={sizes}
                className="object-cover"
                style={{ objectPosition: position }}
              />
            )
          )}
        </div>
      )}
      {hasPhoto && (
        <div
          aria-hidden
          className={`absolute inset-0 -z-10 ${
            slideshow
              ? "bg-[color-mix(in_srgb,var(--pine)_48%,transparent)] lg:bg-[linear-gradient(to_right,color-mix(in_srgb,var(--pine)_92%,transparent)_0%,color-mix(in_srgb,var(--pine)_78%,transparent)_45%,color-mix(in_srgb,var(--pine)_45%,transparent)_100%),linear-gradient(to_top,var(--pine)_0%,transparent_40%)] lg:bg-transparent"
              : "bg-[linear-gradient(to_right,color-mix(in_srgb,var(--pine)_92%,transparent)_0%,color-mix(in_srgb,var(--pine)_78%,transparent)_45%,color-mix(in_srgb,var(--pine)_45%,transparent)_100%),linear-gradient(to_top,var(--pine)_0%,transparent_40%)]"
          }`}
        />
      )}
      <AmbientGradient />
    </>
  );
}
