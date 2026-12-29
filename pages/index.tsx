import type { NextPage } from "next";
import Home, { IHomeProps } from "../container/Home";
import { Api } from "../services/api";
import { ReadingPlansApi } from "../services/readingPlans";
import { getChurchLinks, getChurchPix } from "@/lib/church-links";
import { CONTENT_REVALIDATE } from "../utils/revalidate";

const HomePage: NextPage<IHomeProps> = (props) => {
  return <Home {...props} />;
};

// Props precisam ser serializáveis (sem undefined), por isso o fallback para null/[].
export async function getStaticProps() {
  const api = new Api();
  // O plano em destaque e o Pix são cadastrados no admin.
  const info = await api.getChurchInfo().catch(() => null);
  const { slug } = getChurchLinks(info).readingPlan;

  const [content, schedules, readingPlans, birthdays] =
    await Promise.allSettled([
      api.getContents(1, "transmission", 1),
      api.getSchedules(1),
      new ReadingPlansApi().getLatestDay(slug),
      api.getMonthBirthDateMembers(),
    ]);

  return {
    props: {
      lastService:
        content.status === "fulfilled" ? content.value.data[0] || null : null,
      nextEvent:
        schedules.status === "fulfilled" ? schedules.value[0] || null : null,
      readingPlan:
        readingPlans.status === "fulfilled" ? readingPlans.value : null,
      birthdaysMonth: birthdays.status === "fulfilled" ? birthdays.value : [],
      readingPlanSlug: slug,
      pix: getChurchPix(info),
    },
    // A leitura do dia, o último culto, a agenda e os aniversários mudam ao longo do dia.
    revalidate: CONTENT_REVALIDATE,
  };
}

export default HomePage;
