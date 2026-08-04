import type { ReactNode } from 'react';

export interface Column<T> {
  header: string;
  accessor: (row: T) => ReactNode;
  className?: string;
}

export function DataTable<T extends { id: string }>({ columns, rows }: { columns: Column<T>[]; rows: T[] }) {
  return (
    <div className="overflow-x-auto rounded-card bg-cream shadow-soft dark:bg-espresso-soft">
      <table className="w-full min-w-[640px] text-left text-sm">
        <thead>
          <tr className="border-b border-ink/8 dark:border-cream/10">
            {columns.map((col) => (
              <th key={col.header} className="whitespace-nowrap px-5 py-3.5 font-mono text-xs font-medium uppercase tracking-wider text-ink-soft/60 dark:text-cream/40">
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id} className="border-b border-ink/6 last:border-0 hover:bg-ink/[0.02] dark:border-cream/8 dark:hover:bg-cream/[0.03]">
              {columns.map((col) => (
                <td key={col.header} className={`px-5 py-4 text-ink dark:text-cream ${col.className ?? ''}`}>
                  {col.accessor(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {rows.length === 0 && (
        <p className="px-5 py-10 text-center text-sm text-ink-soft dark:text-cream/50">Nothing here yet.</p>
      )}
    </div>
  );
}
