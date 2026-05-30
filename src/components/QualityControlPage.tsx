import React, { useState } from 'react';
import './QualityControlPage.css';

const MOCK_QC_BATCHES = [
  { id: 'BAT-1018', client: 'LexCorp', stage: 'Automated Optical Inspection (AOI)', inspector: 'Anjali Pawar', defects: '0.0%', status: 'In Progress' },
  { id: 'BAT-1019', client: 'Globex Corp', stage: 'Flying Probe Test', inspector: 'Prakash J', defects: '0.0%', status: 'Pending' },
  { id: 'BAT-1020', client: 'Massive Dynamic', stage: 'X-Ray Inspection', inspector: 'Vinay C', defects: '3.2%', status: 'Failed' },
  { id: 'BAT-1021', client: 'Umbrella Corp', stage: 'Cross-Section Analysis', inspector: 'Anjali Pawar', defects: '0.0%', status: 'Pending' },
  { id: 'BAT-1022', client: 'Tyrell Corp', stage: 'Visual Inspection', inspector: 'Prakash J', defects: '0.0%', status: 'In Progress' },
  { id: 'BAT-1023', client: 'Weyland-Yutani', stage: 'Impedance Control Analysis', inspector: 'Vinay C', defects: '0.0%', status: 'Pending' }
];

const QualityControlPage: React.FC = () => {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="qc-page fade-enter">
      <div className="qc-header">
        <div>
          <h2 className="qc-page__title">Quality Control & Inspection</h2>
          <p className="qc-page__subtitle">Ensure manufacturing precision before global dispatch. Track batch yields and manage deviations.</p>
        </div>
        <button className="btn-primary-glow" style={{ background: '#8b5cf6' }} onClick={() => setShowModal(true)}>
          <span className="btn-icon">🔬</span> Submit QC Assessment
        </button>
      </div>

      <div className="qc-kpi-row">
        <div className="card qc-kpi">
          <div className="qc-kpi-icon" style={{ background: '#dcfce7', color: '#16a34a' }}>✅</div>
          <div className="qc-kpi-info">
            <span className="qc-kpi-val">98.5%</span>
            <span className="qc-kpi-lbl">Current Batch Yield</span>
          </div>
        </div>
        <div className="card qc-kpi">
          <div className="qc-kpi-icon" style={{ background: '#e0e7ff', color: '#4f46e5' }}>⏳</div>
          <div className="qc-kpi-info">
            <span className="qc-kpi-val">6</span>
            <span className="qc-kpi-lbl">Pending Inspections</span>
          </div>
        </div>
        <div className="card qc-kpi">
          <div className="qc-kpi-icon" style={{ background: '#fee2e2', color: '#dc2626' }}>⚠️</div>
          <div className="qc-kpi-info">
            <span className="qc-kpi-val">1</span>
            <span className="qc-kpi-lbl">Flagged for Hold</span>
          </div>
        </div>
        <div className="card qc-kpi">
          <div className="qc-kpi-icon" style={{ background: '#f3e8ff', color: '#9333ea' }}>⏱️</div>
          <div className="qc-kpi-info">
            <span className="qc-kpi-val">24m</span>
            <span className="qc-kpi-lbl">Avg Inspection Time</span>
          </div>
        </div>
      </div>

      <div className="card qc-list-card">
        <h3 className="qc-list-title">Inspection Batches Overview</h3>
        <table className="users-table">
          <thead>
            <tr>
              <th>Batch Tracking Number</th>
              <th>Inspection Protocol</th>
              <th>Lead Inspector</th>
              <th>Defect Rate</th>
              <th>Clearance Status</th>
              <th className="th-actions">Sign-Off</th>
            </tr>
          </thead>
          <tbody>
            {MOCK_QC_BATCHES.map(batch => (
               <tr key={batch.id} className="user-row">
                <td>
                  <div className="user-info">
                    <strong style={{ fontFamily: 'monospace', fontSize: '15px' }}>{batch.id}</strong>
                    <span>{batch.client}</span>
                  </div>
                </td>
                <td><span className="qc-badge-stage">{batch.stage}</span></td>
                <td><strong>{batch.inspector}</strong></td>
                <td>
                  <strong style={{ color: batch.defects === '0.0%' ? '#10b981' : batch.status === 'Failed' ? '#ef4444' : '#f59e0b' }}>
                    {batch.defects}
                  </strong>
                </td>
                <td>
                  <span className={`status-dot status-${batch.status === 'Passed' ? 'active' : batch.status === 'In Progress' ? 'invited' : batch.status === 'Pending' ? 'offline' : 'failed'}`} 
                        style={batch.status === 'Failed' ? { backgroundColor: '#fee2e2', color: '#b91c1c' } : {}}>
                    {batch.status === 'Failed' ? 'Rejected' : batch.status}
                  </span>
                </td>
                <td>
                  <div className="action-buttons">
                    <button className="qc-action-btn">Scan Code</button>
                    <button className="qc-action-btn">Report</button>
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
                <h3>Submit QC Assessment</h3>
                <p>Register an inspection pass or flag a structural anomaly.</p>
              </div>
              <form className="au-form" onSubmit={(e) => { e.preventDefault(); setShowModal(false); }}>
                <div className="au-field">
                  <label>Batch Code Identifier <span style={{ color: '#ef4444' }}>*</span></label>
                  <input type="text" placeholder="e.g. BAT-4006" required />
                </div>
                <div className="au-field">
                  <label>Inspection Protocol <span style={{ color: '#ef4444' }}>*</span></label>
                  <select required>
                    <option value="">Select testing layer...</option>
                    <option>Automatic Optical Inspection (AOI)</option>
                    <option>Flying Probe Electrical Test</option>
                    <option>Impedance Control Analysis</option>
                    <option>X-Ray Drill Registration</option>
                  </select>
                </div>
                <div className="au-field">
                  <label>Detected Defect % <span style={{ color: '#ef4444' }}>*</span></label>
                  <input type="number" step="0.1" placeholder="0.0" defaultValue="0" required />
                </div>
                <div className="au-actions" style={{ marginTop: '24px' }}>
                  <button type="button" className="btn-cancel" onClick={() => setShowModal(false)}>Cancel Review</button>
                  <button type="submit" className="btn-primary-glow" style={{ background: '#8b5cf6' }}>Record Status</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default QualityControlPage;
