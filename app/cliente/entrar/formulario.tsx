"use client";

import { useActionState } from "react";
import { campo } from "@/components/cliente/formulario";
import { entrar } from "./acoes";

const botao =
  "min-h-12 w-full rounded-md bg-[#0f6b3f] px-6 py-3 font-semibold text-white transition-colors hover:bg-[#0b5431] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f6b3f] disabled:opacity-60";
const secundario = "min-h-11 rounded-sm font-medium text-[#0f6b3f] underline underline-offset-4 hover:text-[#0b5431] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f6b3f]";

export function FormularioEntrada() {
  const [estado, acao, enviando] = useActionState(entrar, {});

  if (!estado.email) {
    return (
      <form action={acao} className="space-y-5">
        <label className="block font-semibold">
          Seu e-mail
          <input name="email" type="email" required autoComplete="email" className={campo} aria-describedby="aviso" />
        </label>
        <p id="aviso" role="alert" className="font-medium text-[#a12b1f] empty:hidden">{estado.erro}</p>
        <button disabled={enviando} className={botao}>{enviando ? "Enviando…" : "Receber código"}</button>
      </form>
    );
  }

  return (
    <>
      {!estado.naoEnviado && (
        <p role="status" className="leading-relaxed text-[#3d5046]">
          Se <strong className="text-[#13231b] [overflow-wrap:anywhere]">{estado.email}</strong> estiver cadastrado, o código chega em instantes. Olhe também a caixa de spam.
        </p>
      )}
      <form action={acao} className="mt-6 space-y-5">
        <input type="hidden" name="email" value={estado.email} />
        <label className="block font-semibold">
          Código de 8 números
          <input
            name="codigo"
            required
            autoFocus
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={12}
            className={`${campo} text-2xl tracking-[0.2em] tabular-nums`}
            aria-describedby="aviso"
          />
        </label>
        <p id="aviso" role="alert" className="font-medium text-[#a12b1f] empty:hidden">{estado.erro}</p>
        <button name="passo" value="codigo" disabled={enviando} className={botao}>{enviando ? "Conferindo…" : "Entrar"}</button>
      </form>
      <form action={acao} className="mt-3 flex flex-wrap gap-x-6">
        <input type="hidden" name="email" value={estado.email} />
        <button disabled={enviando} className={secundario}>Enviar outro código</button>
        <button name="passo" value="trocar" disabled={enviando} className={secundario}>Usar outro e-mail</button>
      </form>
    </>
  );
}
