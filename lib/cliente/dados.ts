import "server-only";
import { banco } from "./banco";
import { ehId } from "./formato";

export type Situacao = "combinado" | "em_andamento" | "pausado" | "entregue";
export type TipoDocumento = "contrato" | "recibo" | "orcamento" | "relatorio" | "outro";

export type Etapa = { id: string; titulo: string; detalhe: string; concluida_em: string | null; criado_em: string };
export type Documento = { id: string; tipo: TipoDocumento; titulo: string; tamanho: number; criado_em: string };
export type Projeto = {
  id: string;
  cliente_id: string;
  nome: string;
  resumo: string;
  escopo: string[];
  valor_centavos: number;
  situacao: Situacao;
  inicio: string | null;
  previsao: string | null;
  criado_em: string;
  etapas: Etapa[];
  documentos: Documento[];
};
export type Cliente = { id: string; usuario_id: string; nome: string; email: string; projetos: Projeto[] };

const camposProjeto =
  "id, cliente_id, nome, resumo, escopo, valor_centavos, situacao, inicio, previsao, criado_em, etapas (id, titulo, detalhe, concluida_em, criado_em), documentos (id, tipo, titulo, tamanho, criado_em)";

function falhou(error: { code?: string; message: string } | null) {
  if (error) throw new Error(`Falha ao consultar o banco (${error.code ?? "sem código"}).`);
}

export async function clienteDoUsuario(usuarioId: string) {
  const { data, error } = await (await banco())
    .from("clientes")
    .select(`id, usuario_id, nome, email, projetos (${camposProjeto})`)
    .eq("usuario_id", usuarioId)
    .order("criado_em", { referencedTable: "projetos", ascending: false })
    .maybeSingle<Cliente>();
  falhou(error);
  return data;
}

export async function projetoPorId(id: string) {
  if (!ehId(id)) return null;
  const { data, error } = await (await banco())
    .from("projetos")
    .select(`${camposProjeto}, clientes (nome)`)
    .eq("id", id)
    .order("criado_em", { referencedTable: "etapas" })
    .order("criado_em", { referencedTable: "documentos", ascending: false })
    .maybeSingle<Projeto & { clientes: { nome: string } }>();
  falhou(error);
  return data;
}

export async function todosOsClientes() {
  const { data, error } = await (await banco())
    .from("clientes")
    .select(`id, usuario_id, nome, email, projetos (${camposProjeto})`)
    .order("nome")
    .overrideTypes<Cliente[], { merge: false }>();
  falhou(error);
  return data ?? [];
}

export async function clientePorId(id: string) {
  if (!ehId(id)) return null;
  const { data, error } = await (await banco())
    .from("clientes")
    .select(`id, usuario_id, nome, email, projetos (${camposProjeto})`)
    .eq("id", id)
    .order("criado_em", { referencedTable: "projetos", ascending: false })
    .maybeSingle<Cliente>();
  falhou(error);
  return data;
}
