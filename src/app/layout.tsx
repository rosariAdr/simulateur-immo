import type { Metadata } from "next";
import { Hanken_Grotesk, Geist_Mono } from "next/font/google";
import { NuqsAdapter } from "nuqs/adapters/next/app";
import { Avertissement } from "@/components/Avertissement";
import { PiedDePage } from "@/components/PiedDePage";
import { INDEXABLE } from "@/lib/site";
import "./globals.css";

/**
 * Trois rôles, trois familles. Voir docs/06-design-system.md §6.
 *
 * `next/font` télécharge à la compilation et sert les fichiers depuis ce site.
 * Aucune requête n'est émise vers une fonderie distante à l'exécution : c'est
 * ce qui permet de tenir la promesse « aucune donnée personnelle traitée », un
 * appel distant transmettant l'adresse IP de chaque visiteur.
 */

/**
 * REFONTE HALLMARK/RIM — titres, texte ET mesures.
 *
 * Rim demande Switzer (grotesque chaud, graisse moyenne, casse de phrase) pour
 * tout le texte et Geist Mono pour toute mesure. Switzer n'existe pas dans
 * next/font/google ; Hanken Grotesk, grotesque humaniste proche, en tient lieu.
 * Le choix de `next/font` (et non d'un lien de fonderie distante) est délibéré :
 * il sert les fichiers depuis ce site et préserve la promesse « aucune donnée
 * personnelle traitée ». Divergence documentée dans AUDIT.md §d.
 */

/** Titres et texte courant — grotesque Rim (tient lieu de Switzer). */
const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
  display: "swap",
});

/** Toute mesure : montants, taux, échéances, tableaux. Chasse fixe, tabulaire. */
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Simulateur d'acquisition immobilière",
  description:
    "Calcule et explique une acquisition immobilière : crédit, aides, comparaison " +
    "avec la location, remboursements anticipés. Gratuit, sans compte, sans collecte de données.",
  // Hérité par toutes les routes qui ne définissent pas les leurs. Tant que les
  // textes légaux n'ont pas été relus, le site fonctionne et se partage par lien
  // mais n'entre pas dans les moteurs. Voir src/lib/site.ts.
  ...(INDEXABLE ? {} : { robots: { index: false, follow: false } }),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`${hanken.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {/*
          L’avertissement est en tête de document, avant le contenu, sur toutes
          les pages — y compris la galerie de composants. « Visible, pas relégué
          en pied de page », et il ne se ferme pas. Voir LEG-002.
        */}
        <Avertissement />
        {/* L’état des scénarios vit dans l’URL. Voir src/lib/scenario.ts. */}
        <NuqsAdapter>{children}</NuqsAdapter>
        {/* Les textes qu'on va chercher délibérément. Voir LEG-001. */}
        <PiedDePage />
      </body>
    </html>
  );
}
