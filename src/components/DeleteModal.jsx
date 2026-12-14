export default function DeleteModal({ name, onConfirm, onCancel }) {
  return (
    <div className="form-overlay" onClick={(e) => { if (e.target === e.currentTarget) onCancel() }}>
      <div className="form-modal" style={{ maxWidth: 420 }}>
        <div className="delete-icon-wrap">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
        </div>
        <div className="form-header" style={{ justifyContent: 'center' }}>
          <h2>Remove Student</h2>
        </div>
        <p className="delete-message">
          Are you sure you want to remove <strong>{name}</strong>?<br />
          This action cannot be undone.
        </p>
        <div className="delete-actions">
          <button className="btn btn-secondary" onClick={onCancel}>Cancel</button>
          <button className="btn btn-danger" onClick={onConfirm}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><polyline points="3 6 5 6 21 6" /><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /></svg>
            Remove
          </button>
        </div>
      </div>
    </div>
  )
}
