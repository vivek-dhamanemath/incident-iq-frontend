import React from 'react';

const features = [
  {
    icon: '🤖',
    title: 'AI-Powered Diagnosis',
    description: 'Leverages LLMs to generate investigation plans and analyze logs automatically'
  },
  {
    icon: '📊',
    title: 'Real-Time Timeline',
    description: 'Watch each investigation step execute live with status updates'
  },
  {
    icon: '🔍',
    title: 'Root Cause Analysis',
    description: 'Identifies probable root cause, affected services, and severity'
  },
  {
    icon: '🛡️',
    title: 'Human-in-the-Loop',
    description: 'Approve or reject proposed actions before execution'
  },
  {
    icon: '🔔',
    title: 'Automated Alerts',
    description: 'Sends Slack notifications to your incident channel on approval'
  },
  {
    icon: '📋',
    title: 'Full Audit Trail',
    description: 'Complete investigation summary with timeline and actions taken'
  }
];

const stats = [
  { value: '10+', label: 'Services Monitored' },
  { value: '<30s', label: 'Avg Diagnosis Time' },
  { value: '99.9%', label: 'Accuracy Rate' },
  { value: '24/7', label: 'Always On' }
];

export default function LandingPage({ onNavigate }) {
  return (
    <div className="landing">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-badge">🚀 AI-Powered Incident Response</div>
        <h1 className="hero-title">
          Diagnose Incidents<br />
          <span className="gradient-text">In Seconds, Not Hours</span>
        </h1>
        <p className="hero-subtitle">
          An intelligent agent that automatically investigates production incidents,
          analyzes logs, identifies root causes, and proposes remediation — with human approval.
        </p>
        <div className="hero-actions">
          <button className="cta-primary" onClick={onNavigate}>
            🔍 Start Investigation
          </button>
          <a href="#features" className="cta-secondary">
            Learn More ↓
          </a>
        </div>

        {/* Animated orbs */}
        <div className="hero-orb orb-1"></div>
        <div className="hero-orb orb-2"></div>
        <div className="hero-orb orb-3"></div>
      </section>

      {/* Stats */}
      <section className="stats-section">
        {stats.map((stat, i) => (
          <div key={i} className="stat-card">
            <div className="stat-value">{stat.value}</div>
            <div className="stat-label">{stat.label}</div>
          </div>
        ))}
      </section>

      {/* Features */}
      <section id="features" className="features-section">
        <h2 className="section-title">How It Works</h2>
        <p className="section-subtitle">End-to-end automated incident investigation pipeline</p>
        <div className="features-grid">
          {features.map((feature, i) => (
            <div key={i} className="feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Flow Diagram */}
      <section className="flow-section">
        <h2 className="section-title">Investigation Flow</h2>
        <div className="flow-steps">
          <div className="flow-step">
            <div className="flow-number">1</div>
            <div className="flow-content">
              <h4>Select Service</h4>
              <p>Choose the affected service from the dashboard</p>
            </div>
          </div>
          <div className="flow-connector"></div>
          <div className="flow-step">
            <div className="flow-number">2</div>
            <div className="flow-content">
              <h4>AI Generates Plan</h4>
              <p>LLM creates a step-by-step investigation strategy</p>
            </div>
          </div>
          <div className="flow-connector"></div>
          <div className="flow-step">
            <div className="flow-number">3</div>
            <div className="flow-content">
              <h4>Fetch & Analyze Logs</h4>
              <p>Agent retrieves logs and identifies root cause</p>
            </div>
          </div>
          <div className="flow-connector"></div>
          <div className="flow-step">
            <div className="flow-number">4</div>
            <div className="flow-content">
              <h4>Human Approval</h4>
              <p>Review findings and approve remediation action</p>
            </div>
          </div>
          <div className="flow-connector"></div>
          <div className="flow-step">
            <div className="flow-number">5</div>
            <div className="flow-content">
              <h4>Execute & Report</h4>
              <p>Send alerts and generate investigation summary</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <h2>Ready to investigate?</h2>
        <p>Select a service and let the AI agent do the heavy lifting.</p>
        <button className="cta-primary" onClick={onNavigate}>
          🚀 Launch Investigator
        </button>
      </section>

      {/* Footer */}
      <footer className="landing-footer">
        <p>Built with ❤️ for GDG | IncidentIQ — AI-Powered Incident Investigation</p>
      </footer>
    </div>
  );
}
