export const situacoes = {
  combinado: "Combinado",
  em_andamento: "Em andamento",
  pausado: "Pausado",
  entregue: "Entregue",
} as const;

export const tiposDocumento = {
  contrato: "Contrato",
  recibo: "Recibo",
  orcamento: "Orçamento",
  relatorio: "Relatório",
  outro: "Outro",
} as const;

export const LIMITE_PDF = 4 * 1024 * 1024;
export const pdfGrande = "O PDF passa de 4 MB. Diminua o arquivo e tente de novo.";

export const ehId = (v: unknown): v is string =>
  typeof v === "string" && /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(v);

export const reais = (centavos: number) =>
  (centavos / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

/** Datas simples ("2026-12-29") não passam por fuso horário; data com hora usa o horário de Brasília. */
export const data = (iso: string) =>
  iso.length > 10
    ? new Date(iso).toLocaleDateString("pt-BR", { timeZone: "America/Sao_Paulo" })
    : iso.split("-").reverse().join("/");

export const hoje = () => new Date().toLocaleDateString("sv-SE", { timeZone: "America/Sao_Paulo" });

export const tamanho = (bytes: number) =>
  bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / 1024 / 1024).toFixed(1).replace(".", ",")} MB`;

/** Aceita "4800", "4.800" e "4.800,00". Devolve null no que for ambíguo. */
export function centavos(texto: string) {
  const limpo = texto.replace(/R\$|\s/g, "");
  if (!/^(\d{1,3}(\.\d{3})+|\d+)(,\d{1,2})?$/.test(limpo)) return null;
  const total = Math.round(Number(limpo.replace(/\./g, "").replace(",", ".")) * 100);
  return total <= 2_000_000_000 ? total : null;
}
