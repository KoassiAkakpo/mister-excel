import { Fragment } from "react";
import { tokenize } from "../engine/highlight";

/** Formule colorée comme dans la barre de formule : références, textes et noms de fonctions.
    wrap : autorise le retour à la ligne après « ( », « ; » et « , » plutôt qu'au milieu d'un mot. */
export default function FormulaText({ formula, wrap = false }: { formula: string; wrap?: boolean }) {
  return (
    <>
      {tokenize(formula).tokens.map((tk, i) => {
        const el = tk.k === "ref" ? <span style={{ color: tk.color }}>{tk.s}</span>
          : tk.k === "str" ? <span className="text-[#B45309]">{tk.s}</span>
          : tk.k === "fn" ? <span className="font-semibold text-brand">{tk.s}</span>
          : tk.s;
        return <Fragment key={i}>{el}{wrap && tk.k !== "str" && /[(;,]$/.test(tk.s) && <wbr />}</Fragment>;
      })}
    </>
  );
}
