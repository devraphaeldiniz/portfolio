/// <reference types="react/canary" />
import { ViewTransition, type ReactNode } from "react";

/** Anima a troca de página. O tipo "cortina" vem dos links entre o site comercial e o portfólio. */
export function Pagina({ children }: { children: ReactNode }) {
  return (
    <ViewTransition
      enter={{ cortina: "cortina", default: "pagina" }}
      exit={{ cortina: "cortina", default: "pagina" }}
      default="none"
    >
      {children}
    </ViewTransition>
  );
}
