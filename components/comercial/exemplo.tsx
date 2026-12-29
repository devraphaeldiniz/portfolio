import Image from "next/image";
import Link from "next/link";
import type { Exemplo } from "@/lib/comercial";

export function CartaoExemplo({ exemplo }: { exemplo: Exemplo }) {
  return (
    <article>
      <div data-revela="imagem" className="group relative aspect-[16/10] overflow-hidden rounded-lg border border-[#c6d5cc] bg-[#13231b]">
        <Image src={exemplo.imagem} alt={exemplo.alt} fill sizes="(min-width: 768px) 560px, 100vw" className="object-cover object-top transition-[scale] duration-700 ease-out group-hover:scale-[1.03]" />
      </div>
      <h3 className="mt-5 text-xl font-bold tracking-tight">{exemplo.nome}</h3>
      <p className="mt-2 max-w-[60ch] leading-relaxed text-[#3d5046]">{exemplo.texto}</p>
      <p className="mt-3 flex flex-wrap gap-x-6 font-semibold text-[#0f6b3f]">
        <a href={exemplo.demo} target="_blank" rel="noreferrer" className="py-2 underline underline-offset-4 hover:text-[#0b5431]">Testar a demonstração</a>
        <Link href={`/projetos/${exemplo.slug}`} className="py-2 underline underline-offset-4 hover:text-[#0b5431]">Ver como foi feito</Link>
      </p>
    </article>
  );
}
