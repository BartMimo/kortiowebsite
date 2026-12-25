import type { Condition } from "../lib/evidence";

// Uitslag van een winkeltest, als kassabon: bedragen, voorwaarden en codes die niet werkten.
// De teksten komen van de pagina, zodat dit blok in elke taal werkt.
export function TestReceipt({
  amounts = [],
  terms = [],
  refused = null,
}: {
  amounts?: [label: string, amount: string][];
  terms?: Condition[];
  refused?: { intro: string; codes: string[] } | null;
}) {
  if (!amounts.length && !terms.length && !refused) return null;
  return (
    <div className="merk-panel merk-test">
      {amounts.length > 0 && (
        <dl className="test-result">
          {amounts.map(([label, amount]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{amount}</dd>
            </div>
          ))}
        </dl>
      )}
      {terms.length > 0 && (
        <dl className="merk-terms">
          {terms.map((t) => (
            <div key={t.label}>
              <dt>{t.label}</dt>
              <dd>{t.text}</dd>
            </div>
          ))}
        </dl>
      )}
      {refused && (
        <div className="merk-refused">
          <p>{refused.intro}</p>
          <ul>
            {refused.codes.map((code) => (
              <li key={code}>
                <code>{code}</code>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
