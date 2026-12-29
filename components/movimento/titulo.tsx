import { Fragment, type CSSProperties } from "react";

/** Título em que cada palavra sobe em sequência. "celula" marca uma palavra como célula de planilha selecionada. */
export function Titulo({ texto, celula, className }: { texto: string; celula?: string; className?: string }) {
  return (
    <h1 className={className}>
      {texto.split(" ").map((palavra, i) => (
        <Fragment key={i}>
          {i > 0 && " "}
          <span className={palavra === celula ? "celula" : undefined}>
            <span className="palavra">
              <span style={{ "--i": i } as CSSProperties}>{palavra}</span>
            </span>
          </span>
        </Fragment>
      ))}
    </h1>
  );
}
