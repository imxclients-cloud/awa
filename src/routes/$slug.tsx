import { createFileRoute, notFound } from "@tanstack/react-router";

import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { WhatsappFloat } from "@/components/whatsapp-float";
import { FreeBlock } from "@/components/free-blocks";
import { buildSeoMeta, siteOrigin } from "@/lib/seo-meta";
import { loadFreePage } from "@/lib/page-data.server";
import type { SiteSettings } from "@/lib/sanity";

/**
 * Páginas criadas no CMS em "Páginas livres".
 * O endereço da página (slug) vira a rota: /nome-da-pagina.
 * Rotas fixas do site têm prioridade sobre esta.
 */
export const Route = createFileRoute("/$slug")({
  loader: async ({ params }) => {
    const data = await loadFreePage({ data: { slug: params.slug } });
    if (!data.page) throw notFound();
    return data;
  },
  head: ({ loaderData }) => {
    const page = loaderData?.page;
    const slug = page?.slug || "";
    return buildSeoMeta({
      defaults: {
        title: page?.title ? `${page.title} — A.W.A Capital` : "A.W.A Capital",
        description:
          "A.W.A Capital: assessoria de investimentos, planejamento patrimonial e soluções financeiras para pessoas, famílias e empresas.",
        ogTitle: page?.title ? `${page.title} — A.W.A Capital` : "A.W.A Capital",
        ogDescription:
          "Assessoria de investimentos e planejamento patrimonial para pessoas, famílias e empresas.",
      },
      page: page?.seo ?? null,
      site: (loaderData?.settings as SiteSettings | null)?.defaultSeo ?? null,
      pageUrl: `${siteOrigin()}/${slug}`,
    });
  },
  component: FreePage,
});

function FreePage() {
  const { page, settings } = Route.useLoaderData();
  const blocks = (page?.blocks ?? []).filter((b) => Boolean(b?._type));

  return (
    <main className="min-h-screen bg-surface-light">
      <SiteHeader variant="light" settings={settings} />
      {blocks.map((block, i) => (
        <FreeBlock
          key={block._key ?? i}
          block={block}
          doc={{ id: page!._id, type: "freePage" }}
          settings={settings}
          first={i === 0}
        />
      ))}
      <SiteFooter settings={settings} />
      <WhatsappFloat settings={settings} />
    </main>
  );
}
