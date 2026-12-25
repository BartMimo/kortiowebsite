import { appAvailable } from "../lib/intl/locales";
import { useChrome, useLocale } from "./LocaleContext";
import { AppStoreButton, PlayStoreButton } from "./ui/AppStoreButton";
export function CTA() {
  const t = useChrome().app;
  const { ios, android } = appAvailable[useLocale()];
  if (!ios && !android) return null;
  return (
    <section className="download-section" id="download">
      <div className="site-container">
        <div className="download-panel">
          <div>
            <h2>
              {t.title1}
              <br />
              {t.title2}
            </h2>
            <p>{t.copy}</p>
          </div>
          <div>
            <div className="download-buttons">
              <AppStoreButton theme="light" />
              <PlayStoreButton />
            </div>
            <p className="download-caption">
              {ios ? t.captionBoth : t.captionAndroid}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
