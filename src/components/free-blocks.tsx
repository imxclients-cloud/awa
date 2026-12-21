/**
 * Blocos das páginas criadas no CMS ("Páginas livres").
 * Cada bloco usa o mesmo visual das seções do site.
 */
import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";

import { Reveal } from "@/components/reveal";
import { SectionBadge } from "@/components/section-badge";
import { clean, editAttr, type DocRef } from "@/lib/sanity-attr";
import { resolveCtaHref, sanityImageUrl, type SanityCta, type SiteSettings } from "@/lib/sanity";
import { isValidPhoneBr, maskPhoneBr } from "@/lib/phone-br";
import type { FreePageBlock } from "@/lib/page-data.server";

const WHATSAPP_FALLBACK = "Olá, vim do site e gostaria de falar com a equipe da A.W.A Capital.";

const sectionTop = (first: boolean) => (first ? "pt-32 md:pt-40" : "pt-6 md:pt-8");

function BlockButton({
  cta,
  settings,
  attr,
  dark = false,
}: {
  cta?: SanityCta | null;
  settings?: SiteSettings | null;
  attr: string;
  dark?: boolean;
}) {
  const label = clean(cta?.label);
  if (!label) return null;
  const href = resolveCtaHref(cta, settings, {
    defaultAction: "whatsapp_especialista",
    fallbackMessage: WHATSAPP_FALLBACK,
  });
  const external = /^https?:\/\//i.test(href);
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      data-sanity={attr}
      className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-display text-sm font-extrabold tracking-wide transition-colors duration-300 hover:brightness-95"
      style={{
        background: dark ? "#FEB202" : "#232323",
        color: dark ? "#111111" : "#FFFFFF",
      }}
    >
      {label}
      <ArrowUpRight size={16} strokeWidth={2.2} aria-hidden />
    </a>
  );
}

function BlockHead({
  badge,
  title,
  subtitle,
  at,
  center = false,
}: {
  badge?: string;
  title?: string;
  subtitle?: string;
  at: (path: string) => string | undefined;
  center?: boolean;
}) {
  const b = clean(badge);
  const t = clean(title);
  const s = clean(subtitle);
  if (!b && !t && !s) return null;
  return (
    <div className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {b ? (
        <Reveal className={center ? "flex justify-center" : ""}>
          <SectionBadge data-sanity={at("badge")}>{badge}</SectionBadge>
        </Reveal>
      ) : null}
      {t ? (
        <Reveal delay={80}>
          <h2
            data-sanity={at("title")}
            className="mt-5 font-display text-[1.7rem] leading-[1.12] font-extrabold tracking-tight text-ink md:text-[2.2rem]"
          >
            {title}
          </h2>
        </Reveal>
      ) : null}
      {s ? (
        <Reveal delay={140}>
          <p
            data-sanity={at("subtitle")}
            className="mt-5 whitespace-pre-line font-sans text-base leading-relaxed text-ink-muted md:text-lg"
          >
            {subtitle}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}

function BlockImage({
  block,
  attr,
  className,
  width = 1000,
}: {
  block: FreePageBlock;
  attr: string;
  className?: string;
  width?: number;
}) {
  const src = sanityImageUrl(block.image as never, width);
  if (!src) return null;
  return (
    <div
      className={`relative overflow-hidden rounded-3xl border border-ink-hairline bg-glass-on-light ${className ?? ""}`}
    >
      <img
        src={src}
        alt={clean((block.image as { alt?: string } | undefined)?.alt)}
        loading="lazy"
        data-sanity={attr}
        className="h-full w-full object-cover"
      />
    </div>
  );
}

// ——— Topo ———
export function FreeHeroBlock({
  block,
  doc,
  settings,
  first,
}: {
  block: FreePageBlock;
  doc: DocRef;
  settings?: SiteSettings | null;
  first: boolean;
}) {
  const at = (path: string) => editAttr(doc, `blocks[_key=="${block._key}"].${path}`);
  const eyebrow = clean(block.eyebrow);
  const hasImage = Boolean(sanityImageUrl(block.image as never, 100));
  return (
    <section
      className={`relative overflow-hidden pb-12 ${sectionTop(first)} md:pb-16 lg:pb-20`}
      style={{ background: "linear-gradient(180deg, #F9F9FA 0%, #F1EEE1 100%)" }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(70% 55% at 80% 10%, rgba(254,178,2,0.18), rgba(254,178,2,0) 65%)",
        }}
      />
      <div className="relative mx-auto w-full max-w-[1280px] px-5 md:px-8">
        <div className={`grid items-center gap-10 ${hasImage ? "lg:grid-cols-[1.1fr_0.9fr]" : ""}`}>
          <div>
            {eyebrow ? (
              <Reveal>
                <p
                  data-sanity={at("eyebrow")}
                  className="font-display text-xs font-extrabold tracking-[0.28em] text-accent uppercase"
                >
                  {eyebrow}
                </p>
              </Reveal>
            ) : null}
            <Reveal delay={60}>
              <h1
                data-sanity={at("title")}
                className="mt-4 max-w-3xl font-display text-[2.1rem] leading-[1.06] font-extrabold tracking-tight text-ink sm:text-5xl lg:text-[3.2rem]"
              >
                {block.title}
              </h1>
            </Reveal>
            {clean(block.subtitle) ? (
              <Reveal delay={120}>
                <p
                  data-sanity={at("subtitle")}
                  className="mt-6 max-w-xl whitespace-pre-line font-sans text-base leading-relaxed text-ink-muted md:text-lg"
                >
                  {block.subtitle}
                </p>
              </Reveal>
            ) : null}
            <Reveal delay={180}>
              <div className="mt-8">
                <BlockButton cta={block.cta} settings={settings} attr={at("cta.label")} />
              </div>
            </Reveal>
          </div>
          <BlockImage
            block={block}
            attr={at("image")}
            className="aspect-[4/3] w-full"
            width={1000}
          />
        </div>
      </div>
    </section>
  );
}

// ——— Só título e texto ———
export function FreeTextBlock({
  block,
  doc,
  first,
}: {
  block: FreePageBlock;
  doc: DocRef;
  first: boolean;
}) {
  const at = (path: string) => editAttr(doc, `blocks[_key=="${block._key}"].${path}`);
  const center = block.align !== "left";
  return (
    <section className={`pb-10 ${sectionTop(first)} md:pb-14`}>
      <div className="mx-auto w-full max-w-[1000px] px-5 md:px-8">
        <BlockHead
          badge={block.badge}
          title={block.title}
          subtitle={block.subtitle}
          at={at}
          center={center}
        />
        {clean(block.body) ? (
          <Reveal delay={160}>
            <p
              data-sanity={at("body")}
              className={`mt-6 whitespace-pre-line font-sans text-base leading-relaxed text-ink-muted md:text-lg ${
                center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"
              }`}
            >
              {block.body}
            </p>
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}

// ——— Texto com imagem ———
export function FreeTextImageBlock({
  block,
  doc,
  settings,
  first,
}: {
  block: FreePageBlock;
  doc: DocRef;
  settings?: SiteSettings | null;
  first: boolean;
}) {
  const at = (path: string) => editAttr(doc, `blocks[_key=="${block._key}"].${path}`);
  const imageLeft = block.imagePosition === "left";
  const hasImage = Boolean(sanityImageUrl(block.image as never, 100));
  return (
    <section className={`pb-12 ${sectionTop(first)} md:pb-16`}>
      <div className="mx-auto w-full max-w-[1200px] px-5 md:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className={imageLeft ? "lg:order-2" : ""}>
            <BlockHead badge={block.badge} title={block.title} at={at} />
            {clean(block.body) ? (
              <Reveal delay={140}>
                <p
                  data-sanity={at("body")}
                  className="mt-6 whitespace-pre-line font-sans text-base leading-relaxed text-ink-muted md:text-lg"
                >
                  {block.body}
                </p>
              </Reveal>
            ) : null}
            <Reveal delay={200}>
              <div className="mt-7">
                <BlockButton cta={block.cta} settings={settings} attr={at("cta.label")} />
              </div>
            </Reveal>
          </div>
          <BlockImage
            block={block}
            attr={at("image")}
            className={`aspect-[4/3] w-full ${hasImage ? "" : "hidden"} ${
              imageLeft ? "lg:order-1" : ""
            }`}
            width={1000}
          />
        </div>
      </div>
    </section>
  );
}

// ——— Título e imagem ———
export function FreeImageTitleBlock({
  block,
  doc,
  first,
}: {
  block: FreePageBlock;
  doc: DocRef;
  first: boolean;
}) {
  const at = (path: string) => editAttr(doc, `blocks[_key=="${block._key}"].${path}`);
  return (
    <section className={`pb-12 ${sectionTop(first)} md:pb-16`}>
      <div className="mx-auto w-full max-w-[1200px] px-5 md:px-8">
        <BlockHead
          badge={block.badge}
          title={block.title}
          subtitle={block.subtitle}
          at={at}
          center
        />
        <Reveal delay={160}>
          <BlockImage
            block={block}
            attr={at("image")}
            className="mx-auto mt-8 aspect-[16/9] w-full max-w-[1100px]"
            width={1400}
          />
        </Reveal>
      </div>
    </section>
  );
}

// ——— Cartões ———
export function FreeCardsBlock({
  block,
  doc,
  first,
}: {
  block: FreePageBlock;
  doc: DocRef;
  first: boolean;
}) {
  const at = (path: string) => editAttr(doc, `blocks[_key=="${block._key}"].${path}`);
  const items = (block.items ?? []).filter((i) => clean(i.title) || clean(i.description));
  if (!clean(block.title) && !clean(block.subtitle) && items.length === 0) return null;
  return (
    <section className={`pb-12 ${sectionTop(first)} md:pb-16`}>
      <div className="mx-auto w-full max-w-[1200px] px-5 md:px-8">
        <BlockHead
          badge={block.badge}
          title={block.title}
          subtitle={block.subtitle}
          at={at}
          center
        />
        {items.length > 0 ? (
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item, i) => (
              <Reveal key={item._key ?? i} delay={80 + i * 60} className="h-full">
                <div className="flex h-full flex-col gap-3 rounded-2xl border border-ink-hairline bg-white/85 p-6 backdrop-blur-sm transition-shadow hover:shadow-md">
                  <p
                    data-sanity={at(`items[_key=="${item._key}"].title`)}
                    className="font-display text-base font-bold leading-snug text-ink"
                  >
                    {item.title}
                  </p>
                  {clean(item.description) ? (
                    <p
                      data-sanity={at(`items[_key=="${item._key}"].description`)}
                      className="font-sans text-sm leading-relaxed text-ink-muted"
                    >
                      {item.description}
                    </p>
                  ) : null}
                </div>
              </Reveal>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}

// ——— Formulário ———
type Status = "idle" | "sending" | "success" | "error";

function LeadForm({
  block,
  at,
}: {
  block: FreePageBlock;
  at: (path: string) => string | undefined;
}) {
  const [form, setForm] = useState({ nome: "", email: "", telefone: "", website: "" });
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const submitLabel = clean(block.submitLabel) || "Enviar";
  const successMessage =
    clean(block.successMessage) || "Recebemos seus dados. Nossa equipe entra em contato em breve.";

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;
    setErrorMsg("");

    if (form.nome.trim().length < 2) {
      setStatus("error");
      setErrorMsg("Informe seu nome completo.");
      return;
    }
    if (!/[^\s@]+@[^\s@]+\.[^\s@]+/.test(form.email.trim())) {
      setStatus("error");
      setErrorMsg("Informe um e-mail válido.");
      return;
    }
    if (!isValidPhoneBr(form.telefone)) {
      setStatus("error");
      setErrorMsg("Informe um telefone válido com DDD. Ex.: (11) 98765-4321");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nome: form.nome,
          email: form.email,
          telefone: form.telefone,
          source: "pagina-livre",
          website: form.website,
        }),
      });
      const payload = (await res.json().catch(() => ({}))) as { ok?: boolean; message?: string };
      if (!res.ok || !payload.ok) throw new Error(payload.message || "Falha ao enviar");
      setStatus("success");
      setForm({ nome: "", email: "", telefone: "", website: "" });
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Não foi possível enviar.");
    }
  };

  const inputClass =
    "rounded-xl border border-ink-hairline bg-white px-4 py-3 font-sans text-sm text-ink outline-none focus:border-accent";
  const labelClass = "flex flex-col gap-1.5 text-left font-sans text-xs font-semibold tracking-wide text-ink uppercase";

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-ink-hairline bg-white p-6 shadow-sm md:p-8"
      noValidate
    >
      <h3
        data-sanity={at("formTitle")}
        className="font-display text-lg font-extrabold tracking-tight text-ink md:text-xl"
      >
        {clean(block.formTitle)}
      </h3>

      <input
        type="text"
        name="website"
        value={form.website}
        onChange={(e) => setForm((f) => ({ ...f, website: e.target.value }))}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        className="absolute left-[-9999px] h-0 w-0 opacity-0"
      />

      <div className="mt-6 flex flex-col gap-4">
        <label className={labelClass}>
          Nome
          <input
            required
            value={form.nome}
            onChange={(e) => setForm((f) => ({ ...f, nome: e.target.value }))}
            className={inputClass}
          />
        </label>
        <label className={labelClass}>
          E-mail
          <input
            required
            type="email"
            value={form.email}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
            className={inputClass}
          />
        </label>
        <label className={labelClass}>
          Telefone
          <input
            type="tel"
            name="telefone"
            value={form.telefone}
            onChange={(e) => setForm((f) => ({ ...f, telefone: maskPhoneBr(e.target.value) }))}
            inputMode="numeric"
            autoComplete="tel"
            maxLength={16}
            className={inputClass}
          />
        </label>

        {status === "success" ? (
          <p
            data-sanity={at("successMessage")}
            className="mt-2 font-sans text-sm font-medium text-green-700"
            role="status"
          >
            {successMessage}
          </p>
        ) : null}
        {status === "error" ? (
          <p className="mt-2 font-sans text-sm font-medium text-red-600" role="alert">
            {errorMsg}
          </p>
        ) : null}

        <button
          type="submit"
          disabled={status === "sending"}
          className="mt-2 inline-flex items-center justify-center rounded-full px-7 py-3.5 font-sans text-sm font-semibold text-white transition-transform duration-300 hover:-translate-y-0.5 disabled:opacity-60"
          style={{ background: "#232323" }}
        >
          {status === "sending" ? (
            "Enviando…"
          ) : (
            <span data-sanity={at("submitLabel")}>{submitLabel}</span>
          )}
        </button>
      </div>
    </form>
  );
}

export function FreeFormBlock({
  block,
  doc,
  first,
}: {
  block: FreePageBlock;
  doc: DocRef;
  first: boolean;
}) {
  const at = (path: string) => editAttr(doc, `blocks[_key=="${block._key}"].${path}`);
  return (
    <section
      className={`pb-12 ${sectionTop(first)} md:pb-16`}
      style={{ background: "linear-gradient(180deg, #F9F9FA 0%, #F5F3EA 100%)" }}
    >
      <div className="mx-auto w-full max-w-[1200px] px-5 md:px-8">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)] lg:gap-16">
          <div>
            <BlockHead badge={block.badge} title={block.title} subtitle={block.subtitle} at={at} />
          </div>
          <Reveal delay={120}>
            <LeadForm block={block} at={at} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

// ——— Chamada final ———
export function FreeCtaBlock({
  block,
  doc,
  settings,
  first,
}: {
  block: FreePageBlock;
  doc: DocRef;
  settings?: SiteSettings | null;
  first: boolean;
}) {
  const at = (path: string) => editAttr(doc, `blocks[_key=="${block._key}"].${path}`);
  return (
    <section className={`pb-14 ${sectionTop(first)} md:pb-20`}>
      <div className="mx-auto w-full max-w-[1200px] px-5 md:px-8">
        <div
          className="relative overflow-hidden rounded-3xl px-6 py-12 text-center md:px-14 md:py-16"
          style={{
            background:
              "radial-gradient(80% 120% at 50% 0%, rgba(254,178,2,0.18), transparent 60%), #232323",
          }}
        >
          <Reveal>
            <h2
              data-sanity={at("title")}
              className="mx-auto max-w-2xl font-display text-[1.8rem] leading-[1.12] font-extrabold tracking-tight text-white md:text-[2.4rem]"
            >
              {block.title}
            </h2>
          </Reveal>
          {clean(block.body) ? (
            <Reveal delay={100}>
              <p
                data-sanity={at("body")}
                className="mx-auto mt-5 max-w-xl whitespace-pre-line font-sans text-base leading-relaxed md:text-lg"
                style={{ color: "rgba(245,244,240,0.75)" }}
              >
                {block.body}
              </p>
            </Reveal>
          ) : null}
          <Reveal delay={160}>
            <div className="mt-8 flex justify-center">
              <BlockButton cta={block.cta} settings={settings} attr={at("cta.label")} dark />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/** Desenha um bloco pelo tipo. Blocos desconhecidos são ignorados. */
export function FreeBlock({
  block,
  doc,
  settings,
  first,
}: {
  block: FreePageBlock;
  doc: DocRef;
  settings?: SiteSettings | null;
  first: boolean;
}) {
  switch (block._type) {
    case "freeHeroBlock":
      return <FreeHeroBlock block={block} doc={doc} settings={settings} first={first} />;
    case "freeTextBlock":
      return <FreeTextBlock block={block} doc={doc} first={first} />;
    case "freeTextImageBlock":
      return <FreeTextImageBlock block={block} doc={doc} settings={settings} first={first} />;
    case "freeImageTitleBlock":
      return <FreeImageTitleBlock block={block} doc={doc} first={first} />;
    case "freeCardsBlock":
      return <FreeCardsBlock block={block} doc={doc} first={first} />;
    case "freeFormBlock":
      return <FreeFormBlock block={block} doc={doc} first={first} />;
    case "freeCtaBlock":
      return <FreeCtaBlock block={block} doc={doc} settings={settings} first={first} />;
    default:
      return null;
  }
}
