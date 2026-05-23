import React from 'react';

const statusIcons = {
  completed: '✓',
  failed: '✗',
  in_progress: '⟳',
};

export default function Timeline({ entries }) {
  return (
    <div className="timeline">
      {entries.map((entry, index) => (
        <div key={entry.id || index} className="timeline-entry">
          <div className={`step-indicator ${entry.status}`}>
            {statusIcons[entry.status] || entry.stepNumber || index + 1}
          </div>
          <div className="step-content">
            <div className="description">{entry.description}</div>
            {entry.result && (
              <div className="result">→ {entry.result}</div>
            )}
            {entry.failureReason && (
              <div className="result" style={{ color: '#f87171' }}>
                ✗ {entry.failureReason}
              </div>
            )}
            <div className="timestamp">
              {new Date(entry.timestamp).toLocaleTimeString()}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
