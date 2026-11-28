import type { Metadata } from "next";
import { Fraunces, Geist, Geist_Mono } from "next/font/google";
import { NuqsAdapter } from "nuqs/adapters/next/app";
import { Avertissement } from "@/components/Avertissement";
import { PiedDePage } from "@/components/PiedDePage";
import { INDEXABLE } from "@/lib/site";
import "./globals.css";

/**
 * REFONTE DESIGN (consultant taste, worktree isolé) — trois rôles, trois familles.
 *
 * Divergence assumée du dépôt : les familles Archivo / Public Sans / IBM Plex Mono
 * sont remplacées par Fraunces (titre éditorial à axe optique), Geist (texte et
 * interface) et Geist Mono (données, montants, tableaux). Geist sort du tirage
 * `start.mjs deal --axis` pour un produit software ; Fraunces est ajoutée à la
 * main pour la gravité « instrument de mesure, pas brochure ». Voir AUDIT.md §d.
 *
 * `next/font` télécharge à la compilation et sert les fichiers depuis ce site :
 * aucune requête vers une fonderie distante à l'exécution. La promesse « aucune
 * donnée personnelle traitée » est tenue, contrairement aux `<link>` Google Fonts
 * que le kit taste imprime par défaut. Voir AUDIT.md §d.
 */

/** Titres et chiffres marquants. Serif éditoriale à axe optique variable. */
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["opsz", "SOFT"],
  display: "swap",
});

/** Texte courant et interface. Neo-grotesque exacte, sobre, rapide. */
const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
});

/** Données, montants, tableaux. Chasse fixe, chiffres tabulaires. */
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
      className={`${fraunces.variable} ${geist.variable} ${geistMono.variable} h-full antialiased`}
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
