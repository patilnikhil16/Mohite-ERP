import React, { useState } from 'react';
import './DispatchPage.css';

const MOCK_SHIPMENTS = [
  { id: 'SHP-1010', orderId: 'JOB-1010', client: 'AeroDynamics LLC', partner: 'DHL Express', tracking: 'DHL-883011', status: 'Delivered', date: '2026-04-1' },
  { id: 'SHP-1011', orderId: 'JOB-1011', client: 'MilTech Comms', partner: 'FedEx Air', tracking: 'FDX-883111', status: 'Delivered', date: '2026-04-2' },
  { id: 'SHP-1012', orderId: 'JOB-1012', client: 'Quantum IoT', partner: 'BlueDart Line', tracking: 'BLD-883211', status: 'Delivered', date: '2026-04-3' },
  { id: 'SHP-1013', orderId: 'JOB-1013', client: 'Stellar Auto', partner: 'UPS Freight', tracking: 'UPS-883311', status: 'Delivered', date: '2026-04-4' },
  { id: 'SHP-1014', orderId: 'JOB-1014', client: 'MedTech Inc', partner: 'DHL Express', tracking: 'DHL-883411', status: 'In Transit', date: '2026-04-5' },
  { id: 'SHP-1015', orderId: 'JOB-1015', client: 'CyberDyne Systems', partner: 'FedEx Priority', tracking: 'FDX-883511', status: 'In Transit', date: '2026-04-6' },
  { id: 'SHP-1016', orderId: 'JOB-1016', client: 'Stark Industries', partner: 'BlueDart Line', tracking: 'BLD-883611', status: 'Processing', date: '2026-04-7' },
  { id: 'SHP-1017', orderId: 'JOB-1017', client: 'Wayne Tech', partner: 'UPS Freight', tracking: 'UPS-883711', status: 'In Transit', date: '2026-04-8' }
];

const DispatchPage: React.FC = () => {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="dispatch-page fade-enter">
      <div className="dispatch-header">
        <div>
          <h2 className="dispatch-page__title">Global Dispatch & Logistics</h2>
          <p className="dispatch-page__subtitle">Coordinate global shipping networks, generate e-Way bills, and track active cargo.</p>
        </div>
        <button className="btn-primary-glow" style={{ background: '#0284c7' }} onClick={() => setShowModal(true)}>
          <span className="btn-icon">📦</span> Generate Shipping Manifest
        </button>
      </div>

      <div className="dispatch-kpi-row">
        <div className="card dispatch-kpi">
          <div className="dispatch-kpi-icon" style={{ background: '#e0f2fe', color: '#0369a1' }}>🚚</div>
          <div className="dispatch-kpi-info">
            <span className="dispatch-kpi-val">4</span>
            <span className="dispatch-kpi-lbl">Total Shipped (MTD)</span>
          </div>
        </div>
        <div className="card dispatch-kpi">
          <div className="dispatch-kpi-icon" style={{ background: '#fef3c7', color: '#d97706' }}>⏱️</div>
          <div className="dispatch-kpi-info">
            <span className="dispatch-kpi-val">4</span>
            <span className="dispatch-kpi-lbl">Currently In-Transit</span>
          </div>
        </div>
        <div className="card dispatch-kpi">
          <div className="dispatch-kpi-icon" style={{ background: '#dcfce7', color: '#16a34a' }}>✨</div>
          <div className="dispatch-kpi-info">
            <span className="dispatch-kpi-val">100.0%</span>
            <span className="dispatch-kpi-lbl">On-Time Delivery Rate</span>
          </div>
        </div>
        <div className="card dispatch-kpi">
          <div className="dispatch-kpi-icon" style={{ background: '#fee2e2', color: '#dc2626' }}>⚠️</div>
          <div className="dispatch-kpi-info">
            <span className="dispatch-kpi-val">0</span>
            <span className="dispatch-kpi-lbl">Delivery Exceptions</span>
          </div>
        </div>
      </div>

      <div className="card dispatch-list-card">
        <div className="dispatch-list-title">
          <span>Active Logistics & Cargo Tracking</span>
          <button style={{ background: 'transparent', border: 'none', color: '#0ea5e9', cursor: 'pointer', fontWeight: 'bold' }}>
            Download e-Way Bill Ledger ↓
          </button>
        </div>
        <table className="users-table">
          <thead>
            <tr>
              <th>Shipment & Order ID</th>
              <th>Client Destination</th>
              <th>Logistics Partner</th>
              <th>Live Tracking Code</th>
              <th>Transit Status</th>
              <th className="th-actions">Logistics Actions</th>
            </tr>
          </thead>
          <tbody>
            {MOCK_SHIPMENTS.map(ship => (
               <tr key={ship.id} className="user-row">
                <td>
                  <div className="user-info">
                    <strong style={{ fontFamily: 'monospace', fontSize: '15px', color: '#334155' }}>{ship.id}</strong>
                    <span style={{ color: '#0ea5e9', fontWeight: '600', fontSize: '12px' }}>{ship.orderId}</span>
                  </div>
                </td>
                <td><strong>{ship.client}</strong></td>
                <td>
                  <span className="badge-partner">
                    {ship.partner.includes('DHL') ? '🟨' : ship.partner.includes('FedEx') ? '🟪' : ship.partner.includes('UPS') ? '🟫' : '🚙'} 
                    {ship.partner}
                  </span>
                </td>
                <td><span className="tracking-mono">{ship.tracking}</span></td>
                <td>
                  <span className={`status-dot status-${ship.status === 'Delivered' ? 'active' : ship.status === 'In Transit' || ship.status === 'Out for Delivery' ? 'invited' : ship.status === 'Processing' ? 'offline' : 'failed'}`} 
                        style={ship.status === 'Delayed' ? { backgroundColor: '#fee2e2', color: '#b91c1c' } : {}}>
                    {ship.status}
                  </span>
                </td>
                <td>
                  <div className="action-buttons">
                    <button className="dispatch-action-btn" title="View Commercial Invoice">📄 Invoice</button>
                    <button className="dispatch-action-btn" title="Track Live Location">📍 Track</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="add-user-overlay">
          <div className="add-user-container" style={{ maxWidth: '540px' }}>
            <div className="au-card au-left" style={{ width: '100%' }}>
              <div className="au-header">
                <h3>Generate Shipping Manifest</h3>
                <p>Register a completed manufacturing order for logistics pickup.</p>
              </div>
              <form className="au-form" onSubmit={(e) => { e.preventDefault(); setShowModal(false); }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div className="au-field">
                    <label>Link Order ID <span style={{ color: '#ef4444' }}>*</span></label>
                    <input type="text" placeholder="e.g. ORD-1051" required />
                  </div>
                  <div className="au-field">
                    <label>Cargo Weight (kg) <span style={{ color: '#ef4444' }}>*</span></label>
                    <input type="number" step="0.1" placeholder="45.5" required />
                  </div>
                </div>
                <div className="au-field">
                  <label>Assign Logistics Partner <span style={{ color: '#ef4444' }}>*</span></label>
                  <select required>
                    <option value="">Select carrier network...</option>
                    <option>DHL Express (International Air)</option>
                    <option>FedEx Priority (Domestic)</option>
                    <option>BlueDart Line (Ground Transport)</option>
                    <option>UPS Freight (Heavy Pallet)</option>
                  </select>
                </div>
                <div className="au-field">
                  <label>Consignee Location Code <span style={{ color: '#ef4444' }}>*</span></label>
                  <input type="text" placeholder="e.g. ZIP-10001 (New York)" required />
                </div>
                <div className="au-actions" style={{ marginTop: '24px' }}>
                  <button type="button" className="btn-cancel" onClick={() => setShowModal(false)}>Cancel Pickup</button>
                  <button type="submit" className="btn-primary-glow" style={{ background: '#0284c7' }}>Print Commercial Invoice</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DispatchPage;
