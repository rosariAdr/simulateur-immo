import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Refonte taste : l'indicateur de dev est masqué pour des captures propres et
     pour que le checker navigateur ne le confonde pas avec un élément de page. */
  devIndicators: false,
};

export default nextConfig;
