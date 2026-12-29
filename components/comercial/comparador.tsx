"use client";

import { useEffect, useRef, useState } from "react";

type Linha = { nome: string; preco: string; prazo: string };

const inicial: Linha[] = [
  { nome: "Fornecedor A", preco: "1480", prazo: "12" },
  { nome: "Fornecedor B", preco: "1560", prazo: "4" },
  { nome: "Fornecedor C", preco: "1690", prazo: "3" },
];

const pesoFinal = 70;

export function Comparador() {
  const [linhas, setLinhas] = useState(inicial);
  const [pesoPreco, setPesoPreco] = useState(pesoFinal);
  const [mexeu, setMexeu] = useState(false);
  const quadro = useRef(0);
  const caixa = useRef<HTMLDivElement>(null);

  // Quando aparece na tela, a comparação começa olhando só o preço e caminha até o equilíbrio: a escolha muda diante do visitante.
  useEffect(() => {
    if (!caixa.current || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let inicio = 0;
    function passo(agora: number) {
      const t = Math.min(Math.max((agora - inicio) / 1800, 0), 1);
      const suave = t * t * (3 - 2 * t);
      setPesoPreco(Math.round(100 - (100 - pesoFinal) * suave));
      if (t < 1) quadro.current = requestAnimationFrame(passo);
    }
    const observador = new IntersectionObserver(([entrada]) => {
      if (!entrada.isIntersecting) return setPesoPreco(100);
      observador.disconnect();
      inicio = performance.now() + 1500;
      quadro.current = requestAnimationFrame(passo);
    }, { threshold: 0.5 });
    observador.observe(caixa.current);
    return () => {
      observador.disconnect();
      cancelAnimationFrame(quadro.current);
    };
  }, []);

  function parar() {
    cancelAnimationFrame(quadro.current);
    setMexeu(true);
  }

  const validas = linhas.map((l) => ({ preco: Number(l.preco), prazo: Number(l.prazo) }));
  const ok = validas.map((v) => v.preco > 0 && v.prazo > 0);
  const boas = validas.filter((_, i) => ok[i]);
  const menorPreco = Math.min(...boas.map((v) => v.preco));
  const menorPrazo = Math.min(...boas.map((v) => v.prazo));
  const pontos = validas.map((v, i) => (ok[i] ? pesoPreco * (menorPreco / v.preco) + (100 - pesoPreco) * (menorPrazo / v.prazo) : -1));
  const melhor = boas.length ? pontos.indexOf(Math.max(...pontos)) : -1;

  function mudar(i: number, campo: "preco" | "prazo", valor: string) {
    setLinhas((atual) => atual.map((l, j) => (j === i ? { ...l, [campo]: valor } : l)));
  }

  const campo =
    "w-full rounded border border-[#8ea698] bg-white px-2 py-2.5 text-right text-base tabular-nums focus:border-[#0f6b3f] focus:outline-2 focus:outline-[#0f6b3f]";

  return (
    <div ref={caixa} onPointerDown={parar} onFocus={parar} className="rounded-lg border border-[#c6d5cc] bg-white">
      <p className="border-b border-[#d5e0d9] px-4 py-4 text-lg font-bold sm:px-5">Qual fornecedor vale mais a pena?</p>
      <div className="px-2 py-3 sm:px-3">
        <table className="w-full table-fixed border-separate border-spacing-y-1 text-left">
          <thead className="text-sm text-[#3d5046]">
            <tr>
              <th scope="col" className="w-[36%] px-2 font-medium">Proposta</th>
              <th scope="col" className="px-2 text-right font-medium">Preço (R$)</th>
              <th scope="col" className="w-[20%] px-2 text-right font-medium">Dias</th>
              <th scope="col" className="w-[17%] px-2 text-right font-medium">Nota</th>
            </tr>
          </thead>
          <tbody>
            {linhas.map((l, i) => (
              <tr key={l.nome} className={`transition-colors duration-500 ${i === melhor ? "bg-[#d3efdd]" : ""}`}>
                <th scope="row" className="rounded-l px-2 py-2 text-[0.95rem] font-semibold">{l.nome}</th>
                <td className="px-1.5 py-2"><input aria-label={`Preço do ${l.nome}, em reais`} type="number" min="1" inputMode="decimal" value={l.preco} onChange={(e) => mudar(i, "preco", e.target.value)} className={campo} /></td>
                <td className="px-1.5 py-2"><input aria-label={`Prazo do ${l.nome}, em dias`} type="number" min="1" inputMode="numeric" value={l.prazo} onChange={(e) => mudar(i, "prazo", e.target.value)} className={campo} /></td>
                <td className="rounded-r px-2 py-2 text-right text-lg font-bold tabular-nums">{ok[i] ? Math.round(pontos[i]) : "?"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="border-t border-[#d5e0d9] px-4 py-4 sm:px-5">
        <label htmlFor="peso" className="flex flex-wrap justify-between gap-x-4 text-[0.95rem] text-[#3d5046]">
          <span>O que pesa mais para você?</span>
          <span className="font-semibold tabular-nums text-[#13231b]">Preço {pesoPreco}% e prazo {100 - pesoPreco}%</span>
        </label>
        <input id="peso" type="range" min="0" max="100" step="5" value={pesoPreco} onChange={(e) => setPesoPreco(Number(e.target.value))} className="mt-2 h-8 w-full cursor-pointer accent-[#0f6b3f]" />
        <p aria-live={mexeu ? "polite" : "off"} className="mt-1 min-h-12 leading-relaxed">
          {melhor >= 0 ? (
            <><strong>{linhas[melhor].nome}</strong> é a melhor escolha com esse critério.</>
          ) : (
            "Preencha preço e prazo de pelo menos um fornecedor."
          )}
        </p>
      </div>
    </div>
  );
}
