import Link from "next/link";
import { notFound } from "next/navigation";
import { CamposProjeto } from "@/components/cliente/campos-projeto";
import { Formulario } from "@/components/cliente/formulario";
import { link, Moldura, Selo } from "@/components/cliente/moldura";
import { clientePorId } from "@/lib/cliente/dados";
import { exigirAdmin } from "@/lib/cliente/sessao";
import { criarProjeto } from "../../acoes";

export default async function PainelCliente({ params }: { params: Promise<{ id: string }> }) {
  await exigirAdmin();
  const cliente = await clientePorId((await params).id);
  if (!cliente) notFound();
  return (
    <Moldura admin>
      <p className="mb-6"><Link href="/cliente/painel" className={link}>Clientes</Link></p>
      <h1 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">{cliente.nome}</h1>
      <p className="mt-2 text-lg text-[#3d5046] [overflow-wrap:anywhere]">{cliente.email}</p>
      <div className="mt-12 grid gap-14 md:grid-cols-2 md:gap-16">
        <section aria-labelledby="projetos">
          <h2 id="projetos" className="text-2xl font-bold tracking-tight">Projetos</h2>
          {cliente.projetos.length === 0 ? (
            <p className="mt-4 text-[#3d5046]">Nenhum projeto ainda.</p>
          ) : (
            <ul className="mt-4 divide-y divide-[#d5e0d9] border-y border-[#d5e0d9]">
              {cliente.projetos.map((p) => (
                <li key={p.id} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-4">
                  <Link href={`/cliente/painel/projetos/${p.id}`} className={link}>{p.nome}</Link>
                  <Selo situacao={p.situacao} />
                </li>
              ))}
            </ul>
          )}
        </section>
        <section aria-labelledby="novo">
          <h2 id="novo" className="text-2xl font-bold tracking-tight">Novo projeto</h2>
          <Formulario acao={criarProjeto} botao="Criar projeto" className="mt-5 space-y-5">
            <input type="hidden" name="cliente_id" value={cliente.id} />
            <CamposProjeto />
          </Formulario>
        </section>
      </div>
    </Moldura>
  );
}
