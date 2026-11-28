import type { Metadata } from "next";
import Link from "next/link";
import { formatEuros } from "@/lib/format";
import type { Cents } from "@/core/money";
import { FAMILLES, type Famille } from "@/components/ui/taxonomie";

export const metadata: Metadata = {
  title: "Simulateur d'acquisition immobilière — calculer et comprendre",
  description:
    "Calcule une acquisition immobilière et explique chaque paramètre : ce qui se négocie, " +
    "ce qui dépend de votre projet, ce que la réglementation impose. Les modules crédit et " +
    "« acheter ou louer » sont en ligne. Gratuit, sans compte, sans collecte de données.",
};

/**
 * PAGE D'ACCUEIL — `/`
 *
 * Elle a un seul travail : qu'un inconnu comprenne en trois phrases ce que fait
 * le site, voie la taxonomie des paramètres — l'apport pédagogique central,
 * docs/CONTEXT.md §3 — et arrive sur `/credit`. Critère de sortie de la v0.1,
 * voir docs/RELEASES.md §1.
 *
 * REFONTE — l'accueil est un « moment de bascule » (brief §10.1) : c'est là que
 * le geste graphique est attendu, parce que c'est là que le produit dit quelque
 * chose. La thèse — « un simulateur qui explique d'où viennent ses chiffres » —
 * est montrée, pas seulement écrite : la figure signature décompose un vrai
 * total de versements en ses postes, avec les mêmes couleurs sémantiques que le
 * module crédit. Une figure, pas une illustration (brief §3). L'écran arrêté se
 * tient tout seul (brief §10.6.5).
 *
 * Composant serveur, prérendu statique : elle ne lit ni l'URL ni le navigateur,
 * et n'a donc aucune raison de retomber en rendu dynamique.
 *
 * Elle dit aussi ce qui n'existe pas. La plupart des modules sont annoncés et
 * non livrés ; les présenter comme cliquables serait la première promesse tenue
 * de travers d'un produit dont l'argument est l'honnêteté du calcul. Le compte
 * exact ne s'écrit nulle part en prose — il se déduit de `MODULES`, voir
 * `UI-014` et la garde « le décompte annoncé est celui des cartes affichées ».
 */
export default function PageAccueil() {
  return (
    <main className="min-h-full bg-papier text-encre">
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
 * L'ANNONCE — le cartouche de bascule.
 *
 * Trois phrases, pas quatre, un lien qui mène au calcul, et à droite la figure
 * qui prouve la phrase. Le fond porte la trame de graduations de l'instrument ;
 * personne n'y lit un montant qui l'engage, c'est donc l'un des rares endroits
 * où la marge graphique est la plus large (brief §10.1).
 */
function These() {
  return (
    <header className="cartouche border-b border-filet">
      <div className="mx-auto grid max-w-[1240px] grid-cols-1 gap-x-12 gap-y-10 px-6 py-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,480px)] lg:items-center lg:px-10 lg:py-20">
        <div>
          <p className="mb-5 flex items-center gap-3 text-[11px] uppercase tracking-[0.12em] text-encre-secondaire">
            Instrument de mesure
            <span className="filet-section inline-block h-px w-16" aria-hidden="true" />
          </p>
          <h1 className="max-w-[20ch] font-titre text-[36px] font-bold leading-[1.08] tracking-[-0.03em] lg:text-[52px]">
            Un simulateur qui explique d&apos;où viennent ses chiffres.
          </h1>

          <p className="mt-6 max-w-[58ch] text-[16px] leading-[1.6] lg:text-[17px]">
            Ce site calcule une acquisition immobilière — crédit, frais, aides, comparaison avec la
            location, remboursements anticipés — et explique chaque paramètre à l&apos;endroit où il
            apparaît.
          </p>
          <p className="mt-3 max-w-[58ch] text-[16px] leading-[1.6] lg:text-[17px]">
            Il distingue partout ce qui se négocie, ce qui dépend de votre projet, et ce que la
            réglementation impose.
          </p>
          <p className="mt-3 max-w-[58ch] text-[15px] leading-[1.6] text-encre-secondaire">
            Il ne recommande rien : il calcule des scénarios à partir des hypothèses que vous posez, et
            vous décidez.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-3">
            <Link
              href="/credit"
              data-vers-credit
              className="group inline-flex items-center gap-2.5 border border-accent bg-panneau px-6 py-3
                         text-[15px] text-accent transition-colors hover:bg-survol-fond
                         hover:text-accent-survol focus-visible:outline focus-visible:outline-2
                         focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Calculer un crédit
              <span
                aria-hidden="true"
                className="transition-transform duration-150 group-hover:translate-x-0.5"
              >
                →
              </span>
            </Link>
            <p className="text-[13px] text-encre-secondaire">Deux minutes, six paramètres.</p>
          </div>
        </div>

        <FigureDecomposition />
      </div>
    </header>
  );
}

/* -------------------------------------------------------------------------- */

/**
 * FIGURE SIGNATURE — la thèse rendue en forme.
 *
 * Elle décompose un vrai total de versements en ses quatre postes. C'est une
 * REPRÉSENTATION DE DONNÉES — l'un des deux seuls emplois autorisés des couleurs
 * sémantiques hors de leur écran (brief §10.2) — et elle reprend exactement la
 * même grammaire que la répartition du module crédit, pour qu'on la reconnaisse
 * en y arrivant. Chaque poste est nommé en toutes lettres : jamais la couleur
 * seule (brief §4).
 *
 * Les montants sont les sorties réelles du moteur pour le scénario « achat
 * modeste » de `fixtures/PLANCHE-DESIGN.md` — un prêt de 180 000 € à 3,20 % sur
 * 20 ans. Aucune valeur réglementaire n'est écrite ici ; ce sont des résultats
 * de calcul, cités comme exemple et marqués comme tels.
 */
const POSTES_FIGURE = [
  { cle: "capital", libelle: "Capital", cents: 18_000_000 as Cents, fond: "bg-capital", texte: "text-capital-texte", sens: "ce que vous gardez" },
  { cle: "interets", libelle: "Intérêts", cents: 6_393_462 as Cents, fond: "bg-interets", texte: "text-interets-texte", sens: "le prix du temps" },
  { cle: "assurance", libelle: "Assurance", cents: 1_080_000 as Cents, fond: "bg-assurance", texte: "text-assurance-texte", sens: "le prix du risque" },
  { cle: "frais", libelle: "Frais et garantie", cents: 315_000 as Cents, fond: "bg-encre-secondaire", texte: "text-encre-secondaire", sens: "le prix de l'acte" },
] as const;

function FigureDecomposition() {
  const total = POSTES_FIGURE.reduce((s, p) => s + p.cents, 0);
  const part = (c: number) => (c / total) * 100;
  const partCapital = part(POSTES_FIGURE[0]?.cents ?? 0);

  return (
    <figure className="repere-coins halo-bascule relative border border-filet bg-panneau">
      <div className="instrument px-5 pb-5 pt-5">
        <figcaption className="flex items-baseline justify-between gap-3 border-b border-filet pb-3">
          <span className="text-[11px] uppercase tracking-[0.09em] text-encre-secondaire">
            Ce qu&apos;un crédit vous coûte vraiment
          </span>
          <span className="font-mono text-[10px] tabular-nums text-encre-secondaire">exemple réel</span>
        </figcaption>

        <p className="mt-4 font-titre text-[34px] font-semibold leading-none tabular-nums tracking-[-0.02em]">
          {formatEuros(total)}
        </p>
        <p className="mt-1.5 text-[12px] leading-[1.5] text-encre-secondaire">
          versés en tout sur un prêt de 180 000 € à 3,20 % sur 20 ans
        </p>

        {/* Le ruban de décomposition. Échelle stricte, aucune part grossie : une
            assurance qui pèse peu occupe peu — c'est une information. */}
        <div className="mt-5 flex h-11 gap-px overflow-hidden" aria-hidden="true">
          {POSTES_FIGURE.map((p) => (
            <div key={p.cle} data-poste={p.cle} className={p.fond} style={{ width: `${part(p.cents)}%` }} />
          ))}
        </div>
        {/* Réglette : le cran laiton marque le passage du capital au coût. */}
        <div className="mt-1 flex gap-px" aria-hidden="true">
          <span className="h-1.5 border-l border-accent" style={{ width: `${partCapital}%` }} />
          <span className="font-mono text-[9px] leading-[1.3] text-accent">↑ fin du capital</span>
        </div>

        <dl className="mt-4 grid grid-cols-2 gap-x-5 gap-y-2.5">
          {POSTES_FIGURE.map((p) => (
            <div key={p.cle} className="flex items-baseline gap-2">
              <span className={`mt-1 inline-block h-2.5 w-2.5 shrink-0 ${p.fond}`} aria-hidden="true" />
              <div className="min-w-0">
                <dt className="flex items-baseline justify-between gap-2">
                  <span className="text-[12px] text-encre">{p.libelle}</span>
                  <span className="font-mono text-[11px] tabular-nums text-encre-secondaire">
                    {Math.round(part(p.cents))}&nbsp;%
                  </span>
                </dt>
                <dd className={`font-mono text-[13px] tabular-nums ${p.texte}`}>{formatEuros(p.cents)}</dd>
                <dd className="text-[10px] leading-[1.4] text-encre-secondaire">{p.sens}</dd>
              </div>
            </div>
          ))}
        </dl>

        <p className="mt-4 border-t border-filet pt-3 text-[11px] leading-[1.5] text-encre-secondaire">
          Chiffres réels du moteur, pas une illustration. C&apos;est cette décomposition, poste par
          poste, que chaque module rend lisible.
        </p>
      </div>
    </figure>
  );
}

/* -------------------------------------------------------------------------- */

/**
 * LA TAXONOMIE
 *
 * Les libellés, les messages et les traits de bordure viennent de
 * `src/components/ui/taxonomie.ts` — la même source que les champs de saisie.
 * Une famille renommée ici et là-bas ne peut pas diverger.
 *
 * Le trait de bordure ne suffit pas et n'est pas censé suffire : chaque carte
 * nomme sa famille en toutes lettres. Voir docs/06-design-system.md §6.
 */
const EXEMPLES: Readonly<Record<Famille, string>> = {
  negociable: "Taux nominal, assurance emprunteur, frais de dossier, choix de la garantie, indemnités de remboursement anticipé.",
  contraint: "Apport, durée, revenus, prix du bien, composition du foyer, zone géographique, ancien ou neuf.",
  reglementaire: "Taux d'usure, plafond d'endettement, droits de mutation, quotités du prêt à taux zéro, abattements de plus-value.",
};

const ORDRE: readonly Famille[] = ["negociable", "contraint", "reglementaire"];

function Taxonomie() {
  return (
    <section className="border-b border-filet py-11 lg:py-14">
      <h2 className="flex items-center gap-3 text-[11px] uppercase tracking-[0.09em] text-encre-secondaire">
        Les trois familles de paramètres
        <span className="filet-section inline-block h-px grow" aria-hidden="true" />
      </h2>
      <p className="mt-4 max-w-[80ch] text-[14px] leading-[1.6]">
        Tout paramètre d&apos;une opération immobilière appartient à l&apos;une de ces trois
        familles. Dans chaque module, un champ porte la sienne en toutes lettres. Savoir laquelle
        est la différence entre subir un chiffre et pouvoir en discuter.
      </p>

      <ul className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {ORDRE.map((famille, i) => {
          const style = FAMILLES[famille];
          return (
            <li
              key={famille}
              data-famille={famille}
              className={`sheen ${style.bordure} bg-panneau px-5 py-5`}
            >
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-titre text-[18px] font-semibold capitalize">{style.libelle}</h3>
                <span className="font-mono text-[10px] tabular-nums text-encre-secondaire">
                  {`0${i + 1}`}
                </span>
              </div>
              <p className="mt-2.5 text-[13px] leading-[1.6]">{style.message}</p>
              <p className="mt-3.5 border-t border-filet pt-3 text-[12px] leading-[1.55] text-encre-secondaire">
                {EXEMPLES[famille]}
              </p>
            </li>
          );
        })}
      </ul>

      <p className="mt-5 max-w-[80ch] text-[12px] leading-[1.55] text-encre-secondaire">
        L&apos;appartenance se lit au trait de la bordure — plein laiton, plein gris, tireté — et à
        l&apos;étiquette en toutes lettres. Jamais à la couleur seule.
      </p>
    </section>
  );
}

/* -------------------------------------------------------------------------- */

/**
 * CE QUI EXISTE, ET CE QUI N'EXISTE PAS ENCORE
 *
 * Un module à venir n'est ni un lien, ni un bouton, ni quoi que ce soit qui
 * réponde au clic ou au clavier : c'est une ligne de liste qui porte la mention
 * « à venir » en toutes lettres. Le test `tests/e2e/accueil.spec.ts` échoue si
 * l'un d'eux redevient cliquable.
 */
interface Module {
  readonly cle: string;
  readonly nom: string;
  readonly resume: string;
  readonly lien: string | null;
  /**
   * Second niveau du même module, quand il en a un — `UI-007`.
   *
   * « Acheter ou louer » est le premier module à en porter deux : la
   * spécification le décrit ainsi, un niveau simple et un niveau approfondi.
   * Une seconde carte les aurait présentés comme deux modules et aurait faussé
   * le décompte annoncé juste au-dessus ; un lien de plus sur la même carte dit
   * ce qui est : un module, deux écrans.
   *
   * Il est **hors** du lien qui enveloppe la carte, et il doit le rester : un
   * `<a>` dans un `<a>` est du HTML invalide, que les navigateurs réparent
   * chacun à leur façon.
   */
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
      libelle: "Niveau approfondi : les deux patrimoines à l'horizon →",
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

/**
 * Majuscule initiale d'une phrase composée.
 *
 * Le décompte ouvre une phrase, et « deux modules sont en ligne » y est arrivé
 * en minuscule le jour où le texte a cessé d'être écrit à la main : la variante
 * à un module commençait par « Un », la variante générale par le mot du nombre.
 * La garde du décompte ne l'a pas vu — elle comparait sans tenir compte de la
 * casse, ce qui était le bon choix pour les noms de modules et le mauvais pour
 * le premier caractère.
 */
function capitale(phrase: string): string {
  return phrase.charAt(0).toUpperCase() + phrase.slice(1);
}

function Modules() {
  /*
    Le décompte et les noms se DÉDUISENT de la liste — `UI-014`.

    Ils étaient écrits à la main : « Un seul module est en ligne : le crédit. Les
    quatre autres… ». Ouvrir la comparaison rendait donc la phrase fausse sans
    qu'aucun test ne la voie, parce qu'aucun test ne relit une phrase. Le seul
    endroit où l'état d'un module s'écrit est désormais son champ `lien`.
  */
  const ouverts = MODULES.filter((m) => m.lien !== null);
  const aVenir = MODULES.filter((m) => m.lien === null);
  const noms = ouverts.map((m) => m.nom.toLowerCase());

  return (
    <section className="border-b border-filet py-11 lg:py-14">
      <h2 className="flex items-center gap-3 text-[11px] uppercase tracking-[0.09em] text-encre-secondaire">
        Ce qui est en ligne, et ce qui ne l&apos;est pas
        <span className="filet-section inline-block h-px grow" aria-hidden="true" />
      </h2>
      <p className="mt-4 max-w-[80ch] text-[14px] leading-[1.6]">
        {ouverts.length === 1
          ? `Un seul module est en ligne : ${noms[0]}.`
          : capitale(
              `${nombreEcrit(ouverts.length)} modules sont en ligne : ${noms.slice(0, -1).join(", ")} et ${noms.at(-1)}.`,
            )}{" "}
        Les {nombreEcrit(aVenir.length)} autres sont écrits dans le plan et n&apos;existent pas
        encore. Ils sont listés ici pour dire où va le produit, pas pour laisser croire
        qu&apos;ils répondraient.
      </p>

      <ul className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {MODULES.map((module) =>
          module.lien !== null ? (
            <li
              key={module.cle}
              data-module={module.cle}
              data-etat="en-ligne"
              className="sheen flex h-full flex-col border border-filet bg-panneau"
            >
              <Link
                href={module.lien}
                className="group block grow px-5 py-4 transition-colors
                           hover:bg-survol-fond focus-visible:outline focus-visible:outline-2
                           focus-visible:-outline-offset-2 focus-visible:outline-accent"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-titre text-[17px] font-semibold">{module.nom}</h3>
                  <span className="shrink-0 border border-accent px-1.5 py-px text-[9px] uppercase tracking-[0.05em] text-accent">
                    en ligne
                  </span>
                </div>
                <p className="mt-2 text-[13px] leading-[1.55] text-encre-secondaire">
                  {module.resume}
                </p>
                {/*
                  Le libellé ne nomme plus le crédit. Toute la carte est le lien, et
                  son nom accessible commence par le titre du module : « Crédit …
                  Ouvrir le module → » se lit entier au lecteur d'écran. Nommer un
                  module ici obligeait à le renommer à chaque ouverture, et c'est
                  exactement l'oubli que `UI-014` a eu à réparer.
                */}
                <span className="mt-3 inline-flex items-center gap-1.5 text-[13px] text-accent">
                  Ouvrir le module
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-150 group-hover:translate-x-0.5"
                  >
                    →
                  </span>
                </span>
              </Link>
              {/*
                Le second niveau, hors du lien de la carte — un `<a>` dans un
                `<a>` est invalide. Il est présenté comme ce qu'il est : un
                second écran du même module, et non un module de plus. La garde
                d'accueil compte les LIENS des cartes ouvertes, pas les cartes,
                et rougit donc si cette route n'est pas déclarée.
              */}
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
              className="border border-dashed border-desactive-filet px-5 py-4"
            >
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="font-titre text-[17px] font-semibold text-desactive-encre">
                  {module.nom}
                </h3>
                <span className="shrink-0 border border-desactive-filet px-1.5 py-px text-[9px] uppercase tracking-[0.05em] text-desactive-encre">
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
    <section className="border-b border-filet py-11 lg:py-14">
      <h2 className="flex items-center gap-3 text-[11px] uppercase tracking-[0.09em] text-encre-secondaire">
        Gratuit, sans compte, sans collecte de données
        <span className="filet-section inline-block h-px grow" aria-hidden="true" />
      </h2>
      <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2">
        <p className="max-w-[62ch] text-[14px] leading-[1.6]">
          Il n&apos;y a rien à créer et rien à accepter : ni compte, ni formulaire, ni bandeau de
          consentement. Les chiffres que vous saisissez ne partent nulle part — aucun serveur ne les
          reçoit, aucune régie ne les lit, et les polices de caractères elles-mêmes sont servies
          depuis ce site pour qu&apos;aucune adresse IP ne s&apos;échappe vers un tiers.
        </p>
        <p className="max-w-[62ch] text-[14px] leading-[1.6]">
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
    <footer data-avertissement-accueil className="py-9 lg:py-11">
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
