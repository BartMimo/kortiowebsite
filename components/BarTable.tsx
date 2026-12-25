import type { CSSProperties } from "react";

export type BarRow = { label: string; note?: string; share: number; figure: string };

// Tabel met een balk per rij. Alle getallen staan als tekst in de cellen; de balk is alleen een hulpje voor het oog.
// share: lengte van de balk, van 0 tot 1. track: de balk is een deel van een geheel, dus het hele spoor is zichtbaar.
export function BarTable({
  caption,
  head,
  rows,
  track = false,
}: {
  caption: string;
  head: [string, string];
  rows: BarRow[];
  track?: boolean;
}) {
  return (
    <table className={track ? "bar-table bar-table-track" : "bar-table"}>
      <caption>{caption}</caption>
      <thead className="sr-only">
        <tr>
          {head.map((h) => (
            <th key={h} scope="col">
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.label}>
            <th scope="row">
              {r.label}
              {r.note && <span className="bar-note"> {r.note}</span>}
            </th>
            <td>
              <div className="bar-cell">
                <span className="bar" aria-hidden="true" style={{ "--share": r.share } as CSSProperties} />
                <span>{r.figure}</span>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
