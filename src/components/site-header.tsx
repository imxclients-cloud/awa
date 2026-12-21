import { clean } from "@/lib/sanity-attr";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Link, useLocation } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { WHATSAPP_ESPECIALISTA, TELEFONE_ESPECIALISTA } from "@/lib/contact";
import { buildWhatsappUrl, sanityImageUrl, type SiteSettings } from "@/lib/sanity";
import { Doc, sanityAttr } from "@/lib/sanity-attr";

/** Âncoras da página inicial — navegam para "/" e rolam até a seção correspondente. */
const navItems = [
  { label: "Sobre nós", to: "/", hash: "sobre" },
  { label: "Investimentos", to: "/", hash: "investimentos" },
  { label: "Soluções para Famílias", to: "/", hash: "familias" },
  { label: "Soluções para Empresas", to: "/", hash: "empresas" },
  { label: "Trabalhe conosco", to: "/", hash: "trabalhe-conosco" },
] as const;

export function SiteHeader({
  variant = "dark",
  settings,
}: {
  variant?: "dark" | "light";
  settings?: SiteSettings | null;
} = {}) {

  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const isLight = variant === "light";

  /** Rotas fixas conhecidas do router (recebem navegação interna do TanStack). */
  const staticRoutes = new Set([
    "/",
    "/assessores",
    "/xp-future",
    "/termos-de-uso",
    "/politica-de-privacidade",
    "/avisos-legais",
    "/informacoes-regulatorias",
  ]);

  const resolvedNav =
    settings?.mainNav && settings.mainNav.length > 0
      ? settings.mainNav.map((item) => {
          const internalPath =
            item.linkType === "internal"
              ? item.internalPageSlug
                ? `/${item.internalPageSlug}`
                : item.internalPath || "/"
              : "/";
          return {
            id: item._id,
            label: item.label || "",
            to: internalPath,
            hash: item.linkType === "hash" ? item.hash : undefined,
            href: item.linkType === "external" ? item.href : undefined,
            external: item.linkType === "external",
            dynamic: item.linkType === "internal" && !staticRoutes.has(internalPath),
            labelAttr: item._id
              ? sanityAttr(item._id, "menuItem", "label")
              : undefined,
          };
        })
      : navItems.map((item) => ({
          id: undefined as string | undefined,
          label: item.label,
          to: item.to,
          hash: item.hash,
          href: undefined as string | undefined,
          external: false,
          dynamic: false,
          labelAttr: undefined as string | undefined,
        }));

  const location = useLocation();
  const currentPath = location?.pathname || "/";

  // 1) versão associada à página atual; 2) cabeçalho claro sem associação usa a
  // versão das páginas internas claras (/assessores); 3) primeira cadastrada.
  const variants = settings?.logoVariants && settings.logoVariants.length > 0 ? settings.logoVariants : null;
  const matchedVariant = variants
    ? variants.find((v) => Array.isArray(v.pages) && v.pages.some((p) => p === currentPath || p === "*")) ||
      (isLight
        ? variants.find((v) => Array.isArray(v.pages) && v.pages.includes("/assessores"))
        : undefined) ||
      variants[0]
    : null;

  const baseLogo = matchedVariant?.logo;

  // Usa o mesmo logo para ambos os modos
  const logoObj = baseLogo as { alt?: string } | undefined;
  const logoSrc = sanityImageUrl(logoObj as never, 240);

  const whatsappHref = buildWhatsappUrl(
    settings?.phoneEspecialista,
    settings?.messageEspecialista || settings?.headerCta?.whatsappMessage,
    TELEFONE_ESPECIALISTA,
    "",
  );
  const ctaLabel = settings?.headerCta?.label ?? "";
  const ctaHref =
    settings?.headerCta?.action === "custom" && settings.headerCta.customLink?.href
      ? settings.headerCta.customLink.href
      : whatsappHref;

  const logoAttr = matchedVariant?._key
    ? sanityAttr(
        Doc.headerLogo.id,
        Doc.headerLogo.type,
        `logoVariants[_key=="${matchedVariant._key}"].logo`,
      )
    : undefined;
  const ctaAttr = settings?.headerCta?.label
    ? sanityAttr(Doc.headerCta.id, Doc.headerCta.type, "headerCta.label")
    : undefined;


  const logoClass = "h-7 w-auto md:h-8";
  const navLinkClass = isLight
    ? "group relative font-sans text-sm text-ink/80 transition-colors hover:text-ink"
    : "group relative font-sans text-sm text-foreground/85 transition-colors hover:text-foreground";
  const scrolledClass = isLight
    ? "bg-white/85 border-b border-ink-hairline backdrop-blur-glass"
    : "bg-glass-dark border-b border-hairline backdrop-blur-glass";
  const overlayClass = isLight ? "bg-white" : "bg-background";
  const overlayTextClass = isLight ? "text-ink" : "text-foreground";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? scrolledClass : "bg-transparent"
      }`}
    >
      <div className="mx-auto grid h-20 max-w-[1280px] grid-cols-[auto_1fr_auto] items-center gap-4 px-5 md:px-8 lg:grid-cols-[auto_1fr_auto]">
        <button
          type="button"
          aria-label="Abrir menu"
          onClick={() => setOpen(true)}
          className={`${overlayTextClass} lg:hidden`}
        >
          <Menu size={24} strokeWidth={1.5} />
        </button>

        <Link to="/" className="flex justify-center lg:justify-start" aria-label="A.W.A Capital">
          {logoSrc && <img src={logoSrc} alt={clean(logoObj?.alt)} className={logoClass} width={338} height={52} data-sanity={logoAttr} />}
        </Link>

        <nav className="hidden items-center justify-end gap-6 lg:flex">
          {resolvedNav.map((item) =>
            item.external || item.dynamic ? (
              <a
                key={item.id || item.label}
                href={item.external ? item.href : item.to}
                {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className={navLinkClass}
                {...(item.labelAttr ? { "data-sanity": item.labelAttr } : {})}
              >
                {item.label}
                <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-accent transition-all duration-300 group-hover:w-full" />
              </a>
            ) : (
              <Link
                key={item.id || item.label}
                to={item.to}
                hash={item.hash}
                className={navLinkClass}
                {...(item.labelAttr ? { "data-sanity": item.labelAttr } : {})}
              >
                {item.label}
                <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-accent transition-all duration-300 group-hover:w-full" />
              </Link>
            ),
          )}
        </nav>

        <div className="hidden justify-self-end lg:block">
          <a
            href={ctaHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-full bg-accent px-5 py-2.5 font-sans text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent-hover"
            {...(ctaAttr ? { "data-sanity": ctaAttr } : {})}
          >
            {ctaLabel}
          </a>
        </div>

        <span className="w-6 lg:hidden" aria-hidden />
      </div>

      {open &&
        createPortal(
          <div className={`fixed inset-0 z-[100] flex flex-col ${overlayClass} lg:hidden`}>
            <div
              className={`flex h-20 shrink-0 items-center justify-between border-b px-5 ${
                isLight ? "border-ink-hairline" : "border-hairline"
              }`}
            >
              <img
                src={logoSrc}
                alt="A.W.A Capital"
                className="h-7 w-auto"
                width={338}
                height={52}
              />
              <button
                type="button"
                aria-label="Fechar menu"
                onClick={() => setOpen(false)}
                className={overlayTextClass}
              >
                <X size={24} strokeWidth={1.5} />
              </button>
            </div>
            <nav className="flex flex-1 flex-col gap-1 overflow-y-auto px-5 pt-6">
              {resolvedNav.map((item) =>
                item.external || item.dynamic ? (
                  <a
                    key={item.id || item.label}
                    href={item.external ? item.href : item.to}
                    {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    onClick={() => setOpen(false)}
                    className={`shrink-0 border-b py-4 font-sans text-lg ${
                      isLight ? "border-ink-hairline text-ink" : "border-hairline text-foreground"
                    }`}
                    {...(item.labelAttr ? { "data-sanity": item.labelAttr } : {})}
                  >
                    {item.label}
                  </a>
                ) : (
                  <Link
                    key={item.id || item.label}
                    to={item.to}
                    hash={item.hash}
                    onClick={() => setOpen(false)}
                    className={`shrink-0 border-b py-4 font-sans text-lg ${
                      isLight ? "border-ink-hairline text-ink" : "border-hairline text-foreground"
                    }`}
                    {...(item.labelAttr ? { "data-sanity": item.labelAttr } : {})}
                  >
                    {item.label}
                  </Link>
                ),
              )}
            </nav>
            <div className="shrink-0 p-5 pb-10">
              <a
                href={ctaHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="flex w-full items-center justify-center rounded-full bg-accent px-6 py-4 font-sans text-base font-semibold text-accent-foreground"
              >
                {ctaLabel}
              </a>
            </div>
          </div>,
          document.body,
        )}
    </header>
  );
}
