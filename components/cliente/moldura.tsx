import Link from "next/link";
import type { ReactNode } from "react";
import { sair } from "@/app/cliente/entrar/acoes";
import { Pagina } from "@/components/movimento/pagina";
import { situacoes } from "@/lib/cliente/formato";
import type { Situacao } from "@/lib/cliente/dados";

export const link =
  "rounded-sm font-medium text-[#0f6b3f] underline underline-offset-4 hover:text-[#0b5431] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0f6b3f]";

export function Moldura({ children, admin = false }: { children: ReactNode; admin?: boolean }) {
  return (
    <Pagina>
      <div className="min-h-screen bg-white font-sans text-[#13231b] selection:bg-[#bfe5cd]">
        <a href="#conteudo" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:p-3">
          Ir para o conteúdo
        </a>
        <header className="border-b border-[#d5e0d9]">
          <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
            <Link href={admin ? "/cliente/painel" : "/cliente"} className="text-lg font-bold leading-tight tracking-tight">
              Raphael Diniz
              <span className="block text-[0.8rem] font-medium tracking-normal text-[#3d5046]">{admin ? "Painel" : "Área do cliente"}</span>
            </Link>
            <form action={sair}>
              <button className={`${link} min-h-11 px-2`}>Sair</button>
            </form>
          </div>
        </header>
        <main id="conteudo" className="mx-auto max-w-5xl px-5 py-10 sm:px-8 sm:py-14">{children}</main>
        {!admin && (
          <footer className="mx-auto max-w-5xl px-5 pb-10 sm:px-8">
            <Link href="/cliente/privacidade" className={link}>Como cuido dos seus dados</Link>
          </footer>
        )}
      </div>
    </Pagina>
  );
}

const cores: Record<Situacao, string> = {
  combinado: "bg-[#eef2f0] text-[#3d5046]",
  em_andamento: "bg-[#dff1e6] text-[#0b5431]",
  pausado: "bg-[#fbeed3] text-[#6d4a05]",
  entregue: "bg-[#0f6b3f] text-white",
};

export function Selo({ situacao }: { situacao: Situacao }) {
  return <span className={`inline-block whitespace-nowrap rounded px-2.5 py-1 text-sm font-semibold ${cores[situacao]}`}>{situacoes[situacao]}</span>;
}
