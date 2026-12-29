"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** Páginas avulsas, sem faixa ao vivo, cabeçalho nem rodapé. */
const STANDALONE_PATHS = new Set(["/links"]);

export function SiteChrome({ children }: { children: ReactNode }) {
  return STANDALONE_PATHS.has(usePathname()) ? null : children;
}
