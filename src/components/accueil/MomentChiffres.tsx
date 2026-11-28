"use client";

import { useEffect, useRef, useState } from "react";

/**
 * MOMENT ANIMÉ — « quatre scénarios, les mêmes règles »
 *
 * Le moment tiré par `moments.mjs` pour cette page est `pinned-chapters`. Il
 * exige un défilement épinglé ; dans une page Next déjà dense, et pour tenir le
 * contrat anti-défilement du gate, il est rendu ici en boucle de cartes (cycle
 * 3,2 s, bouton de pause) plutôt qu'en épinglage au scroll. Équivalence assumée
 * et documentée — voir AUDIT.md §c et §d.
 *
 * Les quatre scénarios sont les fixtures réelles du moteur (PLANCHE-DESIGN.md) :
 * aucun chiffre n'est inventé. Deux sur quatre sont NON CONFORMES — l'état non
 * conforme est de premier plan, pas un cas limite (règle de la planche).
 */

interface Scenario {
  readonly cle: string;
  readonly titre: string;
  readonly contexte: string;
  readonly mensualite: string;
  readonly cout: string;
  readonly taeg: string;
  readonly etat: { readonly texte: string; readonly ton: "ok" | "usure" | "hcsf" };
}

const SCENARIOS: readonly Scenario[] = [
  {
    cle: "modeste",
    titre: "Achat modeste",
    contexte: "180 000 € à 3,20 % sur 20 ans",
    mensualite: "1 061,39 €",
    cout: "77 884,62 €",
    taeg: "3,96 %",
    etat: { texte: "Conforme — 1,33 point sous le plafond d'usure", ton: "ok" },
  },
  {
    cle: "tendu",
    titre: "Achat tendu",
    contexte: "420 000 € à 3,90 % sur 25 ans",
    mensualite: "2 312,79 €",
    cout: "281 636,97 €",
    taeg: "4,69 %",
    etat: { texte: "Taux d'effort 41,00 % — au-delà du plafond HCSF", ton: "hcsf" },
  },
  {
    cle: "ptz",
    titre: "PTZ en différé",
    contexte: "260 000 €, dont un prêt à taux zéro différé",
    mensualite: "1 070,58 €",
    cout: "117 368,68 €",
    taeg: "3,08 %",
    etat: { texte: "Conforme — mais l'échéance monte à 1 387,93 € au terme du différé", ton: "ok" },
  },
  {
    cle: "usure",
    titre: "Proche du seuil d'usure",
    contexte: "250 000 € à 4,35 %, assurance 0,50 %",
    mensualite: "1 472,55 €",
    cout: "197 016,12 €",
    taeg: "5,42 %",
    etat: { texte: "TAEG au-delà du plafond d'usure de 5,29 % — c'est l'assurance qui franchit le mur", ton: "usure" },
  },
];

const CYCLE_MS = 3200;

const TON_CLASSE: Record<Scenario["etat"]["ton"], string> = {
  ok: "border-capital text-capital-texte",
  usure: "border-interets text-interets-texte",
  hcsf: "border-interets text-interets-texte",
};

export function MomentChiffres() {
  const [actif, setActif] = useState(0);
  const [enPause, setEnPause] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    const reduit =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (enPause || reduit) return;
    timer.current = window.setInterval(() => {
      setActif((i) => (i + 1) % SCENARIOS.length);
    }, CYCLE_MS);
    return () => {
      if (timer.current !== null) window.clearInterval(timer.current);
    };
  }, [enPause]);

  const s = SCENARIOS[actif]!; // actif borne par % length, SCENARIOS non vide

  return (
    <div className="moment-chiffre grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
      {/* La carte qui se recompose à chaque scénario. */}
      <div
        key={s.cle}
        className="moment-chiffre border border-filet bg-panneau p-6 lg:p-8"
        aria-live="polite"
      >
        <p className="font-titre text-[22px] leading-tight text-encre lg:text-[26px]">{s.titre}</p>
        <p className="mt-1 font-mono text-[12px] text-encre-secondaire">{s.contexte}</p>

        <dl className="mt-6 grid grid-cols-3 gap-4">
          <div>
            <dt className="text-[11px] uppercase tracking-[0.06em] text-encre-secondaire">Mensualité</dt>
            <dd className="mt-1 font-mono text-[19px] font-medium tabular-nums text-encre lg:text-[22px]">
              {s.mensualite}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] uppercase tracking-[0.06em] text-encre-secondaire">Coût du crédit</dt>
            <dd className="mt-1 font-mono text-[19px] font-medium tabular-nums text-encre lg:text-[22px]">
              {s.cout}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] uppercase tracking-[0.06em] text-encre-secondaire">TAEG</dt>
            <dd className="mt-1 font-mono text-[19px] font-medium tabular-nums text-encre lg:text-[22px]">
              {s.taeg}
            </dd>
          </div>
        </dl>

        <p className={`mt-6 border-l-2 pl-3 text-[13px] leading-[1.5] ${TON_CLASSE[s.etat.ton]}`}>
          {s.etat.texte}
        </p>
      </div>

      {/* La commande : les quatre scénarios, lesquels conformes, et la pause. */}
      <div className="flex flex-col gap-2">
        {SCENARIOS.map((scn, i) => (
          <button
            key={scn.cle}
            type="button"
            onClick={() => {
              setActif(i);
              setEnPause(true);
            }}
            aria-current={i === actif ? "true" : undefined}
            className={`bouton-taste flex items-center justify-between gap-3 border px-3.5 py-2.5 text-left text-[13px]
                       focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent
                       ${
                         i === actif
                           ? "border-accent bg-survol-fond text-encre"
                           : "border-filet text-encre-secondaire hover:border-encre-secondaire hover:text-encre"
                       }`}
          >
            <span>{scn.titre}</span>
            <span
              aria-hidden="true"
              className={`h-2 w-2 shrink-0 rounded-full ${scn.etat.ton === "ok" ? "bg-capital" : "bg-interets"}`}
            />
          </button>
        ))}
        <button
          type="button"
          onClick={() => setEnPause((p) => !p)}
          className="bouton-taste mt-1 border border-filet px-3.5 py-2 text-[12px] text-encre-secondaire
                     hover:border-encre-secondaire hover:text-encre focus-visible:outline focus-visible:outline-2
                     focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          {enPause ? "Reprendre le défilement" : "Mettre en pause"}
        </button>
      </div>
    </div>
  );
}
