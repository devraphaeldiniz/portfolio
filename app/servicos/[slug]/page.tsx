import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { BotaoWhatsapp, Estrutura, Perguntas } from "@/components/comercial/estrutura";
import { CartaoExemplo } from "@/components/comercial/exemplo";
import { Titulo } from "@/components/movimento/titulo";
import { areaAtendida, exemplos, nomeEmpresa, servicos, siteUrl } from "@/lib/comercial";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return servicos.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = servicos.find((i) => i.slug === slug);
  if (!s) return {};
  const url = `/servicos/${s.slug}`;
  return {
    title: s.titulo,
    description: s.descricao,
    alternates: { canonical: url },
    openGraph: { type: "website", locale: "pt_BR", siteName: nomeEmpresa, title: s.titulo, description: s.descricao, url, images: ["/opengraph-image"] },
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const s = servicos.find((i) => i.slug === slug);
  if (!s) notFound();

  const mensagem = `Olá Raphael, vi no seu site o serviço "${s.nome}" e quero conversar.`;
  const dados = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.nome,
    description: s.descricao,
    url: `${siteUrl}/servicos/${s.slug}`,
    provider: { "@id": `${siteUrl}/#servico` },
    areaServed: areaAtendida,
  };

  return (
    <Estrutura mensagem={mensagem}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(dados) }} />
      <section className="bg-[#eaf3ed]">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 lg:py-20">
          <Titulo texto={s.h1} className="max-w-[24ch] text-balance text-4xl font-extrabold leading-[1.1] tracking-[-0.025em] sm:text-5xl" />
          <p className="entra mt-6 max-w-[60ch] text-lg leading-relaxed text-[#3d5046]">{s.lead}</p>
          <div style={{ "--i": 1 } as CSSProperties} className="entra mt-8"><BotaoWhatsapp mensagem={mensagem}>Chamar no WhatsApp</BotaoWhatsapp></div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl space-y-16 px-5 py-16 sm:px-8 lg:space-y-24 lg:py-24">
        <section className="grid gap-8 md:grid-cols-[1fr_1.4fr]">
          <h2 data-revela="" className="text-balance text-3xl font-bold tracking-tight">Sinais de que está na hora</h2>
          <ul className="border-t border-[#d5e0d9]">
            {s.sinais.map((i) => <li key={i} data-revela="linha" className="border-b border-[#d5e0d9] py-4 text-lg">{i}</li>)}
          </ul>
        </section>

        <section>
          <h2 data-revela="" className="text-3xl font-bold tracking-tight">O que você recebe</h2>
          <dl className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {s.entrega.map((e) => (
              <div key={e.titulo} data-revela="linha" className="border-t-2 border-[#0f6b3f] pt-4">
                <dt className="text-lg font-bold">{e.titulo}</dt>
                <dd className="mt-1 max-w-[55ch] leading-relaxed text-[#3d5046]">{e.texto}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className={s.exemplo ? "grid gap-8 md:grid-cols-[1fr_1.4fr]" : "max-w-[70ch]"}>
          <div>
            <h2 data-revela="" className="text-3xl font-bold tracking-tight">Na prática</h2>
            <p className="mt-4 text-lg leading-relaxed text-[#3d5046]">{s.prova}</p>
          </div>
          {s.exemplo && <CartaoExemplo exemplo={exemplos[s.exemplo]} />}
        </section>

        <section>
          <h2 data-revela="" className="mb-8 text-3xl font-bold tracking-tight">Perguntas comuns</h2>
          <Perguntas itens={s.perguntas} />
        </section>

        <p className="text-lg leading-relaxed text-[#3d5046]">
          Veja também:{" "}
          {servicos.filter((o) => o.slug !== s.slug).map((o, i) => (
            <span key={o.slug}>{i > 0 && ", "}<Link href={`/servicos/${o.slug}`} className="font-semibold text-[#0f6b3f] underline underline-offset-4">{o.nome}</Link></span>
          ))}.
        </p>
      </div>
    </Estrutura>
  );
}
