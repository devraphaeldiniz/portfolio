import Link from "next/link";
import type { ReactNode } from "react";
import { Pagina } from "@/components/movimento/pagina";
import { areaAtiva } from "@/lib/cliente/config";
import { cidades, email, nomeEmpresa, servicos, whatsapp } from "@/lib/comercial";

export function BotaoWhatsapp({ mensagem, children, claro = false }: { mensagem: string; children: ReactNode; claro?: boolean }) {
  return (
    <a
      href={whatsapp(mensagem)}
      target="_blank"
      rel="noreferrer"
      className={`inline-flex min-h-12 items-center justify-center rounded-md px-6 py-3 text-base font-semibold transition-[background-color,scale] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 ${
        claro ? "bg-white text-[#0f3d27] hover:bg-[#dff1e6] focus-visible:outline-white" : "bg-[#0f6b3f] text-white hover:bg-[#0b5431] focus-visible:outline-[#0f6b3f]"
      }`}
    >
      {children}
    </a>
  );
}

const linkMenu = "rounded-sm py-2 hover:text-[#0f6b3f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0f6b3f]";

export function Estrutura({ children, mensagem }: { children: ReactNode; mensagem: string }) {
  return (
    <Pagina>
    <div className="min-h-screen bg-white font-sans text-[#13231b] selection:bg-[#bfe5cd]">
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:p-3">
        Ir para o conteúdo
      </a>
      <header className="topo sticky top-0 z-40 border-b border-[#d5e0d9] bg-white">
        <nav aria-label="Navegação principal" className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-2 sm:px-8">
          <Link href="/" className="py-1 text-lg font-bold leading-tight tracking-tight">
            Raphael Diniz <span className="block min-[360px]:whitespace-nowrap text-[0.7rem] font-medium tracking-normal text-[#3d5046]">Consultoria de Software</span>
          </Link>
          <div className="flex items-center gap-5 text-[0.95rem] text-[#3d5046]">
            <Link href="/#servicos" className={`${linkMenu} hidden md:inline`}>Serviços</Link>
            <Link href="/#exemplos" className={`${linkMenu} hidden md:inline`}>Exemplos</Link>
            <Link href="/#regiao" className={`${linkMenu} hidden md:inline`}>Onde atendo</Link>
            <Link href="/portfolio" transitionTypes={["cortina"]} className={linkMenu}>Portfólio</Link>
            {areaAtiva && <Link href="/cliente" prefetch={false} className={`${linkMenu} hidden md:inline`}>Área do cliente</Link>}
            <a href={whatsapp(mensagem)} target="_blank" rel="noreferrer" className="rounded-md bg-[#0f6b3f] px-4 py-2 font-semibold text-white hover:bg-[#0b5431] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f6b3f]">
              WhatsApp
            </a>
          </div>
        </nav>
      </header>

      <main id="conteudo">{children}</main>

      <section className="bg-[#0f3d27] text-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[1.4fr_1fr] md:items-center md:py-20">
          <div data-revela="">
            <h2 className="max-w-[22ch] text-balance text-3xl font-bold tracking-tight sm:text-4xl">Conte o que mais dá trabalho na sua empresa.</h2>
            <p className="mt-4 max-w-[55ch] text-lg leading-relaxed text-[#cfe5d8]">
              Mande uma mensagem curta, do seu jeito. Eu respondo com perguntas simples e digo se consigo ajudar.
            </p>
          </div>
          <div className="flex flex-col items-start gap-4 md:items-end">
            <BotaoWhatsapp mensagem={mensagem} claro>Chamar no WhatsApp</BotaoWhatsapp>
            <a href={`mailto:${email}`} className="break-all py-2 text-[#cfe5d8] underline underline-offset-4 hover:text-white">{email}</a>
          </div>
        </div>
      </section>

      <footer className="bg-[#0a2a1b] text-[#b9d2c4]">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:grid-cols-3 sm:px-8">
          <div>
            <p className="font-semibold text-white">Serviços</p>
            <ul className="mt-2">
              {servicos.map((s) => (
                <li key={s.slug}><Link href={`/servicos/${s.slug}`} className="inline-block py-1.5 hover:text-white">{s.nome}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-semibold text-white">Onde atendo</p>
            <ul className="mt-2">
              {cidades.map((c) => (
                <li key={c.slug}><Link href={`/atendimento/${c.slug}`} className="inline-block py-1.5 hover:text-white">{c.nome}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-semibold text-white">{nomeEmpresa}</p>
            <ul className="mt-2">
              <li><Link href="/portfolio" transitionTypes={["cortina"]} className="inline-block py-1.5 hover:text-white">Portfólio e currículo</Link></li>
              {areaAtiva && <li><Link href="/cliente" prefetch={false} className="inline-block py-1.5 hover:text-white">Área do cliente</Link></li>}
              <li><a href="https://linkedin.com/in/devraphaeldiniz" target="_blank" rel="noreferrer" className="inline-block py-1.5 hover:text-white">LinkedIn</a></li>
              <li><a href="https://github.com/devraphaeldiniz" target="_blank" rel="noreferrer" className="inline-block py-1.5 hover:text-white">GitHub</a></li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
    </Pagina>
  );
}

export function Perguntas({ itens }: { itens: { p: string; r: string }[] }) {
  return (
    <div className="border-t border-[#d5e0d9]">
      {itens.map((i) => (
        <details key={i.p} className="pergunta group border-b border-[#d5e0d9]">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-semibold hover:text-[#0f6b3f] [&::-webkit-details-marker]:hidden">
            {i.p}
            <span aria-hidden="true" className="text-2xl font-normal leading-none text-[#0f6b3f] transition-transform group-open:rotate-45">+</span>
          </summary>
          <p className="max-w-[65ch] pb-6 leading-relaxed text-[#3d5046]">{i.r}</p>
        </details>
      ))}
    </div>
  );
}
