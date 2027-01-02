import { ArrowDown, ExternalLink } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { cacheLife } from "next/cache";
import { getChurchInfo } from "@/lib/api";
import { getPastorOptions } from "@/lib/church-links";
import { PASTOR, PASTOR_PATH } from "@/lib/pastor";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { EnglishHelp, Facts, Help, Modes, Notice, PASTOR_ICONS, Steps, Urgent, Verse } from "@/components/pastor/PastorParts";

export const metadata = buildMetadata({ title: PASTOR.title, description: PASTOR.description, path: PASTOR_PATH });

export default async function FaleComOPastorPage() {
  "use cache";
  cacheLife("hours");

  const options = getPastorOptions(await getChurchInfo());

  return (
    <>
      <PageHeader title={PASTOR.title} description={PASTOR.description} breadcrumbs={[{ name: PASTOR.title, path: PASTOR_PATH }]}>
        <nav aria-label={PASTOR.question} className="mt-10">
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {options.map((option) => {
              const Icon = PASTOR_ICONS[option.slug];
              return (
                <li key={option.slug}>
                  <a
                    href={`#${option.slug}`}
                    className="group flex h-full items-center gap-4 rounded-lg border border-line bg-paper p-5 transition-colors hover:border-brand-strong lg:flex-col lg:items-start"
                  >
                    <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand-strong">
                      <Icon aria-hidden className="size-6" />
                    </span>
                    <span className="flex-1">
                      <strong className="block text-lg leading-tight">{option.title}</strong>
                      <span className="mt-1 block text-ink-muted">{option.summary}</span>
                    </span>
                    <ArrowDown aria-hidden className="size-5 shrink-0 text-brand-strong transition-transform group-hover:translate-y-1" />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </PageHeader>

      {options.map((option, index) => (
        <Section
          key={option.slug}
          id={option.slug}
          tone={index % 2 ? "mist" : "paper"}
          labelledBy={`${option.slug}-title`}
          className="scroll-mt-18"
        >
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_24rem] lg:gap-20">
            <div className="max-w-2xl">
              <p className="font-bold text-brand-strong">{option.title}</p>
              <h2 id={`${option.slug}-title`} className="mt-2 text-3xl font-extrabold tracking-[-0.02em] text-balance md:text-[2.75rem] md:leading-[1.1]">
                {option.heading}
              </h2>
              <div className="mt-6 space-y-4 text-lg leading-[1.75] text-ink-muted">
                {option.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
              {option.modes && (
                <div className="mt-8">
                  <h3 className="mb-3 text-xl font-extrabold tracking-tight">Escolha como conversar</h3>
                  <Modes modes={option.modes} />
                </div>
              )}
              {option.urgent && (
                <div className="mt-8">
                  <Urgent urgent={option.urgent} />
                </div>
              )}
              {option.topics?.map((topic) => (
                <div key={topic.title} className="mt-8">
                  <h3 className="text-xl font-extrabold tracking-tight">{topic.title}</h3>
                  <p className="mt-2 text-lg leading-relaxed text-ink-muted">{topic.text}</p>
                </div>
              ))}
              <div className="mt-10">
                <Verse verse={option.verse} />
              </div>
            </div>

            <div className="flex flex-col gap-5 self-start rounded-lg border border-line bg-paper p-6 lg:sticky lg:top-28">
              {option.facts && <Facts items={option.facts} />}
              {option.steps && (
                <>
                  <h3 className="text-lg font-extrabold">Como marcar</h3>
                  <Steps steps={option.steps} />
                </>
              )}
              {option.note && <p className="leading-relaxed text-ink-muted">{option.note}</p>}
              {option.notice && <Notice notice={option.notice} />}
              <ButtonLink href={option.cta.url} size="lg" className="w-full" icon={<ExternalLink aria-hidden className="size-4" />}>
                {option.cta.label}
              </ButtonLink>
              {option.help && <Help help={option.help} />}
              {option.englishHelp && <EnglishHelp fields={option.englishHelp} />}
            </div>
          </div>
        </Section>
      ))}
    </>
  );
}
