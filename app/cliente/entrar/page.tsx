import Link from "next/link";
import { redirect } from "next/navigation";
import { link } from "@/components/cliente/moldura";
import { Pagina } from "@/components/movimento/pagina";
import { usuarioAtual } from "@/lib/cliente/sessao";
import { whatsapp } from "@/lib/comercial";
import { FormularioEntrada } from "./formulario";

export default async function Entrar() {
  if (await usuarioAtual()) redirect("/cliente");
  return (
    <Pagina>
      <div className="grid min-h-screen bg-white font-sans text-[#13231b] md:grid-cols-[1fr_1.1fr]">
        <div className="flex flex-col justify-between gap-8 bg-[#0f3d27] px-5 py-8 text-white sm:px-10 md:py-12">
          <Link href="/" className="self-start text-lg font-bold leading-tight tracking-tight">
            Raphael Diniz <span className="block text-[0.8rem] font-medium tracking-normal text-[#cfe5d8]">Consultoria de Software</span>
          </Link>
          <div>
            <h1 className="max-w-[16ch] text-balance text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">Seu projeto, do contrato à entrega.</h1>
            <p className="mt-4 max-w-[42ch] text-lg leading-relaxed text-[#cfe5d8]">Contrato, recibos e o que já foi feito, para você consultar quando quiser.</p>
          </div>
          <span className="hidden md:block" />
        </div>
        <main className="flex flex-col justify-center px-5 py-12 sm:px-10">
          <div className="w-full max-w-md md:mx-auto">
            <h2 className="mb-6 text-2xl font-bold tracking-tight">Entrar na área do cliente</h2>
            <FormularioEntrada />
            <p className="mt-10 text-[#3d5046]">
              Ainda não tem acesso?{" "}
              <a href={whatsapp("Olá, Raphael! Quero acesso à área do cliente.")} target="_blank" rel="noreferrer" className={link}>Fale comigo no WhatsApp</a>
            </p>
            <p className="mt-3 text-[#3d5046]"><Link href="/cliente/privacidade" className={link}>Como cuido dos seus dados</Link></p>
          </div>
        </main>
      </div>
    </Pagina>
  );
}
