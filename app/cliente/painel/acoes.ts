"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import type { Retorno } from "@/components/cliente/formulario";
import { banco, bancoMestre } from "@/lib/cliente/banco";
import { centavos, ehId, hoje, LIMITE_PDF, pdfGrande, situacoes, tiposDocumento } from "@/lib/cliente/formato";
import { exigirAdmin } from "@/lib/cliente/sessao";

const naoSalvou: Retorno = { erro: "Não consegui salvar. Tente de novo." };

const texto = (dados: FormData, nome: string) => String(dados.get(nome) ?? "").trim();
const atualizar = () => revalidatePath("/cliente", "layout");

/** Recusa dias que não existem, como 31 de fevereiro, que o JavaScript empurraria para março. */
function dataValida(v: string) {
  const d = new Date(`${v}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === v && v >= "2000-01-01" && v <= "2100-12-31";
}

/** Confere o começo e o fim que todo PDF tem. Não garante que o conteúdo abra. */
function pareceUmPdf(conteudo: Buffer) {
  const fim = conteudo.subarray(-2048).toString("latin1");
  return /^%PDF-\d\.\d/.test(conteudo.subarray(0, 8).toString("latin1")) && /startxref\s+\d+\s+%%EOF/.test(fim);
}

export async function criarCliente(_: Retorno, dados: FormData): Promise<Retorno> {
  await exigirAdmin();
  const nome = texto(dados, "nome");
  const email = texto(dados, "email").toLowerCase();
  if (nome.length < 2 || nome.length > 120) return { erro: "Escreva o nome do cliente." };
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { erro: "Confira o e-mail do cliente." };

  const mestre = bancoMestre();
  const { data, error } = await mestre.auth.admin.createUser({ email, email_confirm: true });
  if (error) return { erro: error.code === "email_exists" ? "Já existe um acesso com esse e-mail." : "Não consegui criar o acesso. Tente de novo." };

  const { data: cliente, error: falha } = await (await banco())
    .from("clientes")
    .insert({ usuario_id: data.user.id, nome, email })
    .select("id")
    .single();
  if (falha) {
    await mestre.auth.admin.deleteUser(data.user.id);
    return naoSalvou;
  }
  atualizar();
  redirect(`/cliente/painel/clientes/${cliente.id}`);
}

function lerProjeto(dados: FormData) {
  const nome = texto(dados, "nome");
  const resumo = texto(dados, "resumo");
  const valor_centavos = centavos(texto(dados, "valor"));
  const situacao = texto(dados, "situacao");
  const inicio = texto(dados, "inicio");
  const previsao = texto(dados, "previsao");
  const escopo = texto(dados, "escopo").split("\n").map((l) => l.trim()).filter(Boolean);

  if (nome.length < 2 || nome.length > 120) return { erro: "Escreva o nome do projeto." };
  if (resumo.length > 1000) return { erro: "O resumo pode ter até 1.000 letras." };
  if (escopo.length > 100 || escopo.some((l) => l.length > 300)) return { erro: "O que foi contratado pode ter até 100 linhas, com até 300 letras cada." };
  if (valor_centavos === null) return { erro: "Escreva o valor assim: 1.800,00." };
  if (!Object.hasOwn(situacoes, situacao)) return { erro: "Escolha a situação." };
  if ((inicio && !dataValida(inicio)) || (previsao && !dataValida(previsao))) return { erro: "Confira as datas. O dia precisa existir e ficar entre 2000 e 2100." };
  if (inicio && previsao && previsao < inicio) return { erro: "A previsão está antes do início." };
  return { valores: { nome, resumo, escopo, valor_centavos, situacao, inicio: inicio || null, previsao: previsao || null } };
}

export async function criarProjeto(_: Retorno, dados: FormData): Promise<Retorno> {
  await exigirAdmin();
  const cliente_id = dados.get("cliente_id");
  if (!ehId(cliente_id)) return naoSalvou;
  const { erro, valores } = lerProjeto(dados);
  if (erro) return { erro };
  const { data, error } = await (await banco()).from("projetos").insert({ cliente_id, ...valores }).select("id").single();
  if (error) return naoSalvou;
  atualizar();
  redirect(`/cliente/painel/projetos/${data.id}`);
}

export async function salvarProjeto(_: Retorno, dados: FormData): Promise<Retorno> {
  await exigirAdmin();
  const id = dados.get("id");
  if (!ehId(id)) return naoSalvou;
  const { erro, valores } = lerProjeto(dados);
  if (erro) return { erro };
  const { data, error } = await (await banco()).from("projetos").update(valores!).eq("id", id).select("id");
  if (error || !data.length) return naoSalvou;
  atualizar();
  return { ok: "Salvo." };
}

export async function criarEtapa(_: Retorno, dados: FormData): Promise<Retorno> {
  await exigirAdmin();
  const projeto_id = dados.get("projeto_id");
  const titulo = texto(dados, "titulo");
  const detalhe = texto(dados, "detalhe");
  if (!ehId(projeto_id)) return naoSalvou;
  if (titulo.length < 2 || titulo.length > 160) return { erro: "Escreva o nome da etapa." };
  if (detalhe.length > 1000) return { erro: "A explicação pode ter até 1.000 letras." };
  const { error } = await (await banco())
    .from("etapas")
    .insert({ projeto_id, titulo, detalhe, concluida_em: dados.get("pronta") ? hoje() : null });
  if (error) return naoSalvou;
  atualizar();
  return { ok: "Etapa adicionada." };
}

export async function marcarEtapa(_: Retorno, dados: FormData): Promise<Retorno> {
  await exigirAdmin();
  const id = dados.get("id");
  if (!ehId(id)) return naoSalvou;
  const { error } = await (await banco())
    .from("etapas")
    .update({ concluida_em: dados.get("pronta") === "sim" ? hoje() : null })
    .eq("id", id);
  if (error) return naoSalvou;
  atualizar();
  return {};
}

export async function apagarEtapa(_: Retorno, dados: FormData): Promise<Retorno> {
  await exigirAdmin();
  const id = dados.get("id");
  if (!ehId(id)) return naoSalvou;
  const { error } = await (await banco()).from("etapas").delete().eq("id", id);
  if (error) return { erro: "Não consegui apagar. Tente de novo." };
  atualizar();
  return {};
}

export async function enviarDocumento(_: Retorno, dados: FormData): Promise<Retorno> {
  await exigirAdmin();
  const projeto_id = dados.get("projeto_id");
  const tipo = texto(dados, "tipo");
  const titulo = texto(dados, "titulo");
  const arquivo = dados.get("arquivo");
  if (!ehId(projeto_id)) return naoSalvou;
  if (!Object.hasOwn(tiposDocumento, tipo)) return { erro: "Escolha o tipo do documento." };
  if (titulo.length < 2 || titulo.length > 160) return { erro: "Escreva o nome do documento." };
  if (!(arquivo instanceof File) || !arquivo.size) return { erro: "Escolha o arquivo em PDF." };
  if (arquivo.size > LIMITE_PDF) return { erro: pdfGrande };
  const conteudo = Buffer.from(await arquivo.arrayBuffer());
  if (!pareceUmPdf(conteudo)) return { erro: "Esse arquivo não é um PDF ou está incompleto." };

  const supabase = await banco();
  const caminho = `${projeto_id}/${crypto.randomUUID()}.pdf`;
  const arquivos = supabase.storage.from("documentos");
  const { error } = await arquivos.upload(caminho, conteudo, { contentType: "application/pdf" });
  if (error) return { erro: "Não consegui enviar o arquivo. Tente de novo." };
  const { error: falha } = await supabase.from("documentos").insert({ projeto_id, tipo, titulo, caminho, tamanho: arquivo.size });
  if (falha) {
    await arquivos.remove([caminho]);
    return naoSalvou;
  }
  atualizar();
  return { ok: "Documento enviado. O cliente já consegue baixar." };
}

export async function apagarDocumento(_: Retorno, dados: FormData): Promise<Retorno> {
  await exigirAdmin();
  const id = dados.get("id");
  if (!ehId(id)) return naoSalvou;
  const supabase = await banco();
  const { data, error } = await supabase.from("documentos").delete().eq("id", id).select("caminho").maybeSingle();
  if (error || !data) return { erro: "Não consegui apagar. Tente de novo." };
  const { error: sobra } = await supabase.storage.from("documentos").remove([data.caminho]);
  atualizar();
  if (sobra) {
    console.error("Arquivo sem registro no armazenamento:", data.caminho);
    return { erro: "O cliente não vê mais o documento, mas o arquivo ainda ficou guardado no Supabase." };
  }
  return {};
}
