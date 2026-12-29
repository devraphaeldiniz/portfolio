import { banco } from "@/lib/cliente/banco";
import { areaAtiva } from "@/lib/cliente/config";
import { ehId } from "@/lib/cliente/formato";
import { usuarioAtual } from "@/lib/cliente/sessao";

const naoEncontrado = () => new Response("Documento não encontrado.", { status: 404 });

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!areaAtiva || !ehId(id) || !(await usuarioAtual())) return naoEncontrado();

  // As duas leituras usam a identidade de quem pediu: documento alheio volta vazio.
  const supabase = await banco();
  const { data: documento } = await supabase.from("documentos").select("titulo, caminho").eq("id", id).maybeSingle();
  if (!documento) return naoEncontrado();
  const { data: arquivo, error } = await supabase.storage.from("documentos").download(documento.caminho);
  if (error || !arquivo) return naoEncontrado();

  const simples = documento.titulo.normalize("NFD").replace(/[^\w .-]/g, "").trim() || "documento";
  return new Response(arquivo, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${simples}.pdf"; filename*=UTF-8''${encodeURIComponent(documento.titulo).replace(/['()*]/g, "")}.pdf`,
    },
  });
}
