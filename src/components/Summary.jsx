import React from 'react';

export default function Summary({ summary, status }) {
  if (!summary) return null;

  return (
    <>
      <h2>
        📋 Investigation Complete
        <span className={`status-badge ${status}`}>
          {status?.replace(/_/g, ' ')}
        </span>
      </h2>

      <div className="summary-grid">
        <div className="result-item">
          <label>Incident Description</label>
          <div className="value">{summary.incidentDescription}</div>
        </div>

        <div className="result-item">
          <label>Logs Analyzed</label>
          <div className="value">{summary.logsAnalyzed || 'N/A'}</div>
        </div>

        <div className="result-item">
          <label>Root Cause</label>
          <div className="value">{summary.rootCause || 'Unable to determine'}</div>
        </div>

        <div className="result-item">
          <label>Affected Services</label>
          <div className="value">
            {Array.isArray(summary.affectedServices)
              ? summary.affectedServices.join(', ')
              : summary.affectedServices || 'N/A'}
          </div>
        </div>

        <div className="result-item">
          <label>Severity</label>
          <div className={`value severity-${summary.severity}`}>
            {summary.severity?.toUpperCase() || 'N/A'}
          </div>
        </div>

        <div className="result-item">
          <label>Actions Taken</label>
          <div className="value">
            {Array.isArray(summary.actionsTaken)
              ? summary.actionsTaken.map((a, i) => <div key={i}>• {a}</div>)
              : summary.actionsTaken || 'None'}
          </div>
        </div>

        <div className="result-item">
          <label>Completed At</label>
          <div className="value">
            {summary.completedAt
              ? new Date(summary.completedAt).toLocaleString()
              : 'N/A'}
          </div>
        </div>
      </div>
    </>
  );
}
