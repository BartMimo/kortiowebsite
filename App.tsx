import { lazy, Suspense } from "react";
import type { ReactNode } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import MerkenPage from "./pages/merken";
import { ScrollManager } from "./components/ScrollManager";
import { RequireAuth } from "./components/RequireAuth";
import { LocaleContext } from "./components/LocaleContext";
import { chrome } from "./lib/intl/chrome";
import { intlLocales, locales, paths } from "./lib/intl/locales";
import type { IntlLocale } from "./lib/intl/locales";

const NotFound = lazy(() => import("./pages/NotFound"));
const Login = lazy(() =>
  import("./components/Login").then((m) => ({ default: m.Login })),
);
const Privacy = lazy(() => import("./pages/Privacy"));
const Voorwaarden = lazy(() => import("./pages/Voorwaarden"));
const MerkToevoegen = lazy(() => import("./pages/merk-toevoegen"));
const LandingPage = lazy(() =>
  import("./components/LandingPage").then((m) => ({ default: m.LandingPage })),
);
const CodeGuide = lazy(() => import("./pages/CodeGuide"));
const MerkLink = lazy(() => import("./pages/MerkLink"));
const CategoryPage = lazy(() => import("./pages/CategoryPage"));
const OverKortio = lazy(() => import("./pages/OverKortio"));
const IntlHome = lazy(() => import("./pages/intl/IntlHome"));
const IntlBrand = lazy(() => import("./pages/intl/IntlBrand"));
const IntlCategory = lazy(() => import("./pages/intl/IntlCategory"));
const IntlArticle = lazy(() => import("./pages/intl/IntlArticle"));
const AdminDashboard = lazy(() => import("./admin/AdminDashboard"));

// Alle pagina's in één andere taal, met de vaste adressen uit lib/intl/locales.ts.
const intlRoutes = (locale: IntlLocale) => {
  const p = paths[locale];
  const page = (path: string, element: ReactNode) => (
    <Route
      key={path}
      path={path}
      element={<LocaleContext.Provider value={locale}>{element}</LocaleContext.Provider>}
    />
  );
  return [
    page(p.home, <IntlHome locale={locale} />),
    page(`${p.brand}/:slug`, <IntlBrand locale={locale} />),
    page(`${p.category}/:slug`, <IntlCategory locale={locale} />),
    page(p.guide, <IntlArticle locale={locale} page="guide" key="guide" />),
    page(p.about, <IntlArticle locale={locale} page="about" key="about" />),
    page(p.privacy, <IntlArticle locale={locale} page="privacy" key="privacy" />),
  ];
};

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
          <Route path="/" element={<MerkenPage />} />
          <Route path="/home" element={<LandingPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/voorwaarden" element={<Voorwaarden />} />
          <Route path="/merk-toevoegen" element={<MerkToevoegen />} />
          <Route path="/merken" element={<Navigate to="/" replace />} />
          <Route path="/kortingscode-gebruiken" element={<CodeGuide />} />
          <Route path="/m/:slug" element={<MerkLink />} />
          <Route path="/kortingscodes/:slug" element={<CategoryPage />} />
          <Route path="/over-kortio" element={<OverKortio />} />
          {intlLocales.flatMap(intlRoutes)}
          <Route
            path="/admin"
            element={
              <RequireAuth>
                <AdminDashboard />
              </RequireAuth>
            }
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </>
  );
}

export default App;
