import { lazy, Suspense } from "react";
import type { ComponentType, ReactNode } from "react";
import { matchPath, Routes, Route, Navigate, useLocation } from "react-router-dom";
import MerkenPage from "./pages/merken";
import { ScrollManager } from "./components/ScrollManager";
import { RequireAuth } from "./components/RequireAuth";
import { LocaleContext } from "./components/LocaleContext";
import { chrome } from "./lib/intl/chrome";
import { intlLocales, locales, paths } from "./lib/intl/locales";
import type { IntlLocale } from "./lib/intl/locales";
import { reloadOnce } from "./lib/reload-once";

type Loader = () => Promise<{ default: ComponentType<any> }>;
type LazyPage = ComponentType<any> & { preload: Loader };

// Elke pagina zit in een eigen scriptdeel. index.tsx laadt het deel van de eerste pagina vóór React start
// (preloadPage), zodat de gebouwde HTML blijft staan als dat mislukt. Bij doorklikken na een nieuwe versie
// van de site bestaat het oude scriptdeel niet meer: de pagina verversen haalt dan de nieuwe versie op.
// Helpt dat niet, dan staat er een melding met een knop.
function LoadError() {
  const { pathname } = useLocation();
  const t = chrome[locales.find((l) => pathname.split("/")[1] === l) ?? "nl"].loadError;
  return (
    <div className="route-loading" role="alert">
      <p>{t.text}</p>
      <button type="button" className="button button-primary" onClick={() => location.reload()}>
        {t.retry}
      </button>
    </div>
  );
}
function page(load: Loader): LazyPage {
  let Ready: ComponentType<any> | null = null;
  const preload: Loader = () =>
    load().then((module) => {
      Ready = module.default;
      return module;
    });
  const Lazy = lazy(() =>
    preload().catch((error) => {
      if (typeof location === "undefined") throw error;
      return reloadOnce() ? new Promise<never>(() => undefined) : { default: LoadError };
    }),
  );
  const Page = (props: object) => (Ready ? <Ready {...props} /> : <Lazy {...props} />);
  return Object.assign(Page, { preload });
}

const NotFound = page(() => import("./pages/NotFound"));
const Login = page(() => import("./components/Login").then((m) => ({ default: m.Login })));
const Privacy = page(() => import("./pages/Privacy"));
const Voorwaarden = page(() => import("./pages/Voorwaarden"));
const MerkToevoegen = page(() => import("./pages/merk-toevoegen"));
const LandingPage = page(() =>
  import("./components/LandingPage").then((m) => ({ default: m.LandingPage })),
);
const CodeGuide = page(() => import("./pages/CodeGuide"));
const MerkLink = page(() => import("./pages/MerkLink"));
const CategoryPage = page(() => import("./pages/CategoryPage"));
const OverKortio = page(() => import("./pages/OverKortio"));
const Onderzoek = page(() => import("./pages/Onderzoek"));
const IntlHome = page(() => import("./pages/intl/IntlHome"));
const IntlBrand = page(() => import("./pages/intl/IntlBrand"));
const IntlCategory = page(() => import("./pages/intl/IntlCategory"));
const IntlArticle = page(() => import("./pages/intl/IntlArticle"));
const AdminDashboard = page(() => import("./admin/AdminDashboard"));

type PageRoute = { path: string; element: ReactNode; page?: LazyPage };

// Alle pagina's in één andere taal, met de vaste adressen uit lib/intl/locales.ts.
const intlRoutes = (locale: IntlLocale): PageRoute[] => {
  const p = paths[locale];
  const route = (path: string, component: LazyPage, element: ReactNode): PageRoute => ({
    path,
    page: component,
    element: <LocaleContext.Provider value={locale}>{element}</LocaleContext.Provider>,
  });
  return [
    route(p.home, IntlHome, <IntlHome locale={locale} />),
    route(`${p.brand}/:slug`, IntlBrand, <IntlBrand locale={locale} />),
    route(`${p.category}/:slug`, IntlCategory, <IntlCategory locale={locale} />),
    route(p.guide, IntlArticle, <IntlArticle locale={locale} page="guide" key="guide" />),
    route(p.about, IntlArticle, <IntlArticle locale={locale} page="about" key="about" />),
    route(p.privacy, IntlArticle, <IntlArticle locale={locale} page="privacy" key="privacy" />),
  ];
};

const routes: PageRoute[] = [
  { path: "/", element: <MerkenPage /> },
  { path: "/home", page: LandingPage, element: <LandingPage /> },
  { path: "/login", page: Login, element: <Login /> },
  { path: "/privacy", page: Privacy, element: <Privacy /> },
  { path: "/voorwaarden", page: Voorwaarden, element: <Voorwaarden /> },
  { path: "/merk-toevoegen", page: MerkToevoegen, element: <MerkToevoegen /> },
  { path: "/merken", element: <Navigate to="/" replace /> },
  { path: "/kortingscode-gebruiken", page: CodeGuide, element: <CodeGuide /> },
  { path: "/m/:slug", page: MerkLink, element: <MerkLink /> },
  { path: "/kortingscodes/:slug", page: CategoryPage, element: <CategoryPage /> },
  { path: "/over-kortio", page: OverKortio, element: <OverKortio /> },
  { path: "/onderzoek/werken-kortingscodes", page: Onderzoek, element: <Onderzoek /> },
  ...intlLocales.flatMap(intlRoutes),
  {
    path: "/admin",
    page: AdminDashboard,
    element: (
      <RequireAuth>
        <AdminDashboard />
      </RequireAuth>
    ),
  },
  { path: "*", page: NotFound, element: <NotFound /> },
];

// Laadt het scriptdeel van de pagina op dit adres (de homepage zit al in het hoofdscript).
export async function preloadPage(pathname: string): Promise<void> {
  await routes.find((r) => matchPath(r.path, pathname))?.page?.preload();
}

function App() {
  const { pathname } = useLocation();
  const language = locales.find((l) => pathname.split("/")[1] === l) ?? "nl";
  return (
    <>
      <ScrollManager />
      <Suspense
        fallback={
          <div className="route-loading" role="status">
            {chrome[language].loading}
          </div>
        }
      >
        <Routes>
          {routes.map((r) => (
            <Route key={r.path} path={r.path} element={r.element} />
          ))}
        </Routes>
      </Suspense>
    </>
  );
}

export default App;
