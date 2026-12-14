import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Check, Play } from "lucide-react";

import { Reveal } from "@/components/reveal";
import { SectionBadge } from "@/components/section-badge";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { WhatsappFloat } from "@/components/whatsapp-float";
import { buildSeoMeta, siteOrigin } from "@/lib/seo-meta";
import { resolveCtaHref, sanityImageUrl, type SanityCta, type SiteSettings } from "@/lib/sanity";
import { clean, editAttr } from "@/lib/sanity-attr";
import { loadXpFuture, type XpFutureDoc } from "@/lib/page-data.server";

const DOC = { id: "page-xp-future", type: "pageXpFuture" };
const at = (path: string) => editAttr(DOC, path);

const DEFAULT_SEO = {
  title: "XP Future | A.W.A Capital — Carreira em Assessoria de Investimentos",
  description:
    "O XP Future prepara profissionais em transição de carreira para atuar na Assessoria de Investimentos. Na A.W.A Capital, a jornada acontece em São Luís (MA).",
  ogTitle: "XP Future | A.W.A Capital",
  ogDescription:
    "Formação, certificação, experiência prática e empregabilidade para construir uma nova carreira no mercado financeiro.",
};

export const Route = createFileRoute("/xp-future")({
  loader: () => loadXpFuture(),
  head: ({ loaderData }) => {
    const page = loaderData?.page;
    return buildSeoMeta({
      defaults: DEFAULT_SEO,
      page: {
        title: clean(page?.seoTitle),
        description: clean(page?.seoDescription),
        ogTitle: clean(page?.seoTitle),
        ogDescription: clean(page?.seoDescription),
      },
      site: (loaderData?.settings as SiteSettings | null)?.defaultSeo ?? null,
      pageUrl: `${siteOrigin()}/xp-future`,
    });
  },
  component: XpFuture,
});

const paragraphsOf = (value?: string[] | null) =>
  (value ?? []).map((p) => clean(p)).filter(Boolean);

function CtaButton({
  cta,
  settings,
  label,
  attr,
  variant = "solid",
}: {
  cta?: Record<string, unknown> | null;
  settings?: SiteSettings | null;
  label?: string;
  attr?: string;
  variant?: "solid" | "outline";
}) {
  const href = resolveCtaHref(cta as SanityCta | null, settings, {
    defaultAction: "whatsapp_expansao",
    fallbackMessage: "Olá, quero saber mais sobre o XP Future na A.W.A Capital.",
  });
  const isExternal = /^https?:/i.test(href);

  return (
    <a
      href={href}
      {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      data-sanity={attr}
      className={
        variant === "solid"
          ? "inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-display text-sm font-extrabold tracking-wide text-[#111111] transition-colors duration-300 hover:brightness-95"
          : "inline-flex items-center gap-2 rounded-full border px-7 py-3.5 font-display text-sm font-extrabold tracking-wide transition-colors duration-300 hover:border-accent hover:text-accent"
      }
      style={
        variant === "solid"
          ? { background: "#FEB202" }
          : { borderColor: "rgba(254,178,2,0.5)", color: "#FEB202" }
      }
    >
      {label}
      <ArrowUpRight size={16} strokeWidth={2.2} aria-hidden />
    </a>
  );
}

function SectionHeading({
  badge,
  title,
  badgeAttr,
  titleAttr,
  align = "left",
  dark = false,
}: {
  badge?: string;
  title?: string;
  badgeAttr?: string;
  titleAttr?: string;
  align?: "left" | "center";
  dark?: boolean;
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {badge ? (
        <Reveal className={align === "center" ? "flex justify-center" : ""}>
          <SectionBadge data-sanity={badgeAttr}>{badge}</SectionBadge>
        </Reveal>
      ) : null}
      {title ? (
        <Reveal delay={80}>
          <h2
            data-sanity={titleAttr}
            className="mt-5 font-display text-[1.8rem] leading-[1.12] font-extrabold tracking-tight md:text-4xl"
            style={{ color: dark ? "#F5F4F0" : "#232323" }}
          >
            {title}
          </h2>
        </Reveal>
      ) : null}
    </div>
  );
}

function XpFuture() {
  const { page, settings } = Route.useLoaderData() as {
    page: XpFutureDoc | null;
    settings: SiteSettings | null;
  };

  const heroParagraphs = paragraphsOf(page?.heroParagraphs);
  const introParagraphs = paragraphsOf(page?.introParagraphs);
  const aboutParagraphs = paragraphsOf(page?.aboutParagraphs);
  const finalParagraphs = paragraphsOf(page?.finalParagraphs);
  const journeyItems = (page?.journeyItems ?? []).filter((i) => clean(i.title) || clean(i.description));
  const programItems = (page?.programItems ?? []).filter((i) => clean(i.title) || clean(i.description));
  const audienceItems = (page?.audienceItems ?? []).map((i) => clean(i)).filter(Boolean);
  const requirementItems = (page?.requirementsItems ?? []).filter(
    (i) => clean(i.title) || clean(i.description),
  );
  const videos = (page?.videos ?? []).filter((v) => clean(v.url));
  const heroImage = sanityImageUrl(page?.heroImage as never, 1200);

  return (
    <main className="min-h-screen bg-background">
      <SiteHeader variant="dark" settings={settings} />

      {/* ——— Hero ——— */}
      <section className="relative isolate overflow-hidden pb-20 pt-32 md:pb-28 md:pt-40">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(1100px 620px at 78% 12%, rgba(254,178,2,0.16), transparent 60%), linear-gradient(180deg, #111111 0%, #161616 100%)",
          }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 opacity-[0.35]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            maskImage: "radial-gradient(circle at 50% 30%, #000 30%, transparent 78%)",
          }}
        />

        <div className="mx-auto w-full max-w-[1200px] px-5 md:px-8">
          <div className={`grid items-center gap-12 ${heroImage ? "lg:grid-cols-[1.15fr_0.85fr]" : ""}`}>
            <div>
              {page?.heroBadge ? (
                <Reveal>
                  <p
                    data-sanity={at("heroBadge")}
                    className="font-display text-[0.7rem] font-extrabold tracking-[0.28em] uppercase"
                    style={{ color: "#FEB202" }}
                  >
                    {page.heroBadge}
                  </p>
                </Reveal>
              ) : null}

              <Reveal delay={80}>
                <h1
                  data-sanity={at("heroTitle")}
                  className="mt-6 max-w-3xl font-display text-[2.1rem] leading-[1.06] font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.4rem]"
                >
                  {page?.heroTitle}
                </h1>
              </Reveal>

              <div className="mt-7 max-w-2xl space-y-4">
                {heroParagraphs.map((p, i) => (
                  <Reveal key={i} delay={140 + i * 60}>
                    <p
                      data-sanity={at(`heroParagraphs[${i}]`)}
                      className="font-sans text-[0.95rem] leading-relaxed md:text-base"
                      style={{ color: "rgba(245,244,240,0.72)" }}
                    >
                      {p}
                    </p>
                  </Reveal>
                ))}
              </div>

              {page?.heroHighlight ? (
                <Reveal delay={320}>
                  <p
                    data-sanity={at("heroHighlight")}
                    className="mt-7 inline-flex items-center gap-2 rounded-full border px-4 py-2 font-sans text-xs tracking-[0.12em] uppercase"
                    style={{ borderColor: "rgba(254,178,2,0.35)", color: "rgba(245,244,240,0.8)" }}
                  >
                    <span aria-hidden className="size-1.5 rounded-full" style={{ background: "#FEB202" }} />
                    {page.heroHighlight}
                  </p>
                </Reveal>
              ) : null}

              {page?.heroCta?.label ? (
                <Reveal delay={380}>
                  <div className="mt-9">
                    <CtaButton
                      cta={page.heroCta}
                      settings={settings}
                      label={clean(page.heroCta.label)}
                      attr={at("heroCta.label")}
                    />
                  </div>
                </Reveal>
              ) : null}
            </div>

            {heroImage ? (
              <Reveal delay={200} className="justify-self-center lg:justify-self-end">
                <img
                  src={heroImage}
                  alt={clean((page?.heroImage as { alt?: string } | undefined)?.alt) || "XP Future"}
                  width={1200}
                  height={1200}
                  loading="lazy"
                  data-sanity={at("heroImage")}
                  className="w-full max-w-[420px] rounded-3xl object-cover shadow-[0_30px_80px_rgba(0,0,0,0.5)]"
                />
              </Reveal>
            ) : null}
          </div>
        </div>
      </section>

      {/* ——— Um novo caminho ——— */}
      {(page?.introTitle || introParagraphs.length > 0) && (
        <section className="relative overflow-hidden py-16 md:py-24" style={{ background: "#FFFFFF" }}>
          <div className="mx-auto w-full max-w-[1200px] px-5 md:px-8">
            <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
              <div>
                <SectionHeading
                  badge={page?.introBadge}
                  title={page?.introTitle}
                  badgeAttr={at("introBadge")}
                  titleAttr={at("introTitle")}
                />
                {page?.introStat ? (
                  <Reveal delay={160}>
                    <p
                      data-sanity={at("introStat")}
                      className="mt-8 border-l-2 pl-5 font-display text-lg font-bold leading-snug"
                      style={{ borderColor: "#FEB202", color: "#232323" }}
                    >
                      {page.introStat}
                    </p>
                  </Reveal>
                ) : null}
              </div>
              <div className="space-y-5">
                {introParagraphs.map((p, i) => (
                  <Reveal key={i} delay={i * 70}>
                    <p
                      data-sanity={at(`introParagraphs[${i}]`)}
                      className="font-sans text-[0.95rem] leading-relaxed md:text-base"
                      style={{ color: "#555555" }}
                    >
                      {p}
                    </p>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ——— Jornada ——— */}
      {journeyItems.length > 0 && (
        <section className="relative overflow-hidden py-16 md:py-24" style={{ background: "#F1F0ED" }}>
          <div className="mx-auto w-full max-w-[1200px] px-5 md:px-8">
            <SectionHeading
              badge={page?.journeyBadge}
              title={page?.journeyTitle}
              badgeAttr={at("journeyBadge")}
              titleAttr={at("journeyTitle")}
            />
            <div className="mt-12 grid gap-5 sm:grid-cols-2">
              {journeyItems.map((item, i) => (
                <Reveal key={item._key || i} delay={(i % 2) * 80}>
                  <article className="h-full rounded-2xl bg-white p-7 shadow-[0_10px_40px_rgba(17,17,17,0.05)]">
                    <span
                      className="font-display text-xs font-extrabold tracking-[0.2em]"
                      style={{ color: "#FEB202" }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3
                      data-sanity={at(`journeyItems[${i}].title`)}
                      className="mt-3 font-display text-lg font-bold"
                      style={{ color: "#232323" }}
                    >
                      {item.title}
                    </h3>
                    <p
                      data-sanity={at(`journeyItems[${i}].description`)}
                      className="mt-2 font-sans text-sm leading-relaxed"
                      style={{ color: "#666666" }}
                    >
                      {item.description}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
            {page?.journeyNote ? (
              <Reveal delay={120}>
                <p
                  data-sanity={at("journeyNote")}
                  className="mt-9 text-center font-display text-base font-bold"
                  style={{ color: "#232323" }}
                >
                  {page.journeyNote}
                </p>
              </Reveal>
            ) : null}
          </div>
        </section>
      )}

      {/* ——— Diferenciais ——— */}
      {programItems.length > 0 && (
        <section className="relative overflow-hidden py-16 md:py-24" style={{ background: "#161616" }}>
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-40"
            style={{
              background:
                "radial-gradient(700px 380px at 85% 0%, rgba(254,178,2,0.14), transparent 65%)",
            }}
          />
          <div className="relative mx-auto w-full max-w-[1200px] px-5 md:px-8">
            <SectionHeading
              badge={page?.programBadge}
              title={page?.programTitle}
              badgeAttr={at("programBadge")}
              titleAttr={at("programTitle")}
              dark
            />
            {page?.programIntro ? (
              <Reveal delay={100}>
                <p
                  data-sanity={at("programIntro")}
                  className="mt-5 max-w-2xl font-sans text-[0.95rem] leading-relaxed"
                  style={{ color: "rgba(245,244,240,0.65)" }}
                >
                  {page.programIntro}
                </p>
              </Reveal>
            ) : null}

            <div className="mt-12 grid gap-px overflow-hidden rounded-2xl sm:grid-cols-2" style={{ background: "rgba(255,255,255,0.08)" }}>
              {programItems.map((item, i) => (
                <Reveal key={item._key || i} delay={(i % 2) * 80}>
                  <article className="h-full px-7 py-8" style={{ background: "#1B1B1B" }}>
                    <div className="flex items-baseline gap-3">
                      <span
                        className="font-display text-xs font-extrabold tracking-[0.2em]"
                        style={{ color: "#FEB202" }}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3
                        data-sanity={at(`programItems[${i}].title`)}
                        className="font-display text-lg font-bold text-white"
                      >
                        {item.title}
                      </h3>
                    </div>
                    <p
                      data-sanity={at(`programItems[${i}].description`)}
                      className="mt-3 font-sans text-sm leading-relaxed"
                      style={{ color: "rgba(245,244,240,0.62)" }}
                    >
                      {item.description}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ——— Na A.W.A Capital ——— */}
      {(page?.aboutTitle || aboutParagraphs.length > 0) && (
        <section className="relative overflow-hidden py-16 md:py-24" style={{ background: "#FFFFFF" }}>
          <div className="mx-auto w-full max-w-[1000px] px-5 md:px-8">
            <SectionHeading
              badge={page?.aboutBadge}
              title={page?.aboutTitle}
              badgeAttr={at("aboutBadge")}
              titleAttr={at("aboutTitle")}
              align="center"
            />
            <div className="mx-auto mt-8 max-w-3xl space-y-5 text-center">
              {aboutParagraphs.map((p, i) => (
                <Reveal key={i} delay={i * 70}>
                  <p
                    data-sanity={at(`aboutParagraphs[${i}]`)}
                    className="font-sans text-[0.95rem] leading-relaxed md:text-base"
                    style={{ color: "#555555" }}
                  >
                    {p}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ——— Para quem é ——— */}
      {(audienceItems.length > 0 || page?.audienceTitle) && (
        <section className="relative overflow-hidden py-16 md:py-24" style={{ background: "#F1F0ED" }}>
          <div className="mx-auto w-full max-w-[1200px] px-5 md:px-8">
            <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
              <div>
                <SectionHeading
                  badge={page?.audienceBadge}
                  title={page?.audienceTitle}
                  badgeAttr={at("audienceBadge")}
                  titleAttr={at("audienceTitle")}
                />
                {page?.audienceIntro ? (
                  <Reveal delay={120}>
                    <p
                      data-sanity={at("audienceIntro")}
                      className="mt-6 font-sans text-[0.95rem] leading-relaxed"
                      style={{ color: "#555555" }}
                    >
                      {page.audienceIntro}
                    </p>
                  </Reveal>
                ) : null}
                {page?.audienceLead ? (
                  <Reveal delay={180}>
                    <p
                      data-sanity={at("audienceLead")}
                      className="mt-6 font-display text-sm font-bold"
                      style={{ color: "#232323" }}
                    >
                      {page.audienceLead}
                    </p>
                  </Reveal>
                ) : null}
              </div>

              <div>
                <ul className="space-y-3">
                  {audienceItems.map((item, i) => (
                    <Reveal key={i} delay={i * 50}>
                      <li
                        className="flex items-start gap-3 rounded-xl bg-white px-5 py-4"
                        data-sanity={at(`audienceItems[${i}]`)}
                      >
                        <Check
                          size={18}
                          strokeWidth={2.5}
                          aria-hidden
                          className="mt-0.5 shrink-0"
                          style={{ color: "#FEB202" }}
                        />
                        <span className="font-sans text-sm leading-relaxed" style={{ color: "#333333" }}>
                          {item}
                        </span>
                      </li>
                    </Reveal>
                  ))}
                </ul>
                {page?.audienceClosing ? (
                  <Reveal delay={120}>
                    <p
                      data-sanity={at("audienceClosing")}
                      className="mt-6 font-sans text-sm leading-relaxed"
                      style={{ color: "#666666" }}
                    >
                      {page.audienceClosing}
                    </p>
                  </Reveal>
                ) : null}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ——— Requisitos ——— */}
      {requirementItems.length > 0 && (
        <section className="relative overflow-hidden py-16 md:py-24" style={{ background: "#FFFFFF" }}>
          <div className="mx-auto w-full max-w-[1000px] px-5 md:px-8">
            <SectionHeading
              badge={page?.requirementsBadge}
              title={page?.requirementsTitle}
              badgeAttr={at("requirementsBadge")}
              titleAttr={at("requirementsTitle")}
            />
            {page?.requirementsIntro ? (
              <Reveal delay={100}>
                <p
                  data-sanity={at("requirementsIntro")}
                  className="mt-5 max-w-2xl font-sans text-[0.95rem] leading-relaxed"
                  style={{ color: "#555555" }}
                >
                  {page.requirementsIntro}
                </p>
              </Reveal>
            ) : null}

            <div className="mt-10 divide-y" style={{ borderColor: "rgba(17,17,17,0.1)" }}>
              {requirementItems.map((item, i) => (
                <Reveal key={item._key || i} delay={i * 60}>
                  <div
                    className="flex gap-5 border-t py-6"
                    style={{ borderColor: "rgba(17,17,17,0.1)" }}
                  >
                    <span
                      className="font-display text-sm font-extrabold tracking-[0.16em]"
                      style={{ color: "#FEB202" }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3
                        data-sanity={at(`requirementsItems[${i}].title`)}
                        className="font-display text-base font-bold"
                        style={{ color: "#232323" }}
                      >
                        {item.title}
                      </h3>
                      <p
                        data-sanity={at(`requirementsItems[${i}].description`)}
                        className="mt-1 font-sans text-sm leading-relaxed"
                        style={{ color: "#666666" }}
                      >
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ——— Vídeos ——— */}
      {videos.length > 0 && (
        <section className="relative overflow-hidden py-16 md:py-24" style={{ background: "#F1F0ED" }}>
          <div className="mx-auto w-full max-w-[1200px] px-5 md:px-8">
            <SectionHeading
              badge={page?.videosBadge}
              title={page?.videosTitle}
              badgeAttr={at("videosBadge")}
              titleAttr={at("videosTitle")}
            />
            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {videos.map((video, i) => (
                <Reveal key={video._key || i} delay={i * 80}>
                  <a
                    href={clean(video.url)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex h-full flex-col rounded-2xl bg-white p-7 transition-transform duration-300 hover:-translate-y-1"
                  >
                    <span
                      className="inline-flex size-12 items-center justify-center rounded-full"
                      style={{ background: "rgba(254,178,2,0.14)", color: "#FEB202" }}
                    >
                      <Play size={20} strokeWidth={2} aria-hidden fill="currentColor" />
                    </span>
                    <h3
                      data-sanity={at(`videos[${i}].title`)}
                      className="mt-5 font-display text-base font-bold"
                      style={{ color: "#232323" }}
                    >
                      {video.title}
                    </h3>
                    <p
                      data-sanity={at(`videos[${i}].description`)}
                      className="mt-2 font-sans text-sm leading-relaxed"
                      style={{ color: "#666666" }}
                    >
                      {video.description}
                    </p>
                    <span
                      className="mt-5 inline-flex items-center gap-1.5 font-display text-xs font-extrabold tracking-[0.14em] uppercase"
                      style={{ color: "#232323" }}
                    >
                      Assistir
                      <ArrowUpRight size={14} aria-hidden />
                    </span>
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ——— Chamada final ——— */}
      {(page?.finalTitle || finalParagraphs.length > 0) && (
        <section className="relative overflow-hidden py-20 md:py-28" style={{ background: "#111111" }}>
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(800px 420px at 50% 0%, rgba(254,178,2,0.16), transparent 70%)",
            }}
          />
          <div className="relative mx-auto w-full max-w-[820px] px-5 text-center md:px-8">
            <Reveal>
              <h2
                data-sanity={at("finalTitle")}
                className="font-display text-[1.9rem] leading-[1.1] font-extrabold tracking-tight text-white md:text-4xl"
              >
                {page?.finalTitle}
              </h2>
            </Reveal>
            <div className="mx-auto mt-6 max-w-2xl space-y-4">
              {finalParagraphs.map((p, i) => (
                <Reveal key={i} delay={80 + i * 60}>
                  <p
                    data-sanity={at(`finalParagraphs[${i}]`)}
                    className="font-sans text-[0.95rem] leading-relaxed md:text-base"
                    style={{ color: "rgba(245,244,240,0.7)" }}
                  >
                    {p}
                  </p>
                </Reveal>
              ))}
            </div>
            {page?.finalLocation ? (
              <Reveal delay={220}>
                <p
                  data-sanity={at("finalLocation")}
                  className="mt-6 font-sans text-xs tracking-[0.16em] uppercase"
                  style={{ color: "rgba(245,244,240,0.5)" }}
                >
                  {page.finalLocation}
                </p>
              </Reveal>
            ) : null}
            {page?.finalCta?.label ? (
              <Reveal delay={280}>
                <div className="mt-9">
                  <CtaButton
                    cta={page.finalCta}
                    settings={settings}
                    label={clean(page.finalCta.label)}
                    attr={at("finalCta.label")}
                  />
                </div>
              </Reveal>
            ) : null}
          </div>
        </section>
      )}

      <SiteFooter settings={settings} />
      <WhatsappFloat settings={settings} />
    </main>
  );
}
