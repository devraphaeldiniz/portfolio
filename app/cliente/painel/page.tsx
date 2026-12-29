import Link from "next/link";
import { campo, Formulario } from "@/components/cliente/formulario";
import { Moldura, Selo } from "@/components/cliente/moldura";
import { todosOsClientes } from "@/lib/cliente/dados";
import { exigirAdmin } from "@/lib/cliente/sessao";
import { criarCliente } from "./acoes";

export default async function Painel() {
  await exigirAdmin();
  const clientes = await todosOsClientes();
  return (
    <Moldura admin>
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Clientes</h1>
      <div className="mt-10 grid gap-14 md:grid-cols-[1.35fr_1fr] md:gap-16">
        {clientes.length === 0 ? (
          <p className="text-[#3d5046]">Nenhum cliente ainda. Cadastre o primeiro com nome e e-mail.</p>
        ) : (
          <ul className="divide-y divide-[#d5e0d9] self-start border-y border-[#d5e0d9]">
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
