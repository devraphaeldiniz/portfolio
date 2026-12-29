"use client";

import { useEffect } from "react";

export default function Erro({ error, retry }: { error: Error & { digest?: string }; retry: () => void }) {
  useEffect(() => console.error(error), [error]);
  return (
    <main className="flex min-h-screen flex-col items-start justify-center gap-5 bg-white px-5 font-sans text-[#13231b] sm:px-[12vw]">
      <h1 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">Esta página não abriu</h1>
      <p className="max-w-[55ch] text-lg leading-relaxed text-[#3d5046]">Algo deu errado do meu lado. Tente de novo. Se continuar, espere alguns minutos.</p>
      <button onClick={() => retry()} className="min-h-11 rounded-md bg-[#0f6b3f] px-5 py-2.5 font-semibold text-white hover:bg-[#0b5431] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f6b3f]">Tentar de novo</button>
    </main>
  );
}
