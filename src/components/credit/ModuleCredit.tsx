"use client";

import Link from "next/link";
import { useState } from "react";
import { formatEuros, formatPourcentage } from "@/lib/format";
import { BandeauIndicateurs } from "./BandeauIndicateurs";
import { PanneauParametres } from "./PanneauParametres";
import { RubanAmortissement } from "./RubanAmortissement";
import { TableauAmortissement } from "./TableauAmortissement";
import { useScenario } from "./useScenario";

/**
 * MODULE CRÉDIT — l'écran de référence
 *
 * Saisie à gauche, résultat à droite, comme le veut le brief §6. Le résultat
 * réagit immédiatement : aucun bouton « calculer », aucune animation d'attente.
 *
 * SUR UN ÉCRAN ÉTROIT, LE VERDICT PASSE DEVANT — `UI-006`. Les deux colonnes
 * s'empilaient dans l'ordre du DOM : dix champs de saisie, puis les chiffres. Il
 * fallait donc traverser tout le formulaire pour voir la première mensualité,
 * alors qu'elle est déjà calculée à l'arrivée — le scénario par défaut est
 * complet. L'ordre du document est désormais « ce que ça donne, ce qui le
 * produit, le détail », et c'est la grille de bureau qui replace le panneau à
 * gauche par un placement explicite.
 *
 * Le bandeau et l'alerte de dépassement voyagent ensemble : l'alerte explique
 * l'indicateur qu'elle a fait passer en brique, les séparer les rendrait tous
 * les deux muets.
 *
 * L'ordre de tabulation suit le document et non le dessin. Il reste cohérent
 * dans les deux cas — on lit un résumé avant de le modifier — et c'est le prix
 * à payer pour hisser le résumé sans le dupliquer. Une seconde copie du bandeau
 * cachée par média serait deux `role="status"` pour un seul chiffre.
 */
export function ModuleCredit() {
  const { scenario, definir, plan, params } = useScenario();
  const [copie, setCopie] = useState(false);
  const [anneeChoisie, setAnneeChoisie] = useState<number | null>(null);

  const conforme = plan.usury.compliant && plan.hcsf.compliant;

  // Le curseur de lecture ouvre sur l'année où le crédit bascule — celle où
  // l'échéance rembourse enfin plus de capital qu'elle ne paie d'intérêts.
  // C'est le seul moment que le ruban existe pour montrer ; l'ouvrir sur la
  // première année reviendrait à faire chercher.
  const anneeBascule = plan.crossoverMonth !== null ? Math.ceil(plan.crossoverMonth / 12) : 1;
  const dernier = plan.annual.length;
  // Bornée à chaque rendu plutôt que réinitialisée par un effet : raccourcir la
  // durée ne doit pas laisser le curseur pointer une année qui n'existe plus.
  const annee = Math.min(Math.max(anneeChoisie ?? anneeBascule, 1), Math.max(dernier, 1));

  return (
    <div className="min-h-full bg-papier text-encre">
      {/*
        HÉRO RIM — l'en-tête traité comme la barre de commande d'un instrument.
        Titre en graisse moyenne, le résumé du prêt en mesure (Geist Mono), et
        l'état des deux plafonds lu d'un coup d'œil avant le détail. Rien n'est
        dupliqué du bandeau : le héros porte le contexte, le bandeau les chiffres.
      */}
      <header className="hm-band px-6 py-5 lg:px-8">
        <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-4">
          <div className="min-w-0">
            <h1 className="font-titre text-[26px] font-medium tracking-[-0.035em] text-encre lg:text-[32px]">
              Votre crédit, échéance par échéance
            </h1>
            <p className="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-1 text-[13px] text-encre-secondaire">
              <span className="font-mono tabular-nums text-encre">
                {formatEuros(plan.totalPrincipal)}
              </span>
              <span aria-hidden="true">·</span>
              <span className="text-encre">
                <span className="font-mono tabular-nums">{Math.round(scenario.dureeMois / 12)}</span> ans
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums text-encre">
                {formatPourcentage(scenario.taux)}
              </span>
              <span className="ml-1">
                barèmes du {plan.usury.quarter.replace("-T", ", trimestre ")}
              </span>
            </p>
          </div>

          <div className="flex flex-col items-start gap-3 sm:items-end">
            <button
              type="button"
              onClick={() => {
                void navigator.clipboard?.writeText(window.location.href);
                setCopie(true);
                window.setTimeout(() => setCopie(false), 2200);
              }}
              className="border border-accent px-3 py-1.5 text-[12px] text-accent transition-colors
                         hover:bg-survol-fond focus-visible:outline focus-visible:outline-2
                         focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              {copie ? "Lien copié" : "Copier le lien de ce scénario"}
            </button>
            <div className="flex gap-2">
              <StatutPlafond nom="Usure" conforme={plan.usury.compliant} />
              <StatutPlafond nom="HCSF" conforme={plan.hcsf.compliant} />
            </div>
          </div>
        </div>
      </header>

      <div className="px-6 py-6 lg:px-8">

      <div
        className="grid grid-cols-1 gap-5
                   lg:grid-cols-[296px_minmax(0,1fr)] lg:grid-rows-[auto_minmax(0,1fr)] lg:gap-6"
      >
        <div className="flex min-w-0 flex-col gap-5 lg:col-start-2 lg:row-start-1">
          <BandeauIndicateurs plan={plan} />

          {!conforme && (
            <div
              data-non-conforme
              role="status"
              className="border border-l-4 border-interets bg-panneau px-3.5 py-3"
            >
              {!plan.hcsf.compliant && (
                <p className="mb-2 text-[13px] leading-[1.55] last:mb-0">
                  <strong className="font-semibold">
                    Taux d&apos;effort au-delà du plafond de{" "}
                    {formatPourcentage(plan.hcsf.maxDebtRatioPct)}.
                  </strong>{" "}
                  Ce plafond s&apos;impose aux banques, pas à vous. Elles disposent d&apos;une marge
                  de dérogation portant sur {formatPourcentage(plan.hcsf.flexibilityMarginPct)} de
                  leur production trimestrielle, prioritairement réservée à la résidence principale
                  et aux primo-accédants.
                </p>
              )}
              {!plan.usury.compliant && (
                <p className="text-[13px] leading-[1.55]">
                  <strong className="font-semibold">
                    TAEG au-delà du plafond d&apos;usure de{" "}
                    {formatPourcentage(plan.usury.threshold)}.
                  </strong>{" "}
                  Ce n&apos;est pas une négociation : aucune banque n&apos;a le droit de prêter
                  au-delà. Regardez d&apos;abord l&apos;assurance, qui pèse souvent plus que le taux
                  nominal dans ce dépassement.
                </p>
              )}
            </div>
          )}
        </div>

        <div className="lg:col-start-1 lg:row-span-2 lg:row-start-1">
          <PanneauParametres
            scenario={scenario}
            definir={definir}
            seuilUsure={plan.usury.threshold}
            params={params}
          />
        </div>

        <div className="flex min-w-0 flex-col gap-5 lg:col-start-2 lg:row-start-2">
          <section className="border border-filet bg-panneau px-3.5 py-3">
            <p className="mb-2 text-[12px] text-encre-secondaire">
              Répartition de ce que vous verserez
            </p>
            <Repartition plan={plan} />
          </section>

          <RubanAmortissement plan={plan} annee={annee} onAnnee={setAnneeChoisie} />

          <TableauAmortissement plan={plan} annee={annee} onAnnee={setAnneeChoisie} />

          <section className="border-t border-filet pt-3">
            <p className="mb-1.5 text-[12px] text-encre-secondaire">
              Ce que ce calcul ne dit pas
            </p>
            <p className="max-w-[88ch] text-[12px] leading-[1.6]">
              Il ignore les frais d&apos;acquisition, la taxe foncière, les charges de copropriété et
              l&apos;entretien. Il suppose votre taux figé sur toute la durée, ce qu&apos;il est, et
              vos revenus stables, ce qu&apos;ils ne sont pas. Il ne dit pas si acheter vaut mieux
              que louer : c&apos;est un autre module, et sa réponse dépend d&apos;hypothèses que vous
              poserez vous-même.
            </p>
            {/*
              Le chemin vers la comparaison — `VIZ-003`. Il est posé exactement
              sous la phrase qui dit que ce module ne compare pas : c'est là que
              la question se pose au lecteur, pas dans une barre de navigation.
            */}
            <p className="mt-2.5 text-[12px] leading-[1.6]">
              <Link
                href="/comparaison"
                data-vers-comparaison
                className="text-accent underline underline-offset-2 hover:text-accent-survol
                           focus-visible:outline focus-visible:outline-2
                           focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                Acheter ou louer
              </Link>{" "}
              — la même échéance confrontée à un loyer, année par année, avec les deux façons de
              compter et les deux années de croisement qu&apos;elles donnent.
            </p>
            {/*
              Le chemin vers la fiche longue — `CNT-002`. La bulle « i » donne la
              définition, la fiche donne le raisonnement : voir docs/06-design-system.md §8.
            */}
            <p className="mt-2.5 text-[12px] leading-[1.6]">
              <Link
                href="/credit/comprendre"
                data-vers-fiche
                className="text-accent underline underline-offset-2 hover:text-accent-survol
                           focus-visible:outline focus-visible:outline-2
                           focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                Comprendre un crédit immobilier
              </Link>{" "}
              — la fiche qui explique la mensualité, le TAEG, l&apos;assurance, les garanties et les
              deux plafonds.
            </p>
          </section>
        </div>
      </div>
      </div>
    </div>
  );
}

/**
 * Pastille d'état d'un plafond, lue d'un coup d'œil dans le héros. Jamais la
 * couleur seule : l'état est écrit (« conforme » / « dépassé »), le brique ne
 * fait que le souligner — même convention que l'alerte détaillée plus bas.
 */
function StatutPlafond({ nom, conforme }: { nom: string; conforme: boolean }) {
  return (
    <span
      data-statut={nom.toLowerCase()}
      className={`inline-flex items-baseline gap-1.5 border px-2 py-1 text-[11px] ${
        conforme ? "border-filet text-encre-secondaire" : "border-interets text-interets-texte"
      }`}
    >
      <span className="text-encre-secondaire">{nom}</span>
      <span className={conforme ? "text-encre" : "text-interets-texte"}>
        {conforme ? "conforme" : "dépassé"}
      </span>
    </span>
  );
}

/** Barre empilée : capital, intérêts, assurance et frais, à l'échelle. */
function Repartition({ plan }: { plan: ReturnType<typeof useScenario>["plan"] }) {
  const frais = plan.upfrontFees + plan.guarantee.cost;
  const total = plan.totalPrincipal + plan.totalInterest + plan.totalInsurance + frais;
  const part = (v: number) => (total > 0 ? (v / total) * 100 : 0);

  const postes = [
    { cle: "capital", libelle: "Capital", valeur: plan.totalPrincipal, fond: "bg-capital", texte: "text-capital-texte" },
    { cle: "interets", libelle: "Intérêts", valeur: plan.totalInterest, fond: "bg-interets", texte: "text-interets-texte" },
    { cle: "assurance", libelle: "Assurance", valeur: plan.totalInsurance, fond: "bg-assurance", texte: "text-assurance-texte" },
    { cle: "frais", libelle: "Frais et garantie", valeur: frais, fond: "bg-encre-secondaire", texte: "text-encre-secondaire" },
  ] as const;

  return (
    <>
      <div className="flex h-8 gap-0.5">
        {postes.map((p) => (
          <div
            key={p.cle}
            data-poste={p.cle}
            style={{ width: `${part(p.valeur)}%` }}
            className={p.fond}
            title={`${p.libelle} — ${formatEuros(p.valeur)}`}
          />
        ))}
      </div>
      <dl className="mt-2.5 flex flex-wrap gap-x-6 gap-y-1.5">
        {postes.map((p) => (
          <div key={p.cle} className="flex items-baseline gap-2">
            <span className={`inline-block h-2.5 w-2.5 shrink-0 ${p.fond}`} aria-hidden="true" />
            <dt className="text-[11px] text-encre-secondaire">{p.libelle}</dt>
            <dd className={`font-mono text-[12px] tabular-nums ${p.texte}`}>{formatEuros(p.valeur)}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}
