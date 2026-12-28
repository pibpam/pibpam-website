// Peças de "Fale com o Pastor" usadas pelo site e pelo app: só apresentação, sem links internos.
import { BookOpen, ChevronDown, HeartHandshake, House, MessagesSquare } from "lucide-react";
import type { PastorOption, PastorOptionSlug } from "@/lib/pastor";

export const PASTOR_ICONS: Record<PastorOptionSlug, typeof BookOpen> = {
  atendimento: MessagesSquare,
  discipulado: BookOpen,
  visita: House,
  oracao: HeartHandshake,
};

export function Facts({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className="rounded-full bg-brand-soft px-3.5 py-1.5 text-sm font-semibold text-pine">
          {item}
        </li>
      ))}
    </ul>
  );
}

export function Verse({ verse }: { verse: PastorOption["verse"] }) {
  return (
    <figure className="m-0 border-l-4 border-accent pl-5">
      <blockquote className="m-0 text-lg leading-relaxed font-semibold text-ink">“{verse.text}”</blockquote>
      <figcaption className="mt-2 text-sm font-bold text-brand-strong">{verse.reference}</figcaption>
    </figure>
  );
}

export function Steps({ steps }: { steps: string[] }) {
  return (
    <ol className="space-y-3">
      {steps.map((step, index) => (
        <li key={step} className="flex gap-3">
          <span aria-hidden className="flex size-7 shrink-0 items-center justify-center rounded-full bg-brand-strong text-sm font-bold text-paper">
            {index + 1}
          </span>
          <span className="leading-relaxed">{step}</span>
        </li>
      ))}
    </ol>
  );
}

export function EnglishHelp({ fields }: { fields: [string, string][] }) {
  return (
    <details className="group border-t border-line pt-1">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-3 font-semibold text-brand-strong [&::-webkit-details-marker]:hidden">
        A página abriu em inglês?
        <ChevronDown aria-hidden className="size-5 transition-transform group-open:rotate-180" />
      </summary>
      <dl className="m-0 grid grid-cols-2 gap-x-4 gap-y-2 pb-2">
        {fields.map(([english, portuguese]) => (
          <div key={english} className="contents">
            <dt className="text-ink-muted">{english}</dt>
            <dd className="m-0 font-bold">{portuguese}</dd>
          </div>
        ))}
      </dl>
    </details>
  );
}
