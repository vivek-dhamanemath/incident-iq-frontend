import React, { useState, useEffect, useRef, useCallback } from 'react';
import { submitIncident, getInvestigationStatus, approveAction, rejectAction } from '../api.js';
import Timeline from './Timeline.jsx';
import Results from './Results.jsx';
import ApprovalModal from './ApprovalModal.jsx';
import Summary from './Summary.jsx';

const TERMINAL_STATES = ['action_executed', 'action_rejected', 'timed_out', 'analysis_failed', 'execution_failed'];

const SERVICES = [
  { id: 'payment-service', name: 'Payment Service', icon: '💳', description: 'Handles transactions and billing' },
  { id: 'api-gateway', name: 'API Gateway', icon: '🌐', description: 'Routes and load balances requests' },
  { id: 'order-service', name: 'Order Service', icon: '📦', description: 'Manages order lifecycle' },
  { id: 'auth-service', name: 'Auth Service', icon: '🔐', description: 'Authentication & authorization' },
  { id: 'notification-service', name: 'Notification Service', icon: '🔔', description: 'Email, SMS, push notifications' },
  { id: 'database', name: 'Database (PostgreSQL)', icon: '🗄️', description: 'Primary data store' },
  { id: 'cache-service', name: 'Cache (Redis)', icon: '⚡', description: 'In-memory caching layer' },
  { id: 'search-service', name: 'Search Service', icon: '🔍', description: 'Elasticsearch indexing & queries' },
  { id: 'user-service', name: 'User Service', icon: '👤', description: 'User profiles and preferences' },
  { id: 'monitoring', name: 'Monitoring & Alerts', icon: '📊', description: 'Metrics, logs, and alerting' },
];

export default function InvestigationPage() {
  const [selectedService, setSelectedService] = useState(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [investigation, setInvestigation] = useState(null);
  const [investigationId, setInvestigationId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [connectivityWarning, setConnectivityWarning] = useState(false);
  const pollingRef = useRef(null);

  const stopPolling = useCallback(() => {
    if (pollingRef.current) {
      clearInterval(pollingRef.current);
      pollingRef.current = null;
    }
  }, []);

  const pollStatus = useCallback(async (id) => {
    try {
      const data = await getInvestigationStatus(id);
      setInvestigation(data);
      setConnectivityWarning(false);

      if (data.status === 'awaiting_approval') {
        setShowModal(true);
      }

      if (TERMINAL_STATES.includes(data.status)) {
        stopPolling();
      }
    } catch (err) {
      setConnectivityWarning(true);
    }
  }, [stopPolling]);

  const startPolling = useCallback((id) => {
    stopPolling();
    pollStatus(id);
    pollingRef.current = setInterval(() => pollStatus(id), 3000);
  }, [pollStatus, stopPolling]);

  useEffect(() => {
    return () => stopPolling();
  }, [stopPolling]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedService) return;

    const description = `${selectedService.name} is experiencing issues and needs diagnosis. Service: ${selectedService.id}`;

    setError(null);
    setLoading(true);
    setInvestigation(null);
    setShowModal(false);
    setDropdownOpen(false);

    try {
      const result = await submitIncident(description);
      setInvestigationId(result.investigationId);
      setInvestigation({ status: 'planning', id: result.investigationId });
      startPolling(result.investigationId);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async () => {
    try {
      setShowModal(false);
      await approveAction(investigationId);
      startPolling(investigationId);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleReject = async () => {
    try {
      setShowModal(false);
      await rejectAction(investigationId);
      startPolling(investigationId);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleImprove = async (suggestion) => {
    try {
      setShowModal(false);
      // Re-submit the investigation with the user's suggestion for a different approach
      const description = `${selectedService?.name || 'Service'} needs re-diagnosis. Previous suggestion was not satisfactory. ${suggestion ? `User feedback: ${suggestion}` : 'Please suggest a different remediation approach.'} Service: ${selectedService?.id || 'unknown'}`;

      setInvestigation({ ...investigation, status: 'in_progress' });

      const result = await submitIncident(description);
      setInvestigationId(result.investigationId);
      setInvestigation({ status: 'planning', id: result.investigationId });
      startPolling(result.investigationId);
    } catch (err) {
      setError(err.message);
    }
  };

  const isTerminal = investigation && TERMINAL_STATES.includes(investigation.status);

  return (
    <div className="app">
      <header className="header">
        <h1>🔍 AI Incident Investigator</h1>
        <p>Select a service to diagnose</p>
      </header>

      {/* Service Selector */}
      <section className="glass-card input-section">
        <form onSubmit={handleSubmit}>
          <label className="selector-label">Choose a service to investigate</label>

          <div className="service-dropdown" onClick={() => !loading && setDropdownOpen(!dropdownOpen)}>
            <div className={`dropdown-trigger ${selectedService ? 'has-value' : ''}`}>
              {selectedService ? (
                <div className="selected-service">
                  <span className="service-icon">{selectedService.icon}</span>
                  <div>
                    <div className="service-name">{selectedService.name}</div>
                    <div className="service-desc">{selectedService.description}</div>
                  </div>
                </div>
              ) : (
                <span className="placeholder">Choose a service...</span>
              )}
              <span className={`dropdown-arrow ${dropdownOpen ? 'open' : ''}`}>▾</span>
            </div>

            {dropdownOpen && (
              <div className="dropdown-menu">
                {SERVICES.map(service => (
                  <div
                    key={service.id}
                    className={`dropdown-item ${selectedService?.id === service.id ? 'active' : ''}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedService(service);
                      setDropdownOpen(false);
                    }}
                  >
                    <span className="service-icon">{service.icon}</span>
                    <div>
                      <div className="service-name">{service.name}</div>
                      <div className="service-desc">{service.description}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <button type="submit" className="submit-btn" disabled={loading || !selectedService}>
            {loading ? (
              <><span className="loading-spinner" /> Diagnosing {selectedService?.name}...</>
            ) : (
              <>🚀 Diagnose Service</>
            )}
          </button>
        </form>
      </section>

      {/* Error Display */}
      {error && (
        <div className="error-message">⚠️ {error}</div>
      )}

      {/* Connectivity Warning */}
      {connectivityWarning && (
        <div className="connectivity-warning">📡 Connection issue — retrying automatically...</div>
      )}

      {/* Investigation Panel */}
      {investigation && (
        <section className="glass-card investigation-panel">
          <h2>
            Investigation
            <span className={`status-badge ${investigation.status}`}>
              {investigation.status?.replace(/_/g, ' ')}
            </span>
          </h2>

          {investigationId && (
            <div className="investigation-id">ID: {investigationId}</div>
          )}

          {investigation.timeline && investigation.timeline.length > 0 && (
            <Timeline entries={investigation.timeline} />
          )}

          {investigation.plan && investigation.plan.length === 0 && (
            <p style={{ color: '#64748b', fontStyle: 'italic', textAlign: 'center', padding: '1rem' }}>
              No investigation steps were generated.
            </p>
          )}
        </section>
      )}

      {/* Results */}
      {investigation?.result && !investigation.result.rootCause?.startsWith('Investigation failed') && (
        <section className="glass-card results-section">
          <Results result={investigation.result} />
        </section>
      )}

      {/* Summary */}
      {isTerminal && investigation.summary && (
        <section className="glass-card summary-section">
          <Summary summary={investigation.summary} status={investigation.status} />
        </section>
      )}

      {/* Approval Modal */}
      {showModal && investigation?.proposedAction && (
        <ApprovalModal
          action={investigation.proposedAction}
          onApprove={handleApprove}
          onReject={handleReject}
          onImprove={handleImprove}
        />
      )}
    </div>
  );
}
