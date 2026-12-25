// The build, local production server and artifact audit share these paths.
export const routes = [
  { path: "/", file: "index.html", indexable: true, catalog: true },
  { path: "/home", file: "home.html", indexable: true, catalog: true },
  { path: "/merk-toevoegen", file: "merk-toevoegen.html", indexable: true },
  {
    path: "/kortingscode-gebruiken",
    file: "kortingscode-gebruiken.html",
    indexable: true,
  },
  { path: "/over-kortio", file: "over-kortio.html", indexable: true },
  {
    path: "/onderzoek/werken-kortingscodes",
    file: "onderzoek/werken-kortingscodes.html",
    indexable: true,
  },
  { path: "/privacy", file: "privacy.html", indexable: false },
  { path: "/voorwaarden", file: "voorwaarden.html", indexable: false },
  { path: "/login", file: "login.html", indexable: false },
  { path: "/admin", file: "admin.html", indexable: false },
  { path: "/404-not-found", file: "404.html", indexable: false },
];
