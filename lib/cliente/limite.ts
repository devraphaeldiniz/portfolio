import "server-only";
import { createHmac } from "node:crypto";
import { headers } from "next/headers";
import { bancoMestre } from "./banco";

/** Na Vercel, este cabeçalho é escrito pela própria Vercel e o visitante não consegue forjar. */
async function ip() {
  return (await headers()).get("x-forwarded-for")?.split(",")[0].trim() || "sem-ip";
}

/** Embaralha com a chave do servidor: o banco não guarda e-mail nem IP. */
const chave = (...partes: string[]) =>
  createHmac("sha256", process.env.SUPABASE_SECRET_KEY!).update(JSON.stringify(partes)).digest("hex");

async function registrar(regras: [string, number][], janela: string) {
  const { data, error } = await bancoMestre().rpc("registrar_tentativa", {
    chaves: regras.map(([c]) => c),
    limites: regras.map(([, l]) => l),
    janela,
  });
  if (error) throw new Error(`Falha ao conferir o limite de tentativas (${error.code}).`);
  return data === true;
}

/** Cada pessoa gasta só uma parte dos 30 e-mails por hora que o Supabase envia para todos. */
export async function podePedirCodigo(email: string) {
  const origem = await ip();
  return registrar([[chave("pedido-email", email), 5], [chave("pedido-ip", origem), 10]], "1 hour");
}

/** O limite por e-mail depende também da origem: errar de propósito não bloqueia o dono do e-mail. */
export async function podeTentarCodigo(email: string) {
  const origem = await ip();
  return registrar([[chave("codigo", email, origem), 5], [chave("codigo-ip", origem), 20]], "10 minutes");
}
