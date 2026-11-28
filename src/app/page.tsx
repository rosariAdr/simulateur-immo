import type { Metadata } from "next";
import Link from "next/link";
import { FAMILLES, type Famille } from "@/components/ui/taxonomie";

export const metadata: Metadata = {
  title: "Simulateur d'acquisition immobilière — calculer et comprendre",
  description:
    "Calcule une acquisition immobilière et explique chaque paramètre : ce qui se négocie, " +
    "ce qui dépend de votre projet, ce que la réglementation impose. Les modules crédit et " +
    "« acheter ou louer » sont en ligne. Gratuit, sans compte, sans collecte de données.",
};

/**
 * PAGE D'ACCUEIL — `/` · REFONTE HALLMARK/RIM
 *
 * Elle a un seul travail : qu'un inconnu comprenne en trois phrases ce que fait
 * le site, voie la taxonomie des paramètres — l'apport pédagogique central,
 * docs/CONTEXT.md §3 — et arrive sur `/credit`.
 *
 * La refonte Rim traite le produit pour ce qu'il est — un instrument de mesure.
 * Le héros s'ouvre sur un ruban de chiffres RÉELS (fixture `01-achat-modeste`,
 * voir fixtures/PLANCHE-DESIGN.md), montés en Geist Mono à taille d'affichage,
 * séparés de filets : la thèse « chiffres alignés » se voit avant de se lire.
 *
 * Contraintes vérifiées (tests/e2e/accueil.spec.ts) tenues telles quelles :
 * un seul `h1` contenant « explique » ; aucun lien du `main` hors des trois
 * routes ouvertes ; les cartes `data-famille` / `data-module` inchangées.
 */
export default function PageAccueil() {
  return (
    <main className="bg-papier text-encre">
      <These />
      <div className="mx-auto max-w-[1240px] px-6 lg:px-10">
        <Taxonomie />
        <Modules />
        <SansCompte />
        <Avertissement />
      </div>
    </main>
  );
}

/* -------------------------------------------------------------------------- */

/**
 * CHIFFRES DE RÉFÉRENCE — la signature du héros.
 *
 * Sorties réelles du moteur pour la fixture `01-achat-modeste` (180 000 € à
 * 3,20 % sur 240 mois), reproduites depuis fixtures/PLANCHE-DESIGN.md. Ce ne
 * sont pas des valeurs réglementaires ni des chiffres inventés : c'est un
 * exemple, nommé comme tel, qui montre la grille d'alignement du produit.
 */
const REFERENCE = [
  { valeur: "1 061,39", unite: "€", legende: "première mensualité" },
  { valeur: "77 884,62", unite: "€", legende: "coût du crédit" },
  { valeur: "3,96", unite: "%", legende: "TAEG" },
  { valeur: "240", unite: "", legende: "échéances" },
] as const;

/** L'annonce. Un héros Rim « ledge » : titre, une phrase, l'action, la preuve. */
function These() {
  return (
    <header className="hm-band">
      <div className="mx-auto max-w-[1240px] px-6 pb-11 pt-12 lg:px-10 lg:pb-14 lg:pt-16">
        <div className="grid grid-cols-1 gap-x-12 gap-y-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
          <div>
            <h1 className="font-titre max-w-[16ch] text-[40px] font-medium leading-[1.02] tracking-[-0.04em] text-encre lg:text-[58px]">
              Un simulateur qui explique ses chiffres.
            </h1>
            <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-3">
              <Link
                href="/credit"
                data-vers-credit
                className="inline-flex items-center bg-accent px-5 py-2.5 text-[14px]
                           font-medium text-accent-encre transition-colors hover:bg-accent-survol
                           focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2
                           focus-visible:outline-accent"
              >
                Calculer un crédit
              </Link>
              <Link
                href="/comparaison"
                className="inline-flex items-center gap-2 border border-filet px-5 py-2.5 text-[14px]
                           text-encre transition-colors hover:bg-survol-fond
                           focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2
                           focus-visible:outline-accent"
              >
                Acheter ou louer
              </Link>
              <p className="text-[13px] text-encre-secondaire">Deux minutes, six paramètres.</p>
            </div>
          </div>

          <div className="max-w-[46ch] self-end">
            <p className="text-[16px] leading-[1.55] text-encre-secondaire lg:text-[17px]">
              Ce site réunit tous les calculs d&apos;une acquisition —{" "}
              <span className="text-encre">crédit, frais, aides, comparaison avec la location</span>{" "}
              — et explique chaque paramètre à l&apos;endroit où il apparaît.
            </p>
            <p className="mt-3 text-[14px] leading-[1.55] text-encre-secondaire">
              Il distingue partout ce qui se négocie, ce qui dépend de votre projet et ce que la
              réglementation impose. Il ne recommande rien : vous posez les hypothèses, vous décidez.
            </p>
          </div>
        </div>
      </div>

      {/* Le ruban de chiffres réels : la signature. Filets verticaux, mono à
          taille d'affichage, l'unité à moitié de taille en encre atténuée. */}
      <div className="border-t border-filet bg-papier">
        <div className="mx-auto max-w-[1240px] px-6 lg:px-10">
          <p className="pt-4 text-[12px] text-encre-secondaire">
            Exemple de référence — un achat modeste, 180&nbsp;000&nbsp;€ empruntés sur 20&nbsp;ans,
            tel que le moteur le calcule.
          </p>
          <dl className="grid grid-cols-2 pb-7 pt-4 lg:grid-cols-4">
            {REFERENCE.map((r, i) => (
              <div
                key={r.legende}
                className={`py-3 lg:py-1 ${
                  i > 0 ? "lg:border-l lg:border-filet lg:pl-7" : "lg:pr-7"
                }`}
              >
                <dd className="font-mono text-[32px] font-medium leading-none tracking-[-0.03em] text-encre tabular-nums lg:text-[38px]">
                  {r.valeur}
                  {r.unite && (
                    <span className="ml-1 text-[0.5em] text-encre-secondaire">{r.unite}</span>
                  )}
                </dd>
                <dt className="mt-2.5 text-[12px] text-encre-secondaire">{r.legende}</dt>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </header>
  );
}

/* -------------------------------------------------------------------------- */

/**
 * LA TAXONOMIE
 *
 * Les libellés, les messages et les traits de bordure viennent de
 * `src/components/ui/taxonomie.ts` — la même source que les champs de saisie.
 * Le trait de bordure ne suffit pas : chaque carte nomme sa famille en toutes
 * lettres. Voir docs/06-design-system.md §6.
 */
const EXEMPLES: Readonly<Record<Famille, string>> = {
  negociable: "Taux nominal, assurance emprunteur, frais de dossier, choix de la garantie, indemnités de remboursement anticipé.",
  contraint: "Apport, durée, revenus, prix du bien, composition du foyer, zone géographique, ancien ou neuf.",
  reglementaire: "Taux d'usure, plafond d'endettement, droits de mutation, quotités du prêt à taux zéro, abattements de plus-value.",
};

const ORDRE: readonly Famille[] = ["negociable", "contraint", "reglementaire"];

function Taxonomie() {
  return (
    <section className="border-t border-filet py-11 lg:py-14">
      <SectionTete
        titre="Les trois familles de paramètres"
        chapo="Tout paramètre d'une opération immobilière appartient à l'une de ces trois familles. Dans chaque module, un champ porte la sienne en toutes lettres. Savoir laquelle est la différence entre subir un chiffre et pouvoir en discuter."
      />

      <ul className="mt-8 grid grid-cols-1 gap-px overflow-hidden border border-filet bg-filet sm:grid-cols-3">
        {ORDRE.map((famille) => {
          const style = FAMILLES[famille];
          return (
            <li
              key={famille}
              data-famille={famille}
              className={`${style.bordure} bg-panneau px-5 py-5`}
            >
              <h3 className="font-titre text-[18px] font-medium capitalize text-encre">
                {style.libelle}
              </h3>
              <p className="mt-2 text-[13px] leading-[1.6] text-encre">{style.message}</p>
              <p className="mt-3 text-[12px] leading-[1.55] text-encre-secondaire">
                {EXEMPLES[famille]}
              </p>
            </li>
          );
        })}
      </ul>

      <p className="mt-4 max-w-[80ch] text-[12px] leading-[1.55] text-encre-secondaire">
        L&apos;appartenance se lit au trait de la bordure — plein laiton, plein gris, tireté — et à
        l&apos;étiquette en toutes lettres. Jamais à la couleur seule.
      </p>
    </section>
  );
}

/* -------------------------------------------------------------------------- */

interface Module {
  readonly cle: string;
  readonly nom: string;
  readonly resume: string;
  readonly lien: string | null;
  readonly approfondi?: { readonly lien: string; readonly libelle: string };
}

const MODULES: readonly Module[] = [
  {
    cle: "credit",
    nom: "Crédit",
    resume:
      "Mensualité, coût total, TAEG, tableau d'amortissement, et le contrôle des deux plafonds qu'une banque ne peut pas franchir.",
    lien: "/credit",
  },
  {
    cle: "comparaison",
    nom: "Acheter ou louer",
    resume:
      "Deux façons de compter le coût d'un achat face à un loyer, et les deux années de croisement qu'elles donnent.",
    lien: "/comparaison",
    approfondi: {
      lien: "/comparaison/patrimoine",
      libelle: "Niveau approfondi : les deux patrimoines à l'horizon",
    },
  },
  {
    cle: "anticipes",
    nom: "Remboursements anticipés",
    resume:
      "La fenêtre pendant laquelle un versement rapporte encore, et ce que les indemnités lui reprennent.",
    lien: null,
  },
  {
    cle: "marches",
    nom: "Pierre ou marchés",
    resume:
      "Immobilier avec levier contre portefeuille financier, à effort d'épargne identique.",
    lien: null,
  },
  {
    cle: "aides",
    nom: "Les aides",
    resume:
      "Droits de mutation, prêt à taux zéro, prêt d'accession sociale, aides locales et leurs barèmes.",
    lien: null,
  },
];

/** Deux, trois, quatre… écrits en toutes lettres tant que la liste tient en une main. */
const EN_LETTRES = ["aucun", "un", "deux", "trois", "quatre", "cinq"] as const;

function nombreEcrit(n: number): string {
  return EN_LETTRES[n] ?? String(n);
}

function capitale(phrase: string): string {
  return phrase.charAt(0).toUpperCase() + phrase.slice(1);
}

function Modules() {
  const ouverts = MODULES.filter((m) => m.lien !== null);
  const aVenir = MODULES.filter((m) => m.lien === null);
  const noms = ouverts.map((m) => m.nom.toLowerCase());

  return (
    <section className="border-t border-filet py-11 lg:py-14">
      <SectionTete
        titre="Ce qui est en ligne, et ce qui ne l'est pas"
        chapo={
          <>
            {ouverts.length === 1
              ? `Un seul module est en ligne : ${noms[0]}.`
              : capitale(
                  `${nombreEcrit(ouverts.length)} modules sont en ligne : ${noms.slice(0, -1).join(", ")} et ${noms.at(-1)}.`,
                )}{" "}
            Les {nombreEcrit(aVenir.length)} autres sont écrits dans le plan et n&apos;existent pas
            encore. Ils sont listés ici pour dire où va le produit, pas pour laisser croire
            qu&apos;ils répondraient.
          </>
        }
      />

      <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {MODULES.map((module) =>
          module.lien !== null ? (
            <li
              key={module.cle}
              data-module={module.cle}
              data-etat="en-ligne"
              className="flex h-full flex-col border border-filet bg-panneau"
            >
              <Link
                href={module.lien}
                className="block grow px-5 py-5 transition-colors
                           hover:bg-survol-fond focus-visible:outline focus-visible:outline-2
                           focus-visible:-outline-offset-2 focus-visible:outline-accent"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-titre text-[17px] font-medium text-encre">{module.nom}</h3>
                  <span className="shrink-0 border border-accent px-1.5 py-px text-[11px] text-accent">
                    en ligne
                  </span>
                </div>
                <p className="mt-2 text-[13px] leading-[1.55] text-encre-secondaire">
                  {module.resume}
                </p>
                <span className="mt-3 inline-block text-[13px] text-accent">
                  Ouvrir le module
                </span>
              </Link>
              {module.approfondi && (
                <Link
                  href={module.approfondi.lien}
                  className="block border-t border-filet px-5 py-2.5 text-[13px] text-accent
                             transition-colors hover:bg-survol-fond hover:text-accent-survol
                             focus-visible:outline focus-visible:outline-2
                             focus-visible:-outline-offset-2 focus-visible:outline-accent"
                >
                  {module.approfondi.libelle}
                </Link>
              )}
            </li>
          ) : (
            <li
              key={module.cle}
              data-module={module.cle}
              data-etat="a-venir"
              className="border border-dashed border-desactive-filet px-5 py-5"
            >
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="font-titre text-[17px] font-medium text-desactive-encre">
                  {module.nom}
                </h3>
                <span className="shrink-0 border border-desactive-filet px-1.5 py-px text-[11px] text-desactive-encre">
                  à venir
                </span>
              </div>
              <p className="mt-2 text-[13px] leading-[1.55] text-desactive-encre">{module.resume}</p>
            </li>
          ),
        )}
      </ul>
    </section>
  );
}

/* -------------------------------------------------------------------------- */

/** Gratuit, sans compte, sans collecte — et la conséquence : le lien partageable. */
function SansCompte() {
  return (
    <section className="border-t border-filet py-11 lg:py-14">
      <SectionTete titre="Gratuit, sans compte, sans collecte de données" />
      <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
        <p className="max-w-[62ch] text-[14px] leading-[1.6] text-encre">
          Il n&apos;y a rien à créer et rien à accepter : ni compte, ni formulaire, ni bandeau de
          consentement. Les chiffres que vous saisissez ne partent nulle part — aucun serveur ne les
          reçoit, aucune régie ne les lit, et les polices de caractères elles-mêmes sont servies
          depuis ce site pour qu&apos;aucune adresse IP ne s&apos;échappe vers un tiers.
        </p>
        <p className="max-w-[62ch] text-[14px] leading-[1.6] text-encre">
          C&apos;est possible parce que l&apos;état d&apos;un scénario tient entièrement dans
          l&apos;adresse de la page. Chaque simulation est donc un lien : copiez-le pour la
          retrouver demain, envoyez-le à votre banquier ou à qui vous voudrez, il rouvrira
          exactement les mêmes chiffres.
        </p>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */

/** Le produit calcule, l'utilisateur décide. Et il dit son état d'avancement. */
function Avertissement() {
  return (
    <footer data-avertissement-accueil className="border-t border-filet py-9 lg:py-11">
      <p className="max-w-[100ch] text-[12px] leading-[1.6] text-encre-secondaire">
        Cet outil ne constitue ni un conseil en investissement, ni un conseil fiscal, ni une offre de
        crédit. Il calcule des scénarios à partir des hypothèses que vous posez ; la décision reste
        la vôtre. En cas d&apos;écart avec le calcul de votre banque, c&apos;est l&apos;offre de prêt
        qui fait foi.
      </p>
      <p className="mt-2 max-w-[100ch] text-[12px] leading-[1.6] text-encre-secondaire">
        Simulateur en cours de construction. Son modèle de calcul est régulièrement affiné, et les
        valeurs réglementaires portent la date et la source dont elles sont tirées.
      </p>
    </footer>
  );
}

/* -------------------------------------------------------------------------- */

/**
 * Tête de section Rim : un intitulé en casse de phrase (jamais de capitales
 * espacées — Plancher Hallmark #9), posé sous un filet, avec un chapô optionnel.
 */
function SectionTete({ titre, chapo }: { titre: string; chapo?: React.ReactNode }) {
  return (
    <div className="grid grid-cols-1 gap-x-12 gap-y-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
      <h2 className="font-titre text-[22px] font-medium leading-[1.1] tracking-[-0.03em] text-encre lg:text-[26px]">
        {titre}
      </h2>
      {chapo && (
        <p className="max-w-[72ch] self-end text-[14px] leading-[1.6] text-encre-secondaire">
          {chapo}
        </p>
      )}
    </div>
  );
}
