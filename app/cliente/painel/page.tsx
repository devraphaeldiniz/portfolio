import Link from "next/link";
import { campo, Formulario } from "@/components/cliente/formulario";
import { link, Moldura, Selo } from "@/components/cliente/moldura";
import { listarClientes } from "@/lib/cliente/dados";
import { exigirAdmin } from "@/lib/cliente/sessao";
import { criarCliente } from "./acoes";

type Filtro = { busca?: string | string[]; pagina?: string | string[] };

export default async function Painel({ searchParams }: { searchParams: Promise<Filtro> }) {
  await exigirAdmin();
  const filtro = await searchParams;
  const busca = typeof filtro.busca === "string" ? filtro.busca.trim() : "";
  const { clientes, total, pagina, paginas } = await listarClientes(busca, Number.parseInt(String(filtro.pagina), 10) || 1);
  const ir = (n: number) => `/cliente/painel?${new URLSearchParams({ ...(busca && { busca }), pagina: String(n) })}`;
  return (
    <Moldura admin>
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Clientes</h1>
      <div className="mt-10 grid gap-14 md:grid-cols-[1.35fr_1fr] md:gap-16">
        <div>
          {(total > 0 || busca) && (
            <form action="/cliente/painel" role="search" className="mb-6 flex items-end gap-3">
              <label className="block flex-1 font-semibold">Buscar por nome ou e-mail<input key={busca} name="busca" type="search" defaultValue={busca} maxLength={120} className={campo} /></label>
              <button className="min-h-11 rounded-md border border-[#0f6b3f] px-4 py-2.5 font-semibold text-[#0f6b3f] hover:bg-[#f4faf6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f6b3f]">Buscar</button>
            </form>
          )}
          {clientes.length === 0 ? (
            <p className="text-[#3d5046]">{busca ? <>Nenhum cliente encontrado. <Link href="/cliente/painel" className={link}>Ver todos</Link></> : "Nenhum cliente ainda. Cadastre o primeiro com nome e e-mail."}</p>
          ) : (
            <ul className="divide-y divide-[#d5e0d9] border-y border-[#d5e0d9]">
              {clientes.map((c) => (
                <li key={c.id} className="relative px-1 py-5 hover:bg-[#f4faf6]">
                  <Link href={`/cliente/painel/clientes/${c.id}`} className="text-lg font-bold after:absolute after:inset-0 hover:text-[#0f6b3f] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-[#0f6b3f]">{c.nome}</Link>
                  <p className="text-[0.95rem] text-[#3d5046] [overflow-wrap:anywhere]">{c.email}</p>
                  <ul className="mt-3 space-y-2">
                    {c.projetos.map((p) => (
                      <li key={p.id} className="flex flex-wrap items-center gap-x-3 gap-y-1"><Selo situacao={p.situacao} /> {p.nome}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          )}
          {total > 0 && (
            <nav aria-label="Páginas da lista" className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-[#3d5046]">
              <p>{total.toLocaleString("pt-BR")} {total === 1 ? "cliente" : "clientes"}{paginas > 1 && `, página ${pagina} de ${paginas}`}</p>
              {paginas > 1 && (
                <p className="flex gap-6">
                  {pagina > 1 && <Link href={ir(pagina - 1)} className={link}>Anterior</Link>}
                  {pagina < paginas && <Link href={ir(pagina + 1)} className={link}>Próxima</Link>}
                </p>
              )}
            </nav>
          )}
        </div>
        <section aria-labelledby="novo">
          <h2 id="novo" className="text-2xl font-bold tracking-tight">Novo cliente</h2>
          <p className="mt-2 text-[#3d5046]">O cliente entra com este e-mail e um código. Nada é enviado agora: avise pelo WhatsApp quando estiver pronto.</p>
          <Formulario acao={criarCliente} botao="Cadastrar cliente" className="mt-5 space-y-5">
            <label className="block font-semibold">Nome<input name="nome" required maxLength={120} autoComplete="off" className={campo} /></label>
            <label className="block font-semibold">E-mail<input name="email" type="email" required autoComplete="off" className={campo} /></label>
          </Formulario>
        </section>
      </div>
    </Moldura>
  );
}
