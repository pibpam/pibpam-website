import type { NextPage } from "next";
import React from "react";
import { Container } from "@/components/ui/Container";
import { PASTOR, PASTOR_OPTIONS, PASTOR_PATH } from "@/lib/pastor";
import { PASTOR_ICONS } from "@/components/pastor/PastorParts";
import Website from "../../layout/container/Website";
import AppHeader from "../../components/AppHeader";
import Reveal from "../../components/Reveal";
import SectionTitle from "../../components/SectionTitle";
import ShortcutCard from "../../components/ShortcutCard";
import { useAppNavigation } from "../../hooks/useAppNavigation";

const PastorPage: NextPage = () => {
  const { goTo } = useAppNavigation();

  return (
    <Website title={PASTOR.title}>
      <>
        <AppHeader title={PASTOR.title} />
        <Container className="pt-6 pb-32">
          <SectionTitle>{PASTOR.question}</SectionTitle>
          <p className="mt-0 mb-5 text-ink-muted">Toque em uma das opções. Quem cuida de você é o {PASTOR.name}.</p>
          <div className="flex flex-col gap-3">
            {PASTOR_OPTIONS.map((option, index) => {
              const Icon = PASTOR_ICONS[option.slug];
              return (
                <Reveal key={option.slug} index={index}>
                  <ShortcutCard
                    size="wide"
                    icon={<Icon />}
                    title={option.title}
                    description={option.summary}
                    onClick={() => goTo({ pathname: `${PASTOR_PATH}/${option.slug}` })}
                  />
                </Reveal>
              );
            })}
          </div>
        </Container>
      </>
    </Website>
  );
};

export default PastorPage;
