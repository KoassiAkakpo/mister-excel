/* Chemins de l'application (Netlify renvoie toutes les URL vers index.html, cf. netlify.toml). */
export const paths = {
  library: "/",
  fn: (en: string) => `/fonctions/${encodeURIComponent(en)}`,
  favorites: "/favoris",
  learning: "/parcours",
  translator: "/traducteur",
  errors: (id?: string) => (id ? `/erreurs?e=${id}` : "/erreurs"),
};
