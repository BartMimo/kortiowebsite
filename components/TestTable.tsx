import { Link } from "react-router-dom";

export type TestRow = { to: string; name: string; offer: string; result: string };

// Overzicht per categorie: merk, korting en wat onze test liet zien. De teksten komen van de pagina,
// zodat dezelfde tabel in elke taal werkt.
export function TestTable({ head, rows }: { head: [string, string, string]; rows: TestRow[] }) {
  if (!rows.length) return null;
  return (
    <table className="test-table">
      <thead>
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
          <tr key={r.to}>
            <th scope="row">
              <Link to={r.to}>{r.name}</Link>
            </th>
            <td>{r.offer}</td>
            <td>{r.result}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
