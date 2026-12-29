import { link, Selo } from "@/components/cliente/moldura";
import { data, reais, tamanho, tiposDocumento } from "@/lib/cliente/formato";
import type { Documento, Etapa, Projeto } from "@/lib/cliente/dados";
import { whatsapp } from "@/lib/comercial";

/** Prontas primeiro, na ordem em que ficaram prontas; depois as que faltam, na ordem combinada. */
export function emOrdem(etapas: Etapa[]) {
  return [...etapas].sort(
    (a, b) => (a.concluida_em ?? "9999").localeCompare(b.concluida_em ?? "9999") || a.criado_em.localeCompare(b.criado_em),
  );
}

export function Andamento({ etapas }: { etapas: Etapa[] }) {
  const prontas = etapas.filter((e) => e.concluida_em).length;
  const ordenadas = emOrdem(etapas);
  const proxima = ordenadas.find((e) => !e.concluida_em)?.id;

  return (
    <section aria-labelledby="andamento">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 id="andamento" className="text-2xl font-bold tracking-tight">Andamento</h2>
        {etapas.length > 0 && <p className="text-[#3d5046]">{prontas} de {etapas.length} {etapas.length === 1 ? "etapa pronta" : "etapas prontas"}</p>}
      </div>
      {etapas.length === 0 ? (
        <p className="mt-4 text-[#3d5046]">As etapas aparecem aqui assim que o trabalho for organizado.</p>
      ) : (
        <ol className="mt-6">
          {ordenadas.map((e) => (
            <li key={e.id} className="group relative pb-7 pl-10 last:pb-0">
              <span aria-hidden="true" className={`absolute bottom-0 left-[0.69rem] top-6 w-0.5 group-last:hidden ${e.concluida_em ? "bg-[#0f6b3f]" : "bg-[#d5e0d9]"}`} />
              <span
                aria-hidden="true"
                className={`absolute left-0 top-0.5 grid size-6 place-items-center rounded-full border-2 text-sm font-bold ${
                  e.concluida_em ? "border-[#0f6b3f] bg-[#0f6b3f] text-white" : e.id === proxima ? "border-[#0f6b3f] bg-white" : "border-[#b9c8bf] bg-white"
                }`}
              >
                {e.concluida_em ? "✓" : ""}
              </span>
              <p className={`text-lg leading-snug ${e.concluida_em || e.id === proxima ? "font-semibold" : "text-[#3d5046]"}`}>{e.titulo}</p>
              <p className="text-[0.95rem] text-[#3d5046]">
                {e.concluida_em ? `Pronta em ${data(e.concluida_em)}` : e.id === proxima ? "Próxima etapa" : "Ainda não começou"}
              </p>
              {e.detalhe && <p className="mt-1 max-w-[60ch] leading-relaxed text-[#3d5046]">{e.detalhe}</p>}
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}

export function LinhaDocumento({ documento }: { documento: Documento }) {
  return (
    <div className="min-w-0">
      <a href={`/cliente/documentos/${documento.id}`} className={`${link} inline-block py-1 [overflow-wrap:anywhere]`}>{documento.titulo}</a>
      <p className="text-sm text-[#3d5046]">{tiposDocumento[documento.tipo]}, PDF de {tamanho(documento.tamanho)}, enviado em {data(documento.criado_em)}</p>
    </div>
  );
}

export function FichaProjeto({ projeto }: { projeto: Projeto }) {
  return (
    <>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <h1 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">{projeto.nome}</h1>
        <Selo situacao={projeto.situacao} />
      </div>
      {projeto.resumo && <p className="mt-4 max-w-[62ch] text-lg leading-relaxed text-[#3d5046]">{projeto.resumo}</p>}

      <div className="mt-12 grid gap-12 md:grid-cols-[1.35fr_1fr] md:gap-16">
        <Andamento etapas={projeto.etapas} />
        <div className="space-y-12">
          <section aria-labelledby="documentos">
            <h2 id="documentos" className="text-2xl font-bold tracking-tight">Documentos</h2>
            {projeto.documentos.length === 0 ? (
              <p className="mt-4 text-[#3d5046]">Contrato e recibos aparecem aqui assim que forem enviados.</p>
            ) : (
              <ul className="mt-4 divide-y divide-[#d5e0d9] border-y border-[#d5e0d9]">
                {projeto.documentos.map((d) => <li key={d.id} className="py-3"><LinhaDocumento documento={d} /></li>)}
              </ul>
            )}
          </section>

          <section aria-labelledby="contratado">
            <h2 id="contratado" className="text-2xl font-bold tracking-tight">O que foi contratado</h2>
            {projeto.escopo.length > 0 && (
              <ul className="mt-4 list-disc space-y-1.5 pl-5 leading-relaxed marker:text-[#0f6b3f]">
                {projeto.escopo.map((item, i) => <li key={i}>{item}</li>)}
              </ul>
            )}
            <dl className="mt-5 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2">
              <dt className="text-[#3d5046]">Valor</dt><dd className="font-semibold tabular-nums">{reais(projeto.valor_centavos)}</dd>
              <dt className="text-[#3d5046]">Início</dt><dd className="tabular-nums">{projeto.inicio ? data(projeto.inicio) : "A combinar"}</dd>
              <dt className="text-[#3d5046]">Previsão</dt><dd className="tabular-nums">{projeto.previsao ? data(projeto.previsao) : "A combinar"}</dd>
            </dl>
          </section>
        </div>
      </div>

      <p className="mt-14 border-t border-[#d5e0d9] pt-6 text-[#3d5046]">
        Ficou com alguma dúvida?{" "}
        <a href={whatsapp(`Olá, Raphael! Tenho uma dúvida sobre o projeto ${projeto.nome}.`)} target="_blank" rel="noreferrer" className={link}>Me chame no WhatsApp</a>
      </p>
    </>
  );
}
