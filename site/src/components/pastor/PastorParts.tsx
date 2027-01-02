// Peças de "Fale com o Pastor" usadas pelo site e pelo app: só apresentação, sem links internos.
import { BookOpen, ChevronDown, Church, HeartHandshake, House, MessagesSquare, Phone, Video } from "lucide-react";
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

const MODE_ICONS = { gabinete: Church, meet: Video, ligacao: Phone };

/** Três colunas também no celular: as formas de atendimento se comparam num olhar. */
export function Modes({ modes }: { modes: NonNullable<PastorOption["modes"]> }) {
  return (
    <ul className="grid grid-cols-3 gap-2 sm:gap-3">
      {modes.map((mode) => {
        const Icon = MODE_ICONS[mode.type];
        return (
          <li key={mode.type} className="flex flex-col items-center rounded-lg border border-line bg-paper px-2 py-4 text-center">
            <span className="flex size-12 items-center justify-center rounded-full bg-brand-strong text-paper">
              <Icon aria-hidden className="size-6" />
            </span>
            <strong className="mt-3 text-[0.95rem] leading-tight text-ink">{mode.title}</strong>
            <span className="mt-1 text-[0.8rem] leading-snug text-ink-muted">{mode.text}</span>
          </li>
        );
      })}
    </ul>
  );
}

export function Urgent({ urgent }: { urgent: NonNullable<PastorOption["urgent"]> }) {
  return (
    <div className="rounded-lg border border-line bg-brand-soft p-5">
      <h3 className="m-0 text-xl font-extrabold tracking-tight">{urgent.title}</h3>
      <p className="mt-2 mb-0 text-lg leading-relaxed">
        Não espere pela agenda. Ligue ou mande mensagem para o pastor:{" "}
        <a href={urgent.phone.href} className="font-bold whitespace-nowrap text-brand-strong underline">
          {urgent.phone.label}
        </a>
        .
      </p>
      <p className="mt-3 mb-0 text-lg leading-relaxed">
        Se você está pensando em tirar a própria vida, não espere pelo atendimento. Ligue para o CVV, telefone{" "}
        <a href={urgent.cvv.href} className="font-bold text-brand-strong underline">
          {urgent.cvv.label}
        </a>
        . É de graça e atende 24 horas, todos os dias.
      </p>
    </div>
  );
}

export function Notice({ notice }: { notice: NonNullable<PastorOption["notice"]> }) {
  return (
    <p className="m-0 rounded-lg bg-brand-soft p-4 leading-relaxed">
      <strong>{notice.title}</strong> {notice.text}
    </p>
  );
}

export function Help({ help }: { help: NonNullable<PastorOption["help"]> }) {
  return (
    <p className="m-0 leading-relaxed text-ink-muted">
      <strong className="text-ink">{help.title}</strong> {help.text}
    </p>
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
