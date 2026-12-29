"use server";

import { redirect } from "next/navigation";
import { after } from "next/server";
import { banco, bancoAnonimo } from "@/lib/cliente/banco";
import { podePedirCodigo, podeTentarCodigo } from "@/lib/cliente/limite";

export type Entrada = { email?: string; erro?: string; naoEnviado?: boolean };

export async function entrar(_: Entrada, dados: FormData): Promise<Entrada> {
  const email = String(dados.get("email") ?? "").trim().toLowerCase();
  if (dados.get("passo") === "trocar") return {};
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { erro: "Confira o e-mail. Ele precisa ser parecido com nome@empresa.com." };

  if (dados.get("passo") !== "codigo") {
    // Vale igual para qualquer e-mail, cadastrado ou não.
    if (!(await podePedirCodigo(email))) {
      return { email, naoEnviado: true, erro: "Muitos pedidos de código. Use o último que chegou ou espere 1 hora para pedir outro." };
    }
    // Vai depois da resposta: nem o texto nem o tempo revelam se o e-mail está cadastrado.
    after(async () => {
      const { error } = await bancoAnonimo().auth.signInWithOtp({ email, options: { shouldCreateUser: false } });
      if (error && error.code !== "otp_disabled" && error.code !== "signup_disabled") console.error("Falha ao enviar o código de acesso:", error.code);
    });
    return { email };
  }

  const token = String(dados.get("codigo") ?? "").replace(/\D/g, "");
  if (token.length !== 8) return { email, erro: "O código tem 8 números." };
  if (!(await podeTentarCodigo(email))) return { email, erro: "Muitas tentativas. Espere 10 minutos e tente de novo." };
  const { error } = await (await banco()).auth.verifyOtp({ email, token, type: "email" });
  if (error) {
    return { email, erro: error.status === 429 ? "Muitas tentativas. Espere alguns minutos e tente de novo." : "Código incorreto ou vencido. Confira os números ou peça outro código." };
  }
  redirect("/cliente");
}

export async function sair() {
  await (await banco()).auth.signOut({ scope: "local" });
  redirect("/cliente/entrar");
}
