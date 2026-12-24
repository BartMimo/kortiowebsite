import { createContext, useContext } from "react";
import { chrome } from "../lib/intl/chrome";
import type { Locale } from "../lib/intl/locales";
// Taal van de huidige pagina. Wordt per route gezet in App.tsx; zonder route-instelling Nederlands.
export const LocaleContext = createContext<Locale>("nl");
export const useLocale = () => useContext(LocaleContext);
export const useChrome = () => chrome[useLocale()];
