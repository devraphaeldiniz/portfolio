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

export type ProjetoResumido = Pick<Projeto, "id" | "nome" | "situacao">;
export type ClienteResumido = Omit<Cliente, "projetos"> & { projetos: ProjetoResumido[] };

const camposProjeto = "id, cliente_id, nome, resumo, escopo, valor_centavos, situacao, inicio, previsao, criado_em";
const camposEtapa = "id, titulo, detalhe, concluida_em, criado_em";
const camposResumo = "id, usuario_id, nome, email, projetos (id, nome, situacao)";
const POR_PAGINA = 50;

function falhou(error: { code?: string; message: string } | null) {
  if (error) throw new Error(`Falha ao consultar o banco (${error.code ?? "sem código"}).`);
}

/** O banco devolve no máximo 1.000 linhas por consulta. Aqui as partes são buscadas até completar o total. */
async function todas<T>(parte: (de: number) => PromiseLike<{ data: T[] | null; count: number | null; error: { code?: string; message: string } | null }>) {
  const linhas: T[] = [];
  for (;;) {
    const { data, count, error } = await parte(linhas.length);
    falhou(error);
    linhas.push(...(data ?? []));
    if (!data?.length || linhas.length >= (count ?? 0)) return linhas;
  }
}

async function etapasDe(projetoId: string) {
  const supabase = await banco();
  return todas<Etapa>((de) =>
    supabase.from("etapas").select(camposEtapa, { count: "exact" }).eq("projeto_id", projetoId).order("criado_em").order("id").range(de, de + 999),
  );
}

async function documentosDe(projetoId: string) {
  const supabase = await banco();
  return todas<Documento>((de) =>
    supabase
      .from("documentos")
      .select("id, tipo, titulo, tamanho, criado_em", { count: "exact" })
      .eq("projeto_id", projetoId)
      .order("criado_em", { ascending: false })
      .order("id")
      .range(de, de + 999),
  );
}

export async function clienteDoUsuario(usuarioId: string) {
  const { data, error } = await (await banco())
    .from("clientes")
    .select("id, nome, projetos (id, nome, situacao)")
    .eq("usuario_id", usuarioId)
    .order("criado_em", { referencedTable: "projetos", ascending: false })
    .maybeSingle<{ id: string; nome: string; projetos: ProjetoResumido[] }>();
  falhou(error);
  if (!data) return null;
  return { ...data, projetos: await Promise.all(data.projetos.map(async (p) => ({ ...p, etapas: await etapasDe(p.id) }))) };
}

export async function projetoPorId(id: string) {
  if (!ehId(id)) return null;
  const { data, error } = await (await banco())
    .from("projetos")
    .select(`${camposProjeto}, clientes (nome)`)
    .eq("id", id)
    .maybeSingle<Omit<Projeto, "etapas" | "documentos"> & { clientes: { nome: string } }>();
  falhou(error);
  if (!data) return null;
  const [etapas, documentos] = await Promise.all([etapasDe(id), documentosDe(id)]);
  return { ...data, etapas, documentos };
}

/** Uma página da lista, com busca por nome ou e-mail. */
export async function listarClientes(busca: string, pagina: number) {
  const supabase = await banco();
  // Só letras, números e o que aparece em e-mails: o resto teria significado especial no filtro.
  const termo = busca.normalize("NFC").replace(/[^\p{L}\p{N} @._+-]/gu, "").trim().slice(0, 120);
  const filtro = termo ? `nome.ilike."%${termo}%",email.ilike."%${termo}%"` : "id.not.is.null";
  const { count, error: falha } = await supabase.from("clientes").select("id", { count: "exact", head: true }).or(filtro);
  falhou(falha);
  const total = count ?? 0;
  const paginas = Math.max(1, Math.ceil(total / POR_PAGINA));
  const atual = Math.min(Math.max(1, pagina), paginas);
  const { data, error } = await supabase
    .from("clientes")
    .select(camposResumo)
    .or(filtro)
    .order("nome")
    .order("id")
    .range((atual - 1) * POR_PAGINA, atual * POR_PAGINA - 1)
    .overrideTypes<ClienteResumido[], { merge: false }>();
  falhou(error);
  return { clientes: data ?? [], total, pagina: atual, paginas };
}

export async function clientePorId(id: string) {
  if (!ehId(id)) return null;
  const { data, error } = await (await banco())
    .from("clientes")
    .select(camposResumo)
    .eq("id", id)
    .order("criado_em", { referencedTable: "projetos", ascending: false })
    .maybeSingle<ClienteResumido>();
  falhou(error);
  return data;
}
