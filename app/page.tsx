import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import { Comparador } from "@/components/comercial/comparador";
import { BotaoWhatsapp, Estrutura, Perguntas } from "@/components/comercial/estrutura";
import { CartaoExemplo } from "@/components/comercial/exemplo";
import { Titulo } from "@/components/movimento/titulo";
import { areaAtendida, cidades, email, exemplos, nomeEmpresa, servicos, siteUrl } from "@/lib/comercial";

const mensagem = "Olá Raphael, vi seu site e quero conversar sobre um projeto para a minha empresa.";

export const metadata: Metadata = {
  title: { absolute: "Desenvolvedor de sistemas e sites em BH | Raphael Diniz" },
  description:
    "Sistemas sob medida, automação e sites para empresas de Belo Horizonte e região, e a distância para todo o Brasil. Você fala direto com o desenvolvedor.",
  alternates: { canonical: "/" },
};

const passos = [
  { titulo: "Conversa", texto: "Você me mostra como o trabalho é feito hoje. Pode ser por vídeo, com a planilha aberta." },
  { titulo: "Proposta por escrito", texto: "O que entra, o que não entra, prazo e valor. Você decide sem surpresa depois." },
  { titulo: "Entrega em partes", texto: "Você usa cada parte pronta e pede ajuste antes de eu seguir para a próxima." },
  { titulo: "Tudo no seu nome", texto: "Código, domínio e acessos ficam com a sua empresa." },
];

const perguntas = [
  { p: "Quanto custa?", r: "Depende do tamanho do trabalho. Depois da primeira conversa, eu mando o valor por escrito, com o que está incluído. Se der para começar menor e gastar menos, eu digo." },
  { p: "Você atende fora de Belo Horizonte?", r: "Sim. Atendo a região metropolitana, Sete Lagoas e cidades próximas, com visita combinada quando ajuda. Para o resto do Brasil, trabalho a distância, por WhatsApp e vídeo." },
  { p: "Quem faz o trabalho?", r: "Eu. Você fala direto com quem escreve o código, do começo ao fim. Uso inteligência artificial como apoio e reviso e testo o que entrego." },
  { p: "E depois que ficar pronto?", r: "A proposta diz o que está incluído após a entrega. Mudanças novas são combinadas à parte, com valor aprovado antes." },
];

const dados = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${siteUrl}/#servico`,
  name: nomeEmpresa,
  url: siteUrl,
  image: `${siteUrl}/opengraph-image`,
  telephone: "+55 31 97161-1211",
  email,
  address: { "@type": "PostalAddress", addressLocality: "Vespasiano", addressRegion: "MG", addressCountry: "BR" },
  areaServed: areaAtendida,
  founder: { "@type": "Person", name: "Raphael Diniz", jobTitle: "Desenvolvedor full stack", url: `${siteUrl}/portfolio` },
  sameAs: ["https://www.linkedin.com/in/devraphaeldiniz", "https://github.com/devraphaeldiniz"],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Serviços",
    itemListElement: servicos.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.nome, url: `${siteUrl}/servicos/${s.slug}` } })),
  },
};

const secao = "mx-auto max-w-6xl px-5 sm:px-8";
const tituloSecao = "text-balance text-3xl font-bold tracking-tight sm:text-4xl";

export default function Home() {
  return (
    <Estrutura mensagem={mensagem}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(dados) }} />

      <section className="bg-[#eaf3ed]">
        <div className={`${secao} grid gap-12 py-14 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:py-20`}>
          <div>
            <Titulo
              texto="Troque a planilha por um sistema feito para a sua empresa."
              celula="planilha"
              className="max-w-[15ch] text-balance text-[2.6rem] font-extrabold leading-[1.05] tracking-[-0.03em] sm:text-6xl"
            />
            <p className="entra mt-6 max-w-[52ch] text-lg leading-relaxed text-[#3d5046]">
              Desenvolvo sistemas, automações e sites para empresas de Belo Horizonte e região, e a distância para todo o Brasil. Antes de programar, fui comprador: sei o que é cotar, cobrar e aprovar na mão.
            </p>
            <div style={{ "--i": 1 } as CSSProperties} className="entra mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <BotaoWhatsapp mensagem={mensagem}>Chamar no WhatsApp</BotaoWhatsapp>
              <a href="#exemplos" className="py-2 font-semibold underline underline-offset-4 hover:text-[#0f6b3f]">Ver exemplos no ar</a>
            </div>
          </div>
          <div style={{ "--i": 2 } as CSSProperties} className="entra">
            <Comparador />
            <p className="mt-3 text-[0.95rem] leading-relaxed text-[#3d5046]">
              Mude os números. É um pedaço do sistema de compras que eu criei; nele, os fornecedores preenchem sozinhos e a decisão fica registrada.
            </p>
          </div>
        </div>
      </section>

      <section id="servicos" className={`${secao} scroll-mt-16 py-16 lg:py-24`}>
        <h2 data-revela="" className={tituloSecao}>O que eu posso fazer pela sua empresa</h2>
        <ul className="mt-10 border-t border-[#d5e0d9]">
          {servicos.map((s) => (
            <li key={s.slug} data-revela="linha" className="border-b border-[#d5e0d9]">
              <Link href={`/servicos/${s.slug}`} className="group grid gap-2 py-6 transition-colors hover:bg-[#f3f8f5] focus-visible:outline-2 focus-visible:outline-[#0f6b3f] md:grid-cols-[1fr_1.6fr_auto] md:items-baseline md:gap-8 md:px-3">
                <h3 className="text-xl font-bold tracking-tight transition-[color,translate] duration-300 group-hover:translate-x-1.5 group-hover:text-[#0f6b3f]">{s.nome}</h3>
                <p className="max-w-[60ch] leading-relaxed text-[#3d5046]">{s.resumo}</p>
                <span className="font-semibold text-[#0f6b3f] underline underline-offset-4">Ver detalhes</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="exemplos" className="scroll-mt-16 bg-[#f3f8f5]">
        <div className={`${secao} py-16 lg:py-24`}>
          <h2 data-revela="" className={tituloSecao}>Entre e teste antes de falar comigo</h2>
          <p data-revela="" className="mt-4 max-w-[62ch] text-lg leading-relaxed text-[#3d5046]">
            São projetos meus, publicados com dados fictícios. O sistema de compras pode levar cerca de um minuto para abrir na primeira vez.
          </p>
          <div className="mt-10 grid gap-12 md:grid-cols-2 md:gap-8">
            <CartaoExemplo exemplo={exemplos.compras} />
            <CartaoExemplo exemplo={exemplos.locadora} />
          </div>
        </div>
      </section>

      <section id="sobre" className={`${secao} grid scroll-mt-16 gap-10 py-16 md:grid-cols-[1fr_1.4fr] lg:py-24`}>
        <h2 data-revela="" className={tituloSecao}>Eu já estive do outro lado da planilha</h2>
        <div data-revela="" className="max-w-[62ch] space-y-4 text-lg leading-relaxed text-[#3d5046]">
          <p>Fui mecânico, coordenei a logística de cerca de 40 motoristas e depois fui o único comprador de uma empresa de geradores.</p>
          <p>Lá, eu mesmo criei um programa ligado ao ERP Omie que achava os itens abaixo do mínimo, pedia cotação e comparava as respostas. Ele rodou por mais de um ano e me poupava cerca de 3 horas nos dias mais cheios.</p>
          <p>Hoje ofereço esse trabalho para outras empresas. Estudo Engenharia de Software e trabalho sozinho, então assumo só o que consigo entregar bem.</p>
          <p><Link href="/portfolio" transitionTypes={["cortina"]} className="font-semibold text-[#0f6b3f] underline underline-offset-4 hover:text-[#0b5431]">Está contratando? Veja meu portfólio e currículo</Link></p>
        </div>
      </section>

      <section className="bg-[#f3f8f5]">
        <div className={`${secao} py-16 lg:py-24`}>
          <h2 data-revela="" className={tituloSecao}>Como funciona</h2>
          <ol className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {passos.map((p, i) => (
              <li key={p.titulo} data-revela="linha" style={{ "--i": i * 2 } as CSSProperties} className="border-t-2 border-[#0f6b3f] pt-4">
                <h3 className="text-lg font-bold">{i + 1}. {p.titulo}</h3>
                <p className="mt-2 leading-relaxed text-[#3d5046]">{p.texto}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="regiao" className={`${secao} scroll-mt-16 py-16 lg:py-24`}>
        <h2 data-revela="" className={tituloSecao}>Onde atendo</h2>
        <p data-revela="" className="mt-4 max-w-[62ch] text-lg leading-relaxed text-[#3d5046]">Estou em Vespasiano, na região metropolitana de Belo Horizonte. Posso visitar empresas de Contagem, Betim, Santa Luzia, Lagoa Santa e outras cidades próximas quando ajuda a entender o trabalho. Para o resto do Brasil, atendo a distância, por WhatsApp ou vídeo.</p>
        <ul className="mt-10 grid gap-8 md:grid-cols-3">
          {cidades.map((c, i) => (
            <li key={c.slug} data-revela="" style={{ "--i": i } as CSSProperties}>
              <h3 className="text-xl font-bold tracking-tight">{c.nome}</h3>
              <p className="mt-2 leading-relaxed text-[#3d5046]">{c.situacoes.map((s) => s.titulo).join(". ")}.</p>
              <Link href={`/atendimento/${c.slug}`} className="mt-1 inline-block py-2 font-semibold text-[#0f6b3f] underline underline-offset-4 hover:text-[#0b5431]">Atendimento em {c.nome}</Link>
            </li>
          ))}
        </ul>
      </section>

      <section className={`${secao} pb-16 lg:pb-24`}>
        <h2 className={`${tituloSecao} mb-8`}>Perguntas comuns</h2>
        <Perguntas itens={perguntas} />
      </section>
    </Estrutura>
  );
}
