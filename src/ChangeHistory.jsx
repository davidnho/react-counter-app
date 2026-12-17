function formatDelta(change) {
  const delta = change.to - change.from;
  return delta > 0 ? `+${delta}` : `${delta}`;
}

export default function ChangeHistory({ changes, onUndo }) {
  const latest = changes[0];

  return (
    <section className="history" aria-labelledby="history-title">
      <div className="history-header">
        <h2 id="history-title">Recent changes</h2>
        <button
          className="button undo"
          onClick={onUndo}
          disabled={!latest}
          aria-label={latest ? `Undo ${latest.label.toLowerCase()}, back to ${latest.from}` : "Nothing to undo"}
        >
          Undo
        </button>
      </div>

      {changes.length === 0 ? (
        <p className="history-empty">No changes yet. Click a button to start.</p>
      ) : (
        <ol className="history-list">
          {changes.map((change) => (
            <li key={change.id} className="history-item">
              <span className="history-label">{change.label}</span>
              <span className="history-values">
                {change.from} → {change.to}
                <span className={`history-delta ${change.to > change.from ? "up" : "down"}`}>
                  {formatDelta(change)}
                </span>
              </span>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
