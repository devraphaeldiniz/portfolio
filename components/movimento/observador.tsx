"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Revela os elementos com data-revela quando entram na tela e recolhe o topo ao rolar para baixo.
 * O conteúdo só é escondido por este código: sem JavaScript, tudo aparece normalmente.
 */
export function Observador() {
  const caminho = usePathname();

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observador = new IntersectionObserver(
      (entradas) => {
        for (const { isIntersecting, target } of entradas) {
          if (!isIntersecting) continue;
          (target as HTMLElement).dataset.estado = "entra";
          observador.unobserve(target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );

    const alvos = [...document.querySelectorAll<HTMLElement>("[data-revela]")].filter(
      (el) => el.getBoundingClientRect().top > innerHeight,
    );
    for (const el of alvos) {
      el.dataset.estado = "espera";
      observador.observe(el);
    }

    return () => {
      observador.disconnect();
      for (const el of alvos) delete el.dataset.estado;
    };
  }, [caminho]);

  useEffect(() => {
    const raiz = document.documentElement;
    let anterior = scrollY;

    function aoRolar() {
      const atual = scrollY;
      if (Math.abs(atual - anterior) < 6) return;
      raiz.toggleAttribute("data-topo-recolhido", atual > anterior && atual > 160);
      anterior = atual;
    }

    raiz.removeAttribute("data-topo-recolhido");
    addEventListener("scroll", aoRolar, { passive: true });
    return () => removeEventListener("scroll", aoRolar);
  }, [caminho]);

  return null;
}
