import type { Metadata } from "next";
import Link from "next/link";
import { FAMILLES, type Famille } from "@/components/ui/taxonomie";
import { MomentChiffres } from "@/components/accueil/MomentChiffres";

export const metadata: Metadata = {
  title: "Simulateur d'acquisition immobilière — calculer et comprendre",
  description:
    "Calcule une acquisition immobilière et explique chaque paramètre : ce qui se négocie, " +
    "ce qui dépend de votre projet, ce que la réglementation impose. Les modules crédit et " +
    "« acheter ou louer » sont en ligne. Gratuit, sans compte, sans collecte de données.",
};

/**
 * PAGE D'ACCUEIL — `/` — REFONTE TASTE (consultant, worktree isolé)
 *
 * Même travail qu'avant : qu'un inconnu comprenne en trois phrases ce que fait
 * le site, voie la taxonomie des paramètres (docs/CONTEXT.md §3) et arrive sur
 * `/credit`. La refonte ajoute la couche taste — hero photographique à entrée
 * au chargement, un moment animé, bandeau de clôture encré — sans toucher à la
 * logique honnête des modules (`UI-014`, déduction du décompte). Voir AUDIT.md.
 */
export default function PageAccueil() {
  return (
    <main className="bg-papier text-encre">
      <Hero />
      <div className="mx-auto max-w-[1240px] px-6 lg:px-10">
        <Taxonomie />
        <Moment />
        <Modules />
        <SansCompte />
      </div>
      <Cloture />
    </main>
  );
}

const WRAP = "mx-auto max-w-[1240px] px-6 lg:px-10";

/* -------------------------------------------------------------------------- */

/** Le hero : titre éditorial centré, deux actions, puis la photographie plein cadre. */
function Hero() {
  return (
    <header
      data-enter
      className="relative flex min-h-[calc(100svh-120px)] flex-col items-center overflow-hidden pt-16 lg:pt-20"
    >
      <div className={`${WRAP} flex flex-col items-center text-center`}>
        <p className="inline-flex items-center gap-2 border border-filet bg-panneau px-3 py-1 text-[12px] text-encre-secondaire">
          Gratuit, sans compte, sans backend — l&apos;état tient dans le lien
        </p>
        <h1 className="mt-6 max-w-[16ch] font-titre text-[42px] font-medium leading-[1.04] tracking-[-0.025em] text-encre lg:text-[68px]">
          Un simulateur qui montre d&apos;où viennent ses chiffres.
        </h1>
        <p className="mt-6 max-w-[54ch] text-[16px] leading-[1.6] text-encre-secondaire lg:text-[18px]">
          Crédit, frais, aides, comparaison avec la location, remboursements anticipés : chaque
          paramètre est calculé et expliqué à l&apos;endroit où il apparaît. Un instrument de mesure,
          pas une brochure.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/credit"
            data-vers-credit
            className="bouton-taste inline-flex items-center gap-2 bg-accent px-6 py-3 text-[15px] font-medium text-white
                       hover:bg-accent-survol focus-visible:outline focus-visible:outline-2
                       focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            Calculer un crédit
            <span aria-hidden="true">→</span>
          </Link>
          <Link
            href="/comparaison"
            className="bouton-taste inline-flex items-center gap-2 border border-filet bg-panneau px-6 py-3 text-[15px] text-encre
                       hover:border-encre-secondaire focus-visible:outline focus-visible:outline-2
                       focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            Acheter ou louer
          </Link>
        </div>
      </div>

      {/* La photographie monte et se fond dans le fond — recette hero-centred,
          un cadre photographique en place de la fenêtre produit. */}
      <div
        className="cadre-photo mt-12 w-full grow"
        style={{
          WebkitMaskImage: "linear-gradient(to bottom, #000 72%, transparent 100%)",
          maskImage: "linear-gradient(to bottom, #000 72%, transparent 100%)",
        }}
      >
        <img
          src="/photos/photo-f19087801-1280.jpg"
          srcSet="/photos/photo-f19087801-500.jpg 500w, /photos/photo-f19087801-960.jpg 960w, /photos/photo-f19087801-1280.jpg 1280w"
          sizes="100vw"
          width={1280}
          height={962}
          alt="Façade d'un immeuble haussmannien à Paris, pierre de taille et balcons filants"
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-cover"
          data-source="stand-in"
        />
      </div>
    </header>
  );
}

/* -------------------------------------------------------------------------- */

const EXEMPLES: Readonly<Record<Famille, string>> = {
  negociable: "Taux nominal, assurance emprunteur, frais de dossier, choix de la garantie, indemnités de remboursement anticipé.",
  contraint: "Apport, durée, revenus, prix du bien, composition du foyer, zone géographique, ancien ou neuf.",
  reglementaire: "Taux d'usure, plafond d'endettement, droits de mutation, quotités du prêt à taux zéro, abattements de plus-value.",
};

const ORDRE: readonly Famille[] = ["negociable", "contraint", "reglementaire"];

function Taxonomie() {
  return (
    <section className="border-t border-filet py-16 lg:py-24">
      <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-accent">La grille de lecture</p>
      <h2 className="mt-3 max-w-[18ch] font-titre text-[30px] font-medium leading-[1.1] tracking-[-0.02em] lg:text-[40px]">
        Trois familles de paramètres, partout les mêmes.
      </h2>
      <p className="mt-4 max-w-[62ch] text-[16px] leading-[1.6] text-encre-secondaire">
        Tout paramètre d&apos;une opération immobilière appartient à l&apos;une de ces trois familles.
        Dans chaque module, un champ porte la sienne en toutes lettres. Savoir laquelle est la
        différence entre subir un chiffre et pouvoir en discuter.
      </p>

      <ul className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-3">
        {ORDRE.map((famille) => {
          const style = FAMILLES[famille];
          return (
            <li
              key={famille}
              data-famille={famille}
              className={`lift ${style.bordure} bg-panneau p-6`}
            >
              <h3 className="font-titre text-[20px] font-medium capitalize">{style.libelle}</h3>
              <p className="mt-3 text-[14px] leading-[1.6]">{style.message}</p>
              <p className="mt-4 text-[13px] leading-[1.55] text-encre-secondaire">{EXEMPLES[famille]}</p>
            </li>
          );
        })}
      </ul>

      <p className="mt-6 max-w-[80ch] text-[13px] leading-[1.55] text-encre-secondaire">
        L&apos;appartenance se lit au trait de la bordure — plein cobalt, plein gris, tireté — et à
        l&apos;étiquette en toutes lettres. Jamais à la couleur seule.
      </p>
    </section>
  );
}

/* -------------------------------------------------------------------------- */

/** Le moment animé : quatre scénarios réels tournent, deux non conformes. */
function Moment() {
  return (
    <section className="border-t border-filet py-16 lg:py-24">
      <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-accent">Ce que ça donne</p>
      <h2 className="mt-3 max-w-[20ch] font-titre text-[30px] font-medium leading-[1.1] tracking-[-0.02em] lg:text-[40px]">
        Quatre scénarios réels, les mêmes règles.
      </h2>
      <p className="mt-4 max-w-[62ch] text-[16px] leading-[1.6] text-encre-secondaire">
        Ces chiffres sortent du moteur, pas d&apos;une maquette. Deux scénarios sur quatre sont non
        conformes à une règle — et ce n&apos;est pas un cas limite relégué à plus tard : c&apos;est un
        résultat de premier plan, affiché comme tel.
      </p>
      <div className="mt-10">
        <MomentChiffres />
      </div>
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
      libelle: "Niveau approfondi : les deux patrimoines à l'horizon →",
    },
  },
  {
    cle: "anticipes",
    nom: "Remboursements anticipés",
    resume: "La fenêtre pendant laquelle un versement rapporte encore, et ce que les indemnités lui reprennent.",
    lien: null,
  },
  {
    cle: "marches",
    nom: "Pierre ou marchés",
    resume: "Immobilier avec levier contre portefeuille financier, à effort d'épargne identique.",
    lien: null,
  },
  {
    cle: "aides",
    nom: "Les aides",
    resume: "Droits de mutation, prêt à taux zéro, prêt d'accession sociale, aides locales et leurs barèmes.",
    lien: null,
  },
];

const EN_LETTRES = ["aucun", "un", "deux", "trois", "quatre", "cinq"] as const;
const nombreEcrit = (n: number): string => EN_LETTRES[n] ?? String(n);
const capitale = (p: string): string => p.charAt(0).toUpperCase() + p.slice(1);

function Modules() {
  const ouverts = MODULES.filter((m) => m.lien !== null);
  const aVenir = MODULES.filter((m) => m.lien === null);
  const noms = ouverts.map((m) => m.nom.toLowerCase());

  return (
    <section className="border-t border-filet py-16 lg:py-24">
      <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-accent">La feuille de route</p>
      <h2 className="mt-3 max-w-[20ch] font-titre text-[30px] font-medium leading-[1.1] tracking-[-0.02em] lg:text-[40px]">
        Ce qui est en ligne, et ce qui ne l&apos;est pas.
      </h2>
      <p className="mt-4 max-w-[72ch] text-[16px] leading-[1.6] text-encre-secondaire">
        {ouverts.length === 1
          ? `Un seul module est en ligne : ${noms[0]}.`
          : capitale(
              `${nombreEcrit(ouverts.length)} modules sont en ligne : ${noms.slice(0, -1).join(", ")} et ${noms.at(-1)}.`,
            )}{" "}
        Les {nombreEcrit(aVenir.length)} autres sont écrits dans le plan et n&apos;existent pas encore.
        Ils sont listés pour dire où va le produit, pas pour laisser croire qu&apos;ils répondraient.
      </p>

      <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {MODULES.map((module) =>
          module.lien !== null ? (
            <li
              key={module.cle}
              data-module={module.cle}
              data-etat="en-ligne"
              className="lift flex h-full flex-col border border-filet bg-panneau"
            >
              <Link
                href={module.lien}
                className="block grow p-6 focus-visible:outline focus-visible:outline-2
                           focus-visible:-outline-offset-2 focus-visible:outline-accent"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-titre text-[20px] font-medium">{module.nom}</h3>
                  <span className="shrink-0 border border-accent px-1.5 py-px text-[10px] uppercase tracking-[0.05em] text-accent">
                    en ligne
                  </span>
                </div>
                <p className="mt-3 text-[14px] leading-[1.55] text-encre-secondaire">{module.resume}</p>
                <span className="mt-4 inline-block text-[14px] font-medium text-accent">Ouvrir le module →</span>
              </Link>
              {module.approfondi && (
                <Link
                  href={module.approfondi.lien}
                  className="block border-t border-filet px-6 py-3 text-[13px] text-accent
                             hover:bg-survol-fond focus-visible:outline focus-visible:outline-2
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
              className="border border-dashed border-desactive-filet p-6"
            >
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="font-titre text-[20px] font-medium text-desactive-encre">{module.nom}</h3>
                <span className="shrink-0 border border-desactive-filet px-1.5 py-px text-[10px] uppercase tracking-[0.05em] text-desactive-encre">
                  à venir
                </span>
              </div>
              <p className="mt-3 text-[14px] leading-[1.55] text-desactive-encre">{module.resume}</p>
            </li>
          ),
        )}
      </ul>
    </section>
  );
}

/* -------------------------------------------------------------------------- */

/** Sans compte, sans collecte — et sa conséquence, le lien partageable, illustré. */
function SansCompte() {
  return (
    <section className="grid grid-cols-1 items-center gap-10 border-t border-filet py-16 lg:grid-cols-2 lg:gap-16 lg:py-24">
      <div>
        <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-accent">Rien à créer, rien à accepter</p>
        <h2 className="mt-3 max-w-[18ch] font-titre text-[30px] font-medium leading-[1.1] tracking-[-0.02em] lg:text-[40px]">
          Chaque simulation est un lien.
        </h2>
        <p className="mt-4 max-w-[58ch] text-[16px] leading-[1.6] text-encre-secondaire">
          Ni compte, ni formulaire, ni bandeau de consentement. Les chiffres que vous saisissez ne
          partent nulle part : aucun serveur ne les reçoit, aucune régie ne les lit, et les polices
          elles-mêmes sont servies depuis ce site.
        </p>
        <p className="mt-4 max-w-[58ch] text-[16px] leading-[1.6] text-encre-secondaire">
          C&apos;est possible parce que l&apos;état d&apos;un scénario tient entièrement dans
          l&apos;adresse de la page. Copiez-la pour la retrouver demain, envoyez-la à votre banquier :
          elle rouvrira exactement les mêmes chiffres.
        </p>
      </div>
      <div className="cadre-photo border border-filet">
        <img
          src="/photos/photo-f133209007.jpg"
          srcSet="/photos/photo-f133209007-500.jpg 500w, /photos/photo-f133209007-960.jpg 960w, /photos/photo-f133209007.jpg 1280w"
          sizes="(max-width: 1023px) 100vw, 50vw"
          width={1280}
          height={1707}
          alt="Intérieur d'un appartement parisien, parquet et fenêtres hautes"
          loading="lazy"
          decoding="async"
          className="h-full max-h-[520px] w-full object-cover"
          data-source="stand-in"
        />
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */

/** Clôture encrée : la thèse, le dernier appel, le crédit photo et l'avertissement. */
function Cloture() {
  return (
    <section className="mt-16 bg-encre-panneau text-encre-panneau-encre lg:mt-24">
      <div className={`${WRAP} py-16 lg:py-24`}>
        <h2 className="max-w-[20ch] font-titre text-[32px] font-medium leading-[1.08] tracking-[-0.02em] lg:text-[46px]">
          L&apos;immobilier n&apos;est pas mécaniquement supérieur aux autres placements.
        </h2>
        <p className="mt-5 max-w-[66ch] text-[16px] leading-[1.6] text-encre-panneau-secondaire">
          Ce site ne recommande rien. Il calcule des scénarios à partir des hypothèses que vous posez,
          dit ce qu&apos;il ne sait pas, et vous laisse décider. En cas d&apos;écart avec le calcul de
          votre banque, c&apos;est l&apos;offre de prêt qui fait foi.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            href="/credit"
            className="bouton-taste inline-flex items-center gap-2 bg-white px-6 py-3 text-[15px] font-medium text-encre-panneau
                       focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Ouvrir le module crédit
            <span aria-hidden="true">→</span>
          </Link>
          <Link
            href="/credit/comprendre"
            className="souligne-trace text-[15px] text-encre-panneau-encre focus-visible:outline focus-visible:outline-2
                       focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Comprendre un crédit immobilier
          </Link>
        </div>

        <p
          data-avertissement-accueil
          className="mt-14 max-w-[100ch] border-t border-encre-panneau-surface pt-6 text-[12px] leading-[1.6] text-encre-panneau-secondaire"
        >
          Cet outil ne constitue ni un conseil en investissement, ni un conseil fiscal, ni une offre
          de crédit. Simulateur en cours de construction ; les valeurs réglementaires portent la date
          et la source dont elles sont tirées.
        </p>
        <p className="mt-3 text-[11px] leading-[1.6] text-encre-panneau-secondaire">
          Photographies (illustrations, à remplacer par les visuels définitifs) : immeuble
          haussmannien © Vania Teofilo, CC BY-SA 3.0 ; intérieur parisien © ZermeenEllen, CC BY-SA 4.0
          — Wikimedia Commons.
        </p>
      </div>
    </section>
  );
}
