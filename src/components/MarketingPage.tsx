import React, { useState } from 'react';
import './MarketingPage.css';

const MOCK_CAMPAIGNS = [
  { id: 'M-01', name: 'Q4 Defense Contractor Outreach', type: 'Email Campaign', leads: 42, budget: '₹1,500', status: 'Active', conversion: '12%' },
  { id: 'M-02', name: 'Aerospace Expo Booth 2026', type: 'Tradeshow', leads: 310, budget: '₹14,000', status: 'Completed', conversion: '34%' },
  { id: 'M-03', name: 'Industrial IoT Whitepaper', type: 'Content Marketing', leads: 87, budget: '₹800', status: 'Active', conversion: '8%' },
  { id: 'M-04', name: 'LinkedIn B2B Targeted Ads', type: 'Social Media', leads: 14, budget: '₹3,200', status: 'Paused', conversion: '5%' },
];

const MarketingPage: React.FC = () => {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="marketing-page fade-enter">
      <div className="marketing-header">
        <div>
          <h2 className="marketing-page__title">Marketing & Client Relations</h2>
          <p className="marketing-page__subtitle">Track active campaigns, lead generation, and B2B conversion metrics.</p>
        </div>
        <button className="btn-primary-glow" onClick={() => setShowModal(true)}>
          <span className="btn-icon">📈</span> Launch New Campaign
        </button>
      </div>

      <div className="marketing-kpi-row">
        <div className="card m-kpi">
          <div className="m-kpi-icon" style={{ background: '#e0e7ff', color: '#4f46e5' }}>✉️</div>
          <div className="m-kpi-info">
            <span className="m-kpi-val">4</span>
            <span className="m-kpi-lbl">Active Campaigns</span>
          </div>
        </div>
        <div className="card m-kpi">
          <div className="m-kpi-icon" style={{ background: '#dcfce7', color: '#16a34a' }}>🎯</div>
          <div className="m-kpi-info">
            <span className="m-kpi-val">453</span>
            <span className="m-kpi-lbl">Total Leads (30 Days)</span>
          </div>
        </div>
        <div className="card m-kpi">
          <div className="m-kpi-icon" style={{ background: '#fef3c7', color: '#d97706' }}>💰</div>
          <div className="m-kpi-info">
            <span className="m-kpi-val">₹840K</span>
            <span className="m-kpi-lbl">Pipeline Quote Value</span>
          </div>
        </div>
        <div className="card m-kpi">
          <div className="m-kpi-icon" style={{ background: '#fee2e2', color: '#dc2626' }}>⚡</div>
          <div className="m-kpi-info">
            <span className="m-kpi-val">18%</span>
            <span className="m-kpi-lbl">Global Conversion Rate</span>
          </div>
        </div>
      </div>

      <div className="card marketing-list-card">
        <h3 className="m-list-title">Campaign Performance Matrix</h3>
        <table className="users-table">
          <thead>
            <tr>
              <th>Campaign ID & Name</th>
              <th>Channel / Strategy</th>
              <th>Acquired Leads</th>
              <th>Allocated Budget</th>
              <th>Status</th>
              <th>Conversion Rate</th>
              <th className="th-actions">Actions</th>
            </tr>
          </thead>
          <tbody>
            {MOCK_CAMPAIGNS.map(camp => (
              <tr key={camp.id} className="user-row">
                <td>
                  <div className="user-info">
                    <strong>{camp.name}</strong>
                    <span>{camp.id}</span>
                  </div>
                </td>
                <td><span className="m-badge-channel">{camp.type}</span></td>
                <td><strong style={{ color: '#0f172a' }}>{camp.leads}</strong> generated</td>
                <td className="font-mono" style={{ color: '#0ea5e9', fontWeight: 'bold' }}>{camp.budget}</td>
                <td>
                  <span className={`status-dot status-₹{camp.status === 'Active' ? 'active' : camp.status === 'Completed' ? 'invited' : 'offline'}`}>
                    {camp.status}
                  </span>
                </td>
                <td><strong style={{ color: '#10b981' }}>{camp.conversion}</strong></td>
                <td>
                  <div className="action-buttons">
                    <button className="btn-icon-only edit-action" title="View Intelligence Report">📊</button>
                    <button className="btn-icon-only text-red delete-action" title="Halt Campaign">⏸️</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="add-user-overlay">
          <div className="add-user-container" style={{ maxWidth: '500px' }}>
            <div className="au-card au-left" style={{ width: '100%' }}>
              <div className="au-header">
                <h3>Launch Marketing Campaign</h3>
                <p>Register a new B2B tracking strategy.</p>
              </div>
              <form className="au-form" onSubmit={(e) => { e.preventDefault(); setShowModal(false); }}>
                <div className="au-field">
                  <label>Campaign Name <span style={{ color: '#ef4444' }}>*</span></label>
                  <input type="text" placeholder="e.g. Q1 Defense Direct Mail" required />
                </div>
                <div className="au-field">
                  <label>Channel Strategy <span style={{ color: '#ef4444' }}>*</span></label>
                  <select required>
                    <option value="">Select channel...</option>
                    <option>Email Marketing</option>
                    <option>LinkedIn Paid Social</option>
                    <option>Tradeshow & Expo</option>
                    <option>Whitepaper Distribution</option>
                  </select>
                </div>
                <div className="au-field">
                  <label>Allocated Budget (INR) <span style={{ color: '#ef4444' }}>*</span></label>
                  <input type="number" placeholder="5000" required />
                </div>
                <div className="au-actions" style={{ marginTop: '24px' }}>
                  <button type="button" className="btn-cancel" onClick={() => setShowModal(false)}>Cancel</button>
                  <button type="submit" className="btn-primary-glow">Deploy Campaign</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MarketingPage;
