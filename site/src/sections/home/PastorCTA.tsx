import { PASTOR, PASTOR_OPTIONS, PASTOR_PATH } from "@/lib/pastor";
import { Section, SectionHeader } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { PASTOR_ICONS } from "@/components/pastor/PastorParts";
import Link from "next/link";

/** Atalhos para "Fale com o Pastor", um por tipo de cuidado. */
export function PastorCTA() {
  return (
    <Section labelledBy="pastor-title">
      <SectionHeader
        id="pastor-title"
        title={PASTOR.title}
        description="Você não precisa caminhar sozinho. Escolha como podemos cuidar de você."
        action={
          <ButtonLink href={PASTOR_PATH} variant="outline">
            Ver como funciona
          </ButtonLink>
        }
      />
      <ul className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-4">
        {PASTOR_OPTIONS.map((option) => {
          const Icon = PASTOR_ICONS[option.slug];
          return (
            <li key={option.slug} className="border-t-2 border-brand">
              <Link href={`${PASTOR_PATH}#${option.slug}`} className="group block py-5">
                <Icon aria-hidden className="size-7 text-brand-strong" />
                <strong className="mt-4 block text-xl group-hover:text-brand-strong">{option.title}</strong>
                <span className="mt-1 block text-ink-muted">{option.summary}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
