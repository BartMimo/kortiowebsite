import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowDownToLine, Menu, Search, X } from "lucide-react";
import { Logo } from "./ui/Logo";

// Bezoekers komen voor een merk of een categorie, niet voor de app: het menu wijst daarom naar
// de codes. De app houdt één link rechts en de links in de footer ("Hoe het werkt", "Bekijk de app").
const links = [
  { label: "Alle merken", to: "/" },
  { label: "Mode", to: "/kortingscodes/mode" },
  { label: "Sport", to: "/kortingscodes/sport" },
  { label: "Beauty", to: "/kortingscodes/beauty" },
  { label: "Wonen", to: "/kortingscodes/wonen" },
];
export function Navbar() {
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
    navigate(term ? `/?q=${encodeURIComponent(term)}` : "/");
    setQuery("");
  }
  // Het overzicht zelf heeft al een groot zoekveld; daar geen tweede in de balk.
  const showSearch = location.pathname !== "/";
  return (
    <>
      <a href="#main-content" className="skip-link">
        Ga naar de inhoud
      </a>
      <header className="site-header">
        <div className="site-container header-inner">
          <Link
            className="wordmark"
            to="/"
            aria-label="Kortio — naar de startpagina"
          >
            <Logo />
            kortio
          </Link>
          <nav className="desktop-nav" aria-label="Hoofdnavigatie">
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
                Zoek een merk
              </label>
              <input
                id="header-search-input"
                type="search"
                autoComplete="off"
                placeholder="Zoek een merk"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </form>
          )}
          <Link to="/home#download" className="nav-link header-app-link">
            De app
          </Link>
          <button
            ref={toggleRef}
            className="menu-toggle"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Menu sluiten" : "Menu openen"}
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
            <nav aria-label="Mobiele hoofdnavigatie" className="mobile-nav">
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
              <Link to="/merk-toevoegen" className="nav-link">
                Merk aanmelden
              </Link>
              <Link to="/home#download" className="button button-primary">
                Download de app
                <ArrowDownToLine size={16} aria-hidden="true" />
              </Link>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
