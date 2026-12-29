import type { Metadata } from "next";
import Link from "next/link";
import { link } from "@/components/cliente/moldura";
import { Pagina } from "@/components/movimento/pagina";
import { email, nomeEmpresa, whatsapp } from "@/lib/comercial";

export const metadata: Metadata = {
  title: "Privacidade na área do cliente",
  description: "Quais dados ficam na área do cliente, para que servem e como pedir a exclusão.",
};

const partes: { titulo: string; itens: string[] }[] = [
  {
    titulo: "O que fica guardado",
    itens: [
      "Seu nome e seu e-mail.",
      "O que foi contratado: descrição, valor, prazos e andamento.",
      "Os documentos do trabalho, como contrato, recibos, orçamento e relatórios. Eles podem trazer CPF ou CNPJ, endereço e dados de pagamento.",
      "Registros técnicos de acesso, como data, horário e endereço IP, usados para proteger a conta.",
    ],
  },
  {
    titulo: "Para que serve",
    itens: [
      "Cumprir o que combinamos e deixar os documentos à sua disposição.",
      "Confirmar que é você quem está entrando, com o código enviado por e-mail.",
      "Guardar os comprovantes que a lei pede ou que podem ser necessários em caso de dúvida sobre o contrato.",
      "Seus dados não são vendidos nem usados para propaganda.",
    ],
  },
  {
    titulo: "Quem tem acesso",
    itens: [
      "Você e eu. Um cliente não vê os dados de outro.",
      "As empresas que fazem o sistema funcionar: Supabase (banco de dados e arquivos), Vercel (hospedagem do site) e Resend (envio do código por e-mail). Parte do serviço delas pode funcionar fora do Brasil.",
      "Autoridades, quando a lei obrigar.",
    ],
  },
  {
    titulo: "Por quanto tempo",
    itens: [
      "Enquanto o trabalho estiver em andamento e por até 5 anos depois da entrega ou do último pagamento, prazo em que ainda pode ser preciso comprovar o que foi combinado. Depois disso, eu apago.",
      "Você pode pedir antes que os documentos saiam da área do cliente. Se a lei exigir que eu guarde algum, eu explico qual e por quê.",
    ],
  },
  {
    titulo: "Cookies",
    itens: ["A área do cliente usa só o cookie que mantém você conectado. Ele não serve para propaganda nem acompanha você em outros sites. A entrada vence depois de 1 dia sem uso e, no máximo, em 7 dias."],
  },
];

export default function Privacidade() {
  return (
    <Pagina>
      <div className="min-h-screen bg-white font-sans text-[#13231b] selection:bg-[#bfe5cd]">
        <header className="border-b border-[#d5e0d9]">
          <div className="mx-auto max-w-3xl px-5 py-3 sm:px-8">
            <Link href="/cliente" className="text-lg font-bold leading-tight tracking-tight">
              Raphael Diniz <span className="block text-[0.8rem] font-medium tracking-normal text-[#3d5046]">Área do cliente</span>
            </Link>
          </div>
        </header>
        <main className="mx-auto max-w-3xl px-5 py-10 sm:px-8 sm:py-14">
          <h1 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">Seus dados na área do cliente</h1>
          <p className="mt-4 max-w-[62ch] text-lg leading-relaxed text-[#3d5046]">
            {nomeEmpresa} é o nome com que eu, Raphael Diniz, presto serviços. Sou o responsável pelos dados que ficam aqui. Este aviso vale só para a área do cliente.
          </p>
          {partes.map((p) => (
            <section key={p.titulo} className="mt-10">
              <h2 className="text-2xl font-bold tracking-tight">{p.titulo}</h2>
              <ul className="mt-3 max-w-[65ch] list-disc space-y-2 pl-5 leading-relaxed marker:text-[#0f6b3f]">
                {p.itens.map((i) => <li key={i}>{i}</li>)}
              </ul>
            </section>
          ))}
          <section className="mt-10">
            <h2 className="text-2xl font-bold tracking-tight">Seus direitos</h2>
            <p className="mt-3 max-w-[65ch] leading-relaxed">
              Você pode pedir para ver, corrigir, receber uma cópia ou apagar seus dados, e perguntar com quem eles foram compartilhados. Fale comigo em{" "}
              <a href={`mailto:${email}`} className={`${link} [overflow-wrap:anywhere]`}>{email}</a> ou pelo{" "}
              <a href={whatsapp("Olá, Raphael! Quero falar sobre os meus dados na área do cliente.")} target="_blank" rel="noreferrer" className={link}>WhatsApp</a>. Se eu não resolver, você também pode procurar a Autoridade Nacional de Proteção de Dados (ANPD).
            </p>
          </section>
          <p className="mt-10 text-[#3d5046]">Atualizado em 29/12/2026.</p>
        </main>
      </div>
    </Pagina>
  );
}
