import Link from "next/link";
import { notFound } from "next/navigation";
import { link, Moldura } from "@/components/cliente/moldura";
import { FichaProjeto } from "@/components/cliente/projeto";
import { projetoPorId } from "@/lib/cliente/dados";
import { ehAdmin, exigirUsuario } from "@/lib/cliente/sessao";

export default async function PaginaProjeto({ params }: { params: Promise<{ id: string }> }) {
  await exigirUsuario();
  const [projeto, admin] = await Promise.all([params.then((p) => projetoPorId(p.id)), ehAdmin()]);
  if (!projeto) notFound();
  return (
    <Moldura admin={admin}>
      <p className="mb-6">
        {admin ? <Link href={`/cliente/painel/projetos/${projeto.id}`} className={link}>Voltar para a edição</Link> : <Link href="/cliente" className={link}>Seus projetos</Link>}
      </p>
      <FichaProjeto projeto={projeto} />
    </Moldura>
  );
}
