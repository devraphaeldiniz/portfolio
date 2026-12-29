import Link from "next/link";
import { redirect } from "next/navigation";
import { emOrdem } from "@/components/cliente/projeto";
import { link, Moldura, Selo } from "@/components/cliente/moldura";
import { clienteDoUsuario } from "@/lib/cliente/dados";
import { ehAdmin, exigirUsuario } from "@/lib/cliente/sessao";
import { whatsapp } from "@/lib/comercial";

export default async function AreaDoCliente() {
  const usuario = await exigirUsuario();
  if (await ehAdmin()) redirect("/cliente/painel");
  const cliente = await clienteDoUsuario(usuario.id);

  return (
    <Moldura>
      <h1 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">Olá, {cliente?.nome ?? "tudo bem?"}</h1>
      {!cliente?.projetos.length ? (
        <p className="mt-4 max-w-[55ch] text-lg leading-relaxed text-[#3d5046]">
          Ainda não há nenhum projeto no seu acesso. Se você esperava ver algo aqui,{" "}
          <a href={whatsapp("Olá, Raphael! Entrei na área do cliente e não vi meu projeto.")} target="_blank" rel="noreferrer" className={link}>me avise no WhatsApp</a>.
        </p>
      ) : (
        <>
          <h2 className="mt-10 text-xl font-bold tracking-tight">Seus projetos</h2>
          <ul className="mt-4 divide-y divide-[#d5e0d9] border-y border-[#d5e0d9]">
            {[...cliente.projetos].sort((a, b) => Number(a.situacao === "entregue") - Number(b.situacao === "entregue")).map((p) => {
              const prontas = p.etapas.filter((e) => e.concluida_em).length;
              const proxima = emOrdem(p.etapas).find((e) => !e.concluida_em);
              return (
                <li key={p.id} className="relative px-1 py-6 transition-colors hover:bg-[#f4faf6]">
                  <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
                    <Link href={`/cliente/projetos/${p.id}`} className="text-xl font-bold after:absolute after:inset-0 hover:text-[#0f6b3f] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-[#0f6b3f]">{p.nome}</Link>
                    <Selo situacao={p.situacao} />
                  </div>
                  <p className="mt-2 text-[#3d5046]">
                    {p.etapas.length > 0 && `${prontas} de ${p.etapas.length} etapas prontas. `}
                    {p.situacao !== "entregue" && proxima && `Próxima: ${proxima.titulo}.`}
                  </p>
                  {p.etapas.length > 0 && (
                    <div aria-hidden="true" className="mt-4 flex h-2 max-w-md gap-1">
                      {p.etapas.map((e, i) => <span key={e.id} className={`flex-1 rounded-sm ${i < prontas ? "bg-[#0f6b3f]" : "bg-[#d5e0d9]"}`} />)}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </>
      )}
    </Moldura>
  );
}
