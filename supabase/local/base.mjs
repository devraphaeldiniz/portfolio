import { execSync } from "node:child_process";
import { createClient } from "@supabase/supabase-js";

const { SUPABASE_URL: url, SUPABASE_PUBLISHABLE_KEY: publica, SUPABASE_SECRET_KEY: secreta } = process.env;

// Trava: estes scripts criam e apagam dados. Só rodam no banco do próprio computador.
if (!url || !["127.0.0.1", "localhost"].includes(new URL(url).hostname)) {
  throw new Error("Este script só roda no Supabase local.");
}

const opcoes = { auth: { persistSession: false, autoRefreshToken: false } };
export const mestre = createClient(url, secreta, opcoes);
export const anonimo = () => createClient(url, publica, opcoes);

export async function certo(promessa) {
  const { data, error } = await promessa;
  if (error) throw new Error(error.message);
  return data;
}

export async function criarUsuario(email) {
  const { user } = await certo(mestre.auth.admin.createUser({ email, email_confirm: true }));
  return user.id;
}

/** Entra como a pessoa, usando um código gerado localmente em vez de abrir o e-mail. */
export async function entrarComo(email) {
  const { properties } = await certo(mestre.auth.admin.generateLink({ type: "magiclink", email }));
  const cliente = anonimo();
  await certo(cliente.auth.verifyOtp({ email, token: properties.email_otp, type: "email" }));
  return cliente;
}

/** PDF mínimo, só com texto, para os exemplos. */
export function pdf(linhas) {
  const texto = linhas
    .map((l, i) => `BT /F1 ${i ? 12 : 20} Tf 60 ${770 - i * 28} Td (${l.replace(/[()\\]/g, "\\$&")}) Tj ET`)
    .join("\n");
  const objetos = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>",
    `<< /Length ${Buffer.byteLength(texto, "latin1")} >>\nstream\n${texto}\nendstream`,
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>",
  ];
  let saida = "%PDF-1.4\n";
  const posicoes = objetos.map((o, i) => {
    const inicio = Buffer.byteLength(saida, "latin1");
    saida += `${i + 1} 0 obj\n${o}\nendobj\n`;
    return inicio;
  });
  const xref = Buffer.byteLength(saida, "latin1");
  saida += `xref\n0 6\n0000000000 65535 f \n${posicoes.map((p) => `${String(p).padStart(10, "0")} 00000 n \n`).join("")}`;
  saida += `trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;
  return Buffer.from(saida, "latin1");
}

export async function guardarDocumento(projeto_id, tipo, titulo, linhas) {
  const arquivo = pdf(linhas);
  const caminho = `${projeto_id}/${crypto.randomUUID()}.pdf`;
  await certo(mestre.storage.from("documentos").upload(caminho, arquivo, { contentType: "application/pdf" }));
  return certo(mestre.from("documentos").insert({ projeto_id, tipo, titulo, caminho, tamanho: arquivo.length }).select().single());
}

/** O administrador só pode ser liberado direto no banco: nenhuma rota do site ou da API faz isso. */
export function liberarAdmin(usuarioId) {
  if (!/^[0-9a-f-]{36}$/.test(usuarioId)) throw new Error("Usuário inválido.");
  execSync(`npx -y supabase@3.8.0 db query "insert into privado.administradores values ('${usuarioId}')"`, { stdio: "ignore" });
}
