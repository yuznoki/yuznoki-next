import type { ReactNode } from "react";

type ContentTableProps = {
  headers: ReactNode[];
  rows: ReactNode[][];
  caption?: string;
};

export default function ContentTable({
  headers,
  rows,
  caption,
}: ContentTableProps) {
  return (
    <div className="content-table-wrap">
      <table className="content-table">
        {caption && <caption>{caption}</caption>}

        <thead>
          <tr>
            {headers.map((header, index) => (
              <th key={index} scope="col">
                {header}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {row.map((cell, cellIndex) => (
                <td key={cellIndex}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}