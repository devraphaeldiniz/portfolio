import { campo } from "@/components/cliente/formulario";
import type { Projeto } from "@/lib/cliente/dados";
import { situacoes } from "@/lib/cliente/formato";

export function CamposProjeto({ projeto }: { projeto?: Projeto }) {
  const valor = projeto && (projeto.valor_centavos / 100).toLocaleString("pt-BR", { minimumFractionDigits: 2 });
  return (
    <>
      <label className="block font-semibold">Nome do projeto<input name="nome" required maxLength={120} defaultValue={projeto?.nome} className={campo} /></label>
      <label className="block font-semibold">Resumo<textarea name="resumo" rows={3} maxLength={1000} defaultValue={projeto?.resumo} className={campo} /></label>
      <label className="block font-semibold">
        O que foi contratado <span className="font-normal text-[#3d5046]">(um item por linha)</span>
        <textarea name="escopo" rows={5} defaultValue={projeto?.escopo.join("\n")} className={campo} />
      </label>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block font-semibold">Valor em reais<input name="valor" required inputMode="decimal" placeholder="1.800,00" defaultValue={valor} className={campo} /></label>
        <label className="block font-semibold">
          Situação
          <select name="situacao" defaultValue={projeto?.situacao ?? "combinado"} className={campo}>
            {Object.entries(situacoes).map(([v, nome]) => <option key={v} value={v}>{nome}</option>)}
          </select>
        </label>
        <label className="block font-semibold">Início<input name="inicio" type="date" defaultValue={projeto?.inicio ?? ""} className={campo} /></label>
        <label className="block font-semibold">Previsão<input name="previsao" type="date" defaultValue={projeto?.previsao ?? ""} className={campo} /></label>
      </div>
    </>
  );
}
