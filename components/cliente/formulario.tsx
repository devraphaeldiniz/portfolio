"use client";

import { startTransition, useActionState, useEffect, useRef, useState, type ReactNode } from "react";
import { LIMITE_PDF, pdfGrande } from "@/lib/cliente/formato";

export type Retorno = { erro?: string; ok?: string };
export type Acao = (anterior: Retorno, dados: FormData) => Promise<Retorno>;

export const campo =
  "mt-1.5 block w-full rounded-md border border-[#9fb3a7] bg-white px-3 py-2.5 text-base font-normal text-[#13231b] focus-visible:border-[#0f6b3f] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#0f6b3f]";

const botoes = {
  principal: "min-h-11 rounded-md bg-[#0f6b3f] px-5 py-2.5 font-semibold text-white hover:bg-[#0b5431]",
  discreto: "min-h-11 rounded-md px-3 py-2 text-[0.95rem] font-medium text-[#0f6b3f] underline underline-offset-4 hover:text-[#0b5431]",
  perigo: "min-h-11 rounded-md px-3 py-2 text-[0.95rem] font-medium text-[#a12b1f] underline underline-offset-4 hover:text-[#7d2017]",
};

/** Envia pelo servidor, mantém o que foi digitado quando dá erro e limpa quando dá certo. */
export function Formulario({
  acao,
  botao,
  tipo = "principal",
  confirmar,
  limpar = false,
  className,
  children,
}: {
  acao: Acao;
  botao: string;
  tipo?: keyof typeof botoes;
  confirmar?: string;
  limpar?: boolean;
  className?: string;
  children?: ReactNode;
}) {
  const [retorno, enviar, enviando] = useActionState(acao, {});
  const [aviso, setAviso] = useState("");
  const form = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (retorno.ok && limpar) form.current?.reset();
  }, [retorno, limpar]);

  return (
    <form
      ref={form}
      action={enviar}
      className={className}
      onSubmit={(e) => {
        e.preventDefault();
        if (confirmar && !window.confirm(confirmar)) return;
        const dados = new FormData(e.currentTarget);
        // O servidor corta envios maiores antes de poder responder com uma mensagem.
        const grande = [...dados.values()].some((v) => v instanceof File && v.size > LIMITE_PDF);
        setAviso(grande ? pdfGrande : "");
        if (!grande) startTransition(() => enviar(dados));
      }}
    >
      {children}
      <button disabled={enviando} className={`${botoes[tipo]} transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f6b3f] disabled:opacity-60`}>
        {enviando ? "Aguarde…" : botao}
      </button>
      <p role="status" className={`text-[0.95rem] font-medium empty:hidden ${aviso || retorno.erro ? "text-[#a12b1f]" : "text-[#0f6b3f]"}`}>
        {aviso || (retorno.erro ?? retorno.ok)}
      </p>
    </form>
  );
}
