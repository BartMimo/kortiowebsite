import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowDownToLine, Menu, Search, X } from "lucide-react";
import { Logo } from "./ui/Logo";
import { LanguageMenu, LanguageRow } from "./LanguageLinks";
import { useChrome, useLocale } from "./LocaleContext";
import { categoryPath, paths } from "../lib/intl/locales";
import type { Alternates, Locale } from "../lib/intl/locales";
import { categoryLabels } from "../lib/intl/category-labels";

// Bezoekers komen voor een merk of een categorie, niet voor de app: het menu wijst daarom naar
// de codes. De app houdt één link rechts en de links in de footer ("Hoe het werkt", "Bekijk de app").
const menuCategories = ["Mode", "Sport", "Beauty", "Wonen"];
const menuLinks = (locale: Locale, allBrands: string) => [
  { label: allBrands, to: paths[locale].home },
  ...menuCategories.flatMap((name) => {
    const to = categoryPath(name, locale);
    return to ? [{ label: categoryLabels[locale][name], to }] : [];
  }),
];
export function Navbar({ alternates }: { alternates?: Alternates }) {
  const locale = useLocale();
  const t = useChrome();
  const home = paths[locale].home;
  const links = menuLinks(locale, t.allBrands);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const location = useLocation();
  const navigate = useNavigate();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.hash]);
  useEffect(() => {
    if (!open) return;
    menuRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const media = window.matchMedia("(min-width: 801px)");
    const onResize = () => {
      if (media.matches) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    media.addEventListener("change", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      media.removeEventListener("change", onResize);
    };
  }, [open]);
  // Zoeken vanaf elke pagina: het merkenoverzicht op / leest de zoekterm uit ?q=.
  function onSearch(e: FormEvent) {
    e.preventDefault();
    const term = query.trim();
    navigate(term ? `${home}?q=${encodeURIComponent(term)}` : home);
    setQuery("");
  }
  // Het overzicht zelf heeft al een groot zoekveld; daar geen tweede in de balk.
  const showSearch = location.pathname !== home;
  return (
    <>
      <a href="#main-content" className="skip-link">
        {t.skip}
      </a>
      <header className="site-header">
        <div className="site-container header-inner">
          <Link
            className="wordmark"
            to={home}
            aria-label={t.homeAria}
          >
            <Logo />
            kortio
          </Link>
          <nav className="desktop-nav" aria-label={t.mainNav}>
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="nav-link"
                aria-current={
                  location.pathname === link.to ? "page" : undefined
                }
              >
                {link.label}
              </Link>
            ))}
          </nav>
          {showSearch && (
            <form className="header-search" role="search" onSubmit={onSearch}>
              <Search aria-hidden="true" />
              <label className="sr-only" htmlFor="header-search-input">
                {t.searchLabel}
              </label>
              <input
                id="header-search-input"
                type="search"
                autoComplete="off"
                placeholder={t.searchPlaceholder}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </form>
          )}
          {locale === "nl" && (
            <Link to="/home#download" className="nav-link header-app-link">
              De app
            </Link>
          )}
          <LanguageMenu alternates={alternates} />
          <button
            ref={toggleRef}
            className="menu-toggle"
            onClick={() => setOpen(!open)}
            aria-label={open ? t.closeMenu : t.openMenu}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
        {open && (
          <div
            ref={menuRef}
            className="site-container mobile-nav"
            id="mobile-menu"
          >
            <nav aria-label={t.mobileNav} className="mobile-nav">
              {links.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="nav-link"
                  aria-current={
                    location.pathname === link.to ? "page" : undefined
                  }
                >
                  {link.label}
                </Link>
              ))}
              {locale === "nl" && (
                <>
                  <Link to="/merk-toevoegen" className="nav-link">
                    Merk aanmelden
                  </Link>
                  <Link to="/home#download" className="button button-primary">
                    Download de app
                    <ArrowDownToLine size={16} aria-hidden="true" />
                  </Link>
                </>
              )}
            </nav>
            <LanguageRow alternates={alternates} />
          </div>
        )}
      </header>
    </>
  );
}
