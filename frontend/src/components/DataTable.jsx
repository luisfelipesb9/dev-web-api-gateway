const SKELETON_ROWS = 5;

export default function DataTable({ columns, rows, onRowClick, loading, actions }) {
  const hasActions = !!actions;

  return (
    <div className="table-wrapper">
      <table className="data-table">
        <thead>
          <tr>
            {columns.map(col => (
              <th key={col.key}>{col.label}</th>
            ))}
            {hasActions && <th className="actions-th"></th>}
          </tr>
        </thead>
        <tbody>
          {loading ? (
            Array.from({ length: SKELETON_ROWS }).map((_, i) => (
              <tr key={i} className="skeleton-row">
                {columns.map(col => (
                  <td key={col.key}>
                    <div className="skeleton-cell" style={{ width: `${60 + Math.random() * 30}%` }} />
                  </td>
                ))}
                {hasActions && <td />}
              </tr>
            ))
          ) : rows.length === 0 ? (
            <tr>
              <td colSpan={columns.length + (hasActions ? 1 : 0)} className="table-empty">
                Nenhum registro encontrado.
              </td>
            </tr>
          ) : (
            rows.map((row, i) => (
              <tr
                key={row.id ?? i}
                className={onRowClick ? 'clickable' : ''}
                onClick={onRowClick ? () => onRowClick(row) : undefined}
              >
                {columns.map(col => (
                  <td key={col.key}>
                    {col.render ? col.render(row[col.key], row) : (row[col.key] ?? '—')}
                  </td>
                ))}
                {hasActions && (
                  <td onClick={e => e.stopPropagation()} className="actions-cell">
                    {actions(row)}
                  </td>
                )}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
