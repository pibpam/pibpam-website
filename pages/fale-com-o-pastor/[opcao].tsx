import type { GetStaticPaths, GetStaticProps, NextPage } from "next";
import React, { useContext } from "react";
import { ExternalLink } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PASTOR_OPTIONS, PASTOR_PATH, PastorOption } from "@/lib/pastor";
import { getPastorOptions } from "@/lib/church-links";
import { Api } from "../../services/api";
import { EnglishHelp, Facts, Help, Modes, Notice, Steps, Urgent, Verse } from "@/components/pastor/PastorParts";
import Website from "../../layout/container/Website";
import AppHeader from "../../components/AppHeader";
import AppButton from "../../components/AppButton";
import Reveal from "../../components/Reveal";
import { PostMessageContext } from "../../contexts/postMessage";
import { useAppNavigation } from "../../hooks/useAppNavigation";
import { CONTENT_REVALIDATE } from "../../utils/revalidate";

interface IPastorOptionPage {
  option: PastorOption;
}

const PastorOptionPage: NextPage<IPastorOptionPage> = ({ option }) => {
  const { goBack } = useAppNavigation();
  const { deviceInfo } = useContext(PostMessageContext);

  return (
    <Website title={option.title} hasTabNavigator={false}>
      <>
        <AppHeader title={option.title} onBack={() => goBack({ fallback: PASTOR_PATH })} />
        {/* O respiro no fim deixa o conteúdo rolar até acima do botão fixo. */}
        <Container className="pt-6 pb-40">
          <Reveal>
            <h2 className="m-0 text-2xl font-extrabold tracking-tight text-balance">{option.heading}</h2>
            {option.facts && (
              <div className="mt-4">
                <Facts items={option.facts} />
              </div>
            )}
          </Reveal>

          {option.modes && (
            <Reveal index={1} className="mt-6">
              <h3 className="mt-0 mb-3 text-lg font-extrabold">Escolha como conversar</h3>
              <Modes modes={option.modes} />
            </Reveal>
          )}

          <Reveal index={1} className="mt-5 space-y-4 text-[1.05rem] leading-relaxed text-ink-muted">
            {option.paragraphs.map((paragraph) => <p key={paragraph} className="m-0">{paragraph}</p>)}
          </Reveal>

          <Reveal index={2} className="mt-6">
            <Verse verse={option.verse} />
          </Reveal>

          {option.urgent && (
            <Reveal index={2} className="mt-7">
              <Urgent urgent={option.urgent} />
            </Reveal>
          )}

          {option.topics?.map((topic) => (
            <div key={topic.title} className="mt-7">
              <h3 className="m-0 text-lg font-extrabold">{topic.title}</h3>
              <p className="mt-2 mb-0 leading-relaxed text-ink-muted">{topic.text}</p>
            </div>
          ))}

          {option.steps && (
            <div className="mt-7 rounded-lg border border-line bg-paper p-5">
              <h3 className="mt-0 mb-4 text-lg font-extrabold">Como marcar</h3>
              <Steps steps={option.steps} />
              {option.notice && (
                <div className="mt-4">
                  <Notice notice={option.notice} />
                </div>
              )}
              {option.help && (
                <div className="mt-4">
                  <Help help={option.help} />
                </div>
              )}
              {option.englishHelp && (
                <div className="mt-4">
                  <EnglishHelp fields={option.englishHelp} />
                </div>
              )}
            </div>
          )}
        </Container>

        {/* Ação principal sempre ao alcance do polegar. */}
        <div
          className="fixed inset-x-0 bottom-0 z-10 border-t border-line bg-paper/95 px-5 pt-3 backdrop-blur"
          style={{ paddingBottom: `calc(max(${deviceInfo?.bottom ?? 0}px, env(safe-area-inset-bottom, 0px)) + 12px)` }}
        >
          {option.note && <p className="mt-0 mb-2 text-center text-sm text-ink-muted">{option.note}</p>}
          <AppButton href={option.cta.url} size="lg" className="w-full" icon={<ExternalLink aria-hidden className="size-4" />}>
            {option.cta.label}
          </AppButton>
        </div>
      </>
    </Website>
  );
};

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: PASTOR_OPTIONS.map((option) => ({ params: { opcao: option.slug } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<IPastorOptionPage> = async ({ params }) => {
  // Os links dos botões são cadastrados no admin.
  const info = await new Api().getChurchInfo().catch(() => null);
  const option = getPastorOptions(info).find(({ slug }) => slug === params?.opcao);
  if (!option) return { notFound: true, revalidate: CONTENT_REVALIDATE };
  // `JSON` descarta campos `undefined`, que o Next não serializa.
  return { props: { option: JSON.parse(JSON.stringify(option)) }, revalidate: CONTENT_REVALIDATE };
};

export default PastorOptionPage;
