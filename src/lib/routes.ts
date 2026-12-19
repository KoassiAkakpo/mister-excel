/* Chemins de l'application (Netlify renvoie toutes les URL vers index.html, cf. netlify.toml). */
export const paths = {
  library: "/",
  fn: (en: string) => `/fonctions/${encodeURIComponent(en)}`,
  favorites: "/favoris",
  learning: "/parcours",
  track: (id: string) => `/parcours/${id}`,
  /** Fiche d'une fonction ouverte comme étape d'un parcours pratique. */
  trackStep: (en: string, track: string) => `/fonctions/${encodeURIComponent(en)}?parcours=${track}`,
  translator: "/traducteur",
  progress: "/progression",
  errors: (id?: string) => (id ? `/erreurs?e=${id}` : "/erreurs"),
};
