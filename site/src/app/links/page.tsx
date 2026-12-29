import { cacheLife } from "next/cache";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Globe, Mail, MapPin, Phone } from "lucide-react";
import { FaApple, FaGooglePlay, FaInstagram, FaWhatsapp, FaYoutube } from "react-icons/fa6";
import type { ReactNode } from "react";
import { getChurchInfo } from "@/lib/api";
import { getChurchLinks } from "@/lib/church-links";
import { buildMetadata } from "@/lib/seo";
import { CHURCH_LEGAL_NAME, FALLBACK_CONTACT, SITE_NAME } from "@/lib/site";
import { PASTOR, PASTOR_OPTIONS, PASTOR_PATH } from "@/lib/pastor";
import { formatPhone, mapsUrl, toE164, whatsappUrl } from "@/lib/format";
import { ServiceTimes } from "@/components/agenda/ServiceTimes";
import { Backdrop } from "@/components/ambient/Backdrop";
import { LinksLive } from "@/components/links/LinksLive";
import { ScrollReveal } from "@/components/links/ScrollReveal";
import { PASTOR_ICONS } from "@/components/pastor/PastorParts";

export const metadata = buildMetadata({
  description: `Fale com o pastor, veja o endereço e os contatos, acompanhe no YouTube e no Instagram e baixe o app da ${CHURCH_LEGAL_NAME}.`,
  path: "/links",
});

/**
 * `delay` anima a entrada ao abrir a página: o ScrollReveal só cobre o que está abaixo da dobra,
 * e em cada tela um número diferente de blocos já nasce visível.
 */
function Group({ id, title, delay, children }: { id: string; title: string; delay: number; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="mt-10 animate-rise" style={{ animationDelay: `${delay}ms` }}>
      <ScrollReveal className="mb-3">
        <h2 id={id} className="text-lg font-extrabold tracking-tight">{title}</h2>
      </ScrollReveal>
      <div className="grid gap-3">{children}</div>
    </section>
  );
}

const CARD = "rounded-md bg-paper text-ink transition-colors hover:bg-brand-soft";

/** Botão largo da lista de links. Endereços externos abrem em nova aba. */
function LinkRow({ href, icon, label, detail }: { href: string; icon: ReactNode; label: string; detail?: string }) {
  const external = href.startsWith("http");
  return (
    <ScrollReveal>
      <a
        href={href}
        {...(external && { target: "_blank", rel: "noopener noreferrer" })}
        className={`flex min-h-16 items-center gap-4 px-4 py-3 ${CARD}`}
      >
        <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand-strong">{icon}</span>
        <span className="min-w-0 flex-1">
          <strong className="block leading-tight">{label}</strong>
          {detail && <span className="mt-0.5 block text-sm break-words text-ink-muted">{detail}</span>}
        </span>
        <ChevronRight aria-hidden className="size-5 shrink-0 text-brand-strong" />
      </a>
    </ScrollReveal>
  );
}

/** Página de links da bio do Instagram. */
export default async function LinksPage() {
  "use cache";
  cacheLife("hours");

  const info = await getChurchInfo();
  const links = getChurchLinks(info);
  const address = info?.address?.trim() ?? FALLBACK_CONTACT.address;
  const phone = info?.phoneNumber ?? FALLBACK_CONTACT.phoneNumber;
  const email = info?.email ?? FALLBACK_CONTACT.email;

  return (
    <div className="relative isolate min-h-dvh flex-1 overflow-hidden bg-pine text-ink-inverse">
      <Backdrop />
      <div className="relative mx-auto max-w-md px-5 pt-12 pb-12">
        <header className="flex animate-rise flex-col items-center text-center">
          <Image src="/pibpam-logo.svg" alt="" width={190} height={49} priority />
          <h1 className="mt-5 text-2xl font-extrabold tracking-tight">{SITE_NAME}</h1>
          <p className="mt-2 text-ink-inverse-muted">{CHURCH_LEGAL_NAME}</p>
        </header>

        <LinksLive />

        <Group id="pastor" title={PASTOR.title} delay={100}>
          <ul className="grid grid-cols-2 gap-3">
            {PASTOR_OPTIONS.map((option, index) => {
              const Icon = PASTOR_ICONS[option.slug];
              return (
                <li key={option.slug} className="animate-rise" style={{ animationDelay: `${150 + index * 90}ms` }}>
                  <Link href={`${PASTOR_PATH}#${option.slug}`} className={`flex h-full flex-col items-start p-4 ${CARD}`}>
                    <span className="flex size-11 items-center justify-center rounded-full bg-brand-strong text-paper">
                      <Icon aria-hidden className="size-5" />
                    </span>
                    <strong className="mt-3 leading-tight">{option.title}</strong>
                    <span className="mt-1 text-sm leading-snug text-ink-muted">{option.summary}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </Group>

        {(info?.youTubeUrl || info?.instagramUrl) && (
          <Group id="acompanhe" title="Acompanhe" delay={500}>
            {info.youTubeUrl && (
              <LinkRow
                href={info.youTubeUrl}
                icon={<FaYoutube aria-hidden className="size-5" />}
                label="Canal no YouTube"
                detail="Cultos ao vivo e mensagens"
              />
            )}
            {info.instagramUrl && (
              <LinkRow
                href={info.instagramUrl}
                icon={<FaInstagram aria-hidden className="size-5" />}
                label="Instagram"
                detail={info.instagramName}
              />
            )}
          </Group>
        )}

        <Group id="visite" title="Visite a gente" delay={620}>
          <LinkRow href={mapsUrl(address)} icon={<MapPin aria-hidden className="size-5" />} label="Como chegar" detail={address} />
          {info?.church_schedules?.length ? (
            <ScrollReveal>
              <ServiceTimes items={info.church_schedules} />
            </ScrollReveal>
          ) : null}
        </Group>

        <Group id="contatos" title="Contatos" delay={740}>
          {info?.whatsAppNumber && (
            <LinkRow
              href={whatsappUrl(info.whatsAppNumber)}
              icon={<FaWhatsapp aria-hidden className="size-5" />}
              label="WhatsApp da secretaria"
              detail={formatPhone(info.whatsAppNumber)}
            />
          )}
          <LinkRow href={`tel:${toE164(phone)}`} icon={<Phone aria-hidden className="size-5" />} label="Telefone" detail={formatPhone(phone)} />
          <LinkRow href={`mailto:${email}`} icon={<Mail aria-hidden className="size-5" />} label="E-mail" detail={email} />
        </Group>

        <Group id="app" title="Baixe o app" delay={860}>
          <LinkRow href={links.ios} icon={<FaApple aria-hidden className="size-5" />} label="iPhone" detail="Baixar na App Store" />
          <LinkRow href={links.android} icon={<FaGooglePlay aria-hidden className="size-5" />} label="Android" detail="Baixar no Google Play" />
        </Group>

        <ScrollReveal className="mt-10">
          <Link
            href="/"
            className="flex h-13 items-center justify-center gap-2 rounded-full bg-accent font-semibold text-pine transition-colors hover:bg-paper"
          >
            <Globe aria-hidden className="size-5" />
            Conheça nosso site
          </Link>
        </ScrollReveal>
      </div>
    </div>
  );
}
