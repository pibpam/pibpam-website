"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLive } from "@/components/live/LiveProvider";

/** Primeiro item da página de links enquanto há transmissão. */
export function LinksLive() {
  const { live } = useLive();
  if (!live) return null;

  return (
    <Link href="/ao-vivo" className="mt-8 flex animate-rise items-center gap-4 rounded-md bg-accent p-4 text-pine">
      <span aria-hidden className="size-3 shrink-0 animate-live rounded-full bg-pine" />
      <span className="min-w-0 flex-1">
        <strong className="block leading-tight">Estamos ao vivo agora</strong>
        <span className="block truncate text-sm">{live.title}</span>
      </span>
      <ArrowRight aria-hidden className="size-5 shrink-0" />
    </Link>
  );
}
