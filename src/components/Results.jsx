import React from 'react';

export default function Results({ result }) {
  const severityClass = `severity-${result.severity}`;

  return (
    <>
      <h2>🎯 Investigation Results</h2>

      <div className="result-grid">
        <div className="result-item full-width">
          <label>Root Cause</label>
          <div className="value">{result.rootCause}</div>
        </div>

        <div className="result-item">
          <label>Affected Services</label>
          <div className="value">
            {Array.isArray(result.affectedServices)
              ? result.affectedServices.join(', ')
              : result.affectedServices}
          </div>
        </div>

        <div className="result-item">
          <label>Severity</label>
          <div className={`value ${severityClass}`}>
            ● {result.severity?.toUpperCase()}
          </div>
        </div>

        <div className="result-item full-width">
          <label>Suggested Action</label>
          <div className="value">{result.suggestedAction}</div>
        </div>
      </div>
    </>
  );
}
