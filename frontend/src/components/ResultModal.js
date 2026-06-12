export const ResultModal = ({ result, error, onClose }) => {
  if (!result && !error) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2 className="modal-title">Pipeline Analysis</h2>

        {error ? (
          <p className="modal-error">{error}</p>
        ) : (
          <div className="modal-stats">
            <div className="modal-stat">
              <span className="modal-stat-label">Number of Nodes</span>
              <span className="modal-stat-value">{result.num_nodes}</span>
            </div>
            <div className="modal-stat">
              <span className="modal-stat-label">Number of Edges</span>
              <span className="modal-stat-value">{result.num_edges}</span>
            </div>
            <div className="modal-stat">
              <span className="modal-stat-label">Is DAG</span>
              <span
                className={`modal-stat-value ${
                  result.is_dag ? 'modal-stat-value--yes' : 'modal-stat-value--no'
                }`}
              >
                {result.is_dag ? 'Yes' : 'No'}
              </span>
            </div>
          </div>
        )}

        <div className="modal-actions">
          <button type="button" className="btn-secondary" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
