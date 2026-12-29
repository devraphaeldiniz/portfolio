import Link from "next/link";
import { notFound } from "next/navigation";
import { CamposProjeto } from "@/components/cliente/campos-projeto";
import { campo, Formulario } from "@/components/cliente/formulario";
import { link, Moldura } from "@/components/cliente/moldura";
import { emOrdem, LinhaDocumento } from "@/components/cliente/projeto";
import { projetoPorId } from "@/lib/cliente/dados";
import { data, tiposDocumento } from "@/lib/cliente/formato";
import { exigirAdmin } from "@/lib/cliente/sessao";
import { apagarDocumento, apagarEtapa, criarEtapa, enviarDocumento, marcarEtapa, salvarProjeto } from "../../acoes";

export default async function PainelProjeto({ params }: { params: Promise<{ id: string }> }) {
  await exigirAdmin();
  const projeto = await projetoPorId((await params).id);
  if (!projeto) notFound();
  return (
    <Moldura admin>
      <p className="mb-6"><Link href={`/cliente/painel/clientes/${projeto.cliente_id}`} className={link}>{projeto.clientes.nome}</Link></p>
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <h1 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">{projeto.nome}</h1>
        <Link href={`/cliente/projetos/${projeto.id}`} className={link}>Ver como o cliente vê</Link>
      </div>

      <div className="mt-12 grid gap-14 md:grid-cols-2 md:gap-16">
        <div className="space-y-14">
          <section aria-labelledby="etapas">
            <h2 id="etapas" className="text-2xl font-bold tracking-tight">Etapas</h2>
            {projeto.etapas.length > 0 && (
              <ul className="mt-4 divide-y divide-[#d5e0d9] border-y border-[#d5e0d9]">
                {emOrdem(projeto.etapas).map((e) => (
                  <li key={e.id} className="py-4">
                    <p className="font-semibold">{e.titulo}</p>
                    <p className="text-[0.95rem] text-[#3d5046]">{e.concluida_em ? `Pronta em ${data(e.concluida_em)}` : "Falta fazer"}</p>
                    <div className="-ml-3 flex flex-wrap items-center">
                      <Formulario acao={marcarEtapa} tipo="discreto" botao={e.concluida_em ? "Voltar para falta fazer" : "Marcar como pronta"}>
                        <input type="hidden" name="id" value={e.id} />
                        <input type="hidden" name="pronta" value={e.concluida_em ? "nao" : "sim"} />
                      </Formulario>
                      <Formulario acao={apagarEtapa} tipo="perigo" botao="Apagar" confirmar={`Apagar a etapa "${e.titulo}"?`}>
                        <input type="hidden" name="id" value={e.id} />
                      </Formulario>
                    </div>
                  </li>
                ))}
              </ul>
            )}
            <Formulario acao={criarEtapa} botao="Adicionar etapa" limpar className="mt-6 space-y-5">
              <input type="hidden" name="projeto_id" value={projeto.id} />
              <label className="block font-semibold">Nova etapa<input name="titulo" required maxLength={160} className={campo} /></label>
              <label className="block font-semibold">Explicação para o cliente <span className="font-normal text-[#3d5046]">(opcional)</span><textarea name="detalhe" rows={2} maxLength={1000} className={campo} /></label>
              <label className="flex items-center gap-3"><input name="pronta" type="checkbox" className="size-5 accent-[#0f6b3f]" />Já está pronta</label>
            </Formulario>
          </section>

          <section aria-labelledby="documentos">
            <h2 id="documentos" className="text-2xl font-bold tracking-tight">Documentos</h2>
            {projeto.documentos.length > 0 && (
              <ul className="mt-4 divide-y divide-[#d5e0d9] border-y border-[#d5e0d9]">
                {projeto.documentos.map((d) => (
                  <li key={d.id} className="flex flex-wrap items-center justify-between gap-x-4 py-3">
                    <LinhaDocumento documento={d} />
                    <Formulario acao={apagarDocumento} tipo="perigo" botao="Apagar" confirmar={`Apagar "${d.titulo}"? O arquivo não pode ser recuperado.`}>
                      <input type="hidden" name="id" value={d.id} />
                    </Formulario>
                  </li>
                ))}
              </ul>
            )}
            <Formulario acao={enviarDocumento} botao="Enviar documento" limpar className="mt-6 space-y-5">
              <input type="hidden" name="projeto_id" value={projeto.id} />
              <label className="block font-semibold">
                Tipo
                <select name="tipo" className={campo}>{Object.entries(tiposDocumento).map(([v, nome]) => <option key={v} value={v}>{nome}</option>)}</select>
              </label>
              <label className="block font-semibold">Nome que o cliente vê<input name="titulo" required maxLength={160} placeholder="Contrato assinado" className={campo} /></label>
              <label className="block font-semibold">
                Arquivo em PDF <span className="font-normal text-[#3d5046]">(até 4 MB)</span>
                <input name="arquivo" type="file" accept="application/pdf,.pdf" required className="mt-1.5 block w-full text-base font-normal file:mr-4 file:min-h-11 file:rounded-md file:border-0 file:bg-[#dff1e6] file:px-4 file:font-semibold file:text-[#0b5431]" />
              </label>
            </Formulario>
          </section>
        </div>

        <section aria-labelledby="dados">
          <h2 id="dados" className="text-2xl font-bold tracking-tight">Dados do projeto</h2>
          <Formulario acao={salvarProjeto} botao="Salvar" className="mt-5 space-y-5">
            <input type="hidden" name="id" value={projeto.id} />
            <CamposProjeto projeto={projeto} />
          </Formulario>
        </section>
      </div>
    </Moldura>
  );
}
