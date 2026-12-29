/**
 * Links e Pix cadastrados no admin (GET v1/churchs/info), usados pelo site e pelo app.
 * Campo vazio ou API fora do ar: vale o valor fixo do código.
 */
import type { IChurchInfo, IDonationPix } from "@/types";
import { APP_LINKS, EVENTS_URL, PIX, READING_PLAN } from "./site";
import { PASTOR_OPTIONS, type PastorOption, type PastorOptionSlug } from "./pastor";

type Info = IChurchInfo | null | undefined;

export function getChurchLinks(info: Info) {
  const slug = info?.readingPlanSlug || READING_PLAN.slug;
  return {
    android: info?.appAndroidUrl || APP_LINKS.android,
    ios: info?.appIosUrl || APP_LINKS.ios,
    events: info?.eventsUrl || EVENTS_URL,
    readingPlan: { slug, url: READING_PLAN.url.replace(READING_PLAN.slug, slug) },
  };
}

const PIX_KEY_LABELS: Record<IDonationPix["keyType"], string> = {
  phone: "Telefone",
  cnpj: "CNPJ",
  cpf: "CPF",
  email: "E-mail",
  random: "Chave aleatória",
};

/** A chave como as pessoas leem; o valor copiado continua sendo o cadastrado. */
function formatPixKey({ keyType, key }: IDonationPix) {
  if (keyType === "phone") return key.replace(/^\+55(\d{2})(\d{4,5})(\d{4})$/, "$1 $2-$3");
  if (keyType === "cnpj") return key.replace(/^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/, "$1.$2.$3/$4-$5");
  if (keyType === "cpf") return key.replace(/^(\d{3})(\d{3})(\d{3})(\d{2})$/, "$1.$2.$3-$4");
  return key;
}

export type ChurchPix = typeof PIX;

export function getChurchPix(info: Info): ChurchPix {
  const pix = info?.donationPix;
  if (!pix) return PIX;
  return {
    keyLabel: PIX_KEY_LABELS[pix.keyType] ?? "Chave",
    key: formatPixKey(pix),
    keyValue: pix.key,
    recipient: pix.recipient,
    copyPaste: pix.copyPaste,
  };
}

const PASTOR_FIELDS = {
  atendimento: "pastorScheduleUrl",
  discipulado: "pastorDiscipleshipFormUrl",
  visita: "pastorVisitFormUrl",
  oracao: "pastorPrayerFormUrl",
} as const satisfies Record<PastorOptionSlug, keyof IChurchInfo>;

export function getPastorOptions(info: Info): PastorOption[] {
  return PASTOR_OPTIONS.map((option) => {
    const url = info?.[PASTOR_FIELDS[option.slug]];
    return url ? { ...option, cta: { ...option.cta, url } } : option;
  });
}
