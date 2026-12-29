import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { BotaoWhatsapp, Estrutura } from "@/components/comercial/estrutura";
import { Titulo } from "@/components/movimento/titulo";
import { cidades, nomeEmpresa, servicos, siteUrl } from "@/lib/comercial";

type Props = { params: Promise<{ cidade: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return cidades.map((c) => ({ cidade: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { cidade } = await params;
  const c = cidades.find((i) => i.slug === cidade);
  if (!c) return {};
  const url = `/atendimento/${c.slug}`;
  return {
    title: c.titulo,
    description: c.descricao,
    alternates: { canonical: url },
    openGraph: { type: "website", locale: "pt_BR", siteName: nomeEmpresa, title: c.titulo, description: c.descricao, url, images: ["/opengraph-image"] },
  };
}

export default async function Page({ params }: Props) {
  const { cidade } = await params;
  const c = cidades.find((i) => i.slug === cidade);
  if (!c) notFound();

  const mensagem = `Olá Raphael, sou de ${c.nome} e quero conversar sobre um projeto.`;
  const dados = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: c.titulo,
    description: c.descricao,
    url: `${siteUrl}/atendimento/${c.slug}`,
    provider: { "@id": `${siteUrl}/#servico` },
    areaServed: { "@type": "City", name: `${c.nome}, MG` },
  };

  return (
    <Estrutura mensagem={mensagem}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(dados) }} />
      <section className="bg-[#eaf3ed]">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 lg:py-20">
          <Titulo texto={c.h1} className="max-w-[20ch] text-balance text-4xl font-extrabold leading-[1.1] tracking-[-0.025em] sm:text-5xl" />
          <p className="entra mt-6 max-w-[60ch] text-lg leading-relaxed text-[#3d5046]">{c.lead}</p>
          <div style={{ "--i": 1 } as CSSProperties} className="entra mt-8"><BotaoWhatsapp mensagem={mensagem}>Chamar no WhatsApp</BotaoWhatsapp></div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl space-y-16 px-5 py-16 sm:px-8 lg:space-y-24 lg:py-24">
        <section>
          <h2 data-revela="" className="text-balance text-3xl font-bold tracking-tight">Onde eu posso ajudar</h2>
          <ul className="mt-8 border-t border-[#d5e0d9]">
            {c.situacoes.map((s) => {
              const servico = servicos.find((i) => i.slug === s.servico)!;
              return (
                <li key={s.titulo} data-revela="linha" className="grid gap-2 border-b border-[#d5e0d9] py-6 md:grid-cols-[1fr_1.6fr_auto] md:items-baseline md:gap-8">
                  <h3 className="text-xl font-bold tracking-tight">{s.titulo}</h3>
                  <p className="max-w-[60ch] leading-relaxed text-[#3d5046]">{s.texto}</p>
                  <Link href={`/servicos/${servico.slug}`} className="py-1 font-semibold text-[#0f6b3f] underline underline-offset-4">{servico.nome}</Link>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="grid gap-8 md:grid-cols-[1fr_1.4fr]">
          <h2 data-revela="" className="text-balance text-3xl font-bold tracking-tight">Como é o atendimento em {c.nome}</h2>
          <div data-revela="" className="max-w-[62ch] space-y-4 text-lg leading-relaxed text-[#3d5046]">
            <p>{c.atendimento}</p>
            <p>Também atendo {cidades.filter((o) => o.slug !== c.slug).map((o, i) => (
              <span key={o.slug}>{i > 0 && " e "}<Link href={`/atendimento/${o.slug}`} className="font-semibold text-[#0f6b3f] underline underline-offset-4">{o.nome}</Link></span>
            ))}.</p>
          </div>
        </section>
      </div>
    </Estrutura>
  );
}
