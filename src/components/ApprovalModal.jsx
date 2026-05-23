import React, { useState } from 'react';

export default function ApprovalModal({ action, onApprove, onReject, onImprove }) {
  const [showImproveForm, setShowImproveForm] = useState(false);
  const [suggestion, setSuggestion] = useState('');

  const handleImprove = () => {
    onImprove(suggestion.trim() || null);
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        {!showImproveForm ? (
          <>
            <h3>⚡ Human Approval Required</h3>

            <div className="action-details">
              <p><strong>Action Type:</strong> {action.type?.replace(/_/g, ' ')}</p>
              <p><strong>Target:</strong> {action.target}</p>
              <p><strong>Description:</strong> {action.description}</p>
              {action.context && (
                <p><strong>Rationale:</strong> {action.context.suggestedAction}</p>
              )}
            </div>

            <p style={{ fontSize: '0.85rem', color: '#64748b', marginBottom: '1.25rem', lineHeight: 1.5 }}>
              Review the proposed action. You can approve, reject, or ask the AI to suggest a different solution.
            </p>

            <div className="modal-buttons-vertical">
              <button className="btn-approve" onClick={onApprove}>
                ✓ Approve & Execute
              </button>
              <button className="btn-improve" onClick={() => setShowImproveForm(true)}>
                🔄 Suggest Improvement
              </button>
              <button className="btn-reject" onClick={() => onReject()}>
                ✗ Reject & Close
              </button>
            </div>
          </>
        ) : (
          <>
            <h3>🔄 Request Better Solution</h3>
            <p style={{ fontSize: '0.85rem', color: '#64748b', marginBottom: '1.25rem' }}>
              Tell the AI what you'd prefer. It will re-analyze and propose a different action.
            </p>

            <div className="suggestion-input">
              <label>What would you like instead? (optional)</label>
              <textarea
                value={suggestion}
                onChange={(e) => setSuggestion(e.target.value)}
                placeholder="e.g., 'Restart the service instead of alerting' or 'Notify the platform team, not the incidents channel' or leave blank for a fresh suggestion"
                rows={3}
                autoFocus
              />
            </div>

            <div className="modal-buttons">
              <button className="btn-improve-confirm" onClick={handleImprove}>
                🔄 Re-diagnose
              </button>
              <button className="btn-back" onClick={() => setShowImproveForm(false)}>
                ← Back
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
