import React, { useState } from 'react';
import './BomPage.css';

const JOB_BOMS: Record<string, any[]> = {
  'JOB-1010': [
    { id: '1', refDes: 'U1', partNumber: 'STM32F103C8T6', description: '32-bit ARM Cortex MCU', qtyPerBoard: 1, totalNeeded: 150, stock: 150, status: 'In Stock', price: '₹185.00' },
    { id: '2', refDes: 'C1-C4', partNumber: 'CC0603KRX7R9BB104', description: '100nF 50V Ceramic Capacitor', qtyPerBoard: 4, totalNeeded: 600, stock: 5000, status: 'In Stock', price: '₹0.85' },
    { id: '3', refDes: 'R1, R2', partNumber: 'RC0805FR-0710KL', description: '10K Ohm 1% 1/8W Resistor', qtyPerBoard: 2, totalNeeded: 300, stock: 200, status: 'Shortage', price: '₹0.45' },
    { id: '4', refDes: 'J1', partNumber: 'USB-C-31-M-12', description: 'USB Type-C Receptacle SMT', qtyPerBoard: 1, totalNeeded: 150, stock: 0, status: 'Out of Stock', price: '₹22.50' },
    { id: '5', refDes: 'PCB', partNumber: 'FR4-4L-1.6MM-ENIG', description: 'Custom 4-Layer Bare PCB (AeroDynamics)', qtyPerBoard: 1, totalNeeded: 150, stock: 150, status: 'Fabricated', price: '₹450.00' }
  ],
  'JOB-1011': [
    { id: '1', refDes: 'U1, U2', partNumber: 'ESP32-WROOM-32D', description: 'Wi-Fi/BT MCU Module', qtyPerBoard: 2, totalNeeded: 600, stock: 650, status: 'In Stock', price: '₹310.00' },
    { id: '2', refDes: 'L1', partNumber: 'SRN4018-100M', description: '10uH SMD Power Inductor', qtyPerBoard: 1, totalNeeded: 300, stock: 120, status: 'Shortage', price: '₹14.20' },
    { id: '3', refDes: 'D1', partNumber: 'B5819W', description: '1A 40V Schottky Diode', qtyPerBoard: 1, totalNeeded: 300, stock: 1400, status: 'In Stock', price: '₹2.10' }
  ]
};

const BomPage: React.FC = () => {
  const [selectedJob, setSelectedJob] = useState('JOB-1010');
  const [showModal, setShowModal] = useState(false);

  const currentBomItems = JOB_BOMS[selectedJob] || [];

  return (
    <div className="bom-page fade-enter">
      <div className="bom-header">
        <div>
          <h2 className="bom-page__title">Bill of Materials (BOM) Sourcing</h2>
          <p className="bom-page__subtitle">Map electronic components to PCB configurations and seamlessly track global inventory shortages.</p>
        </div>
        <button className="btn-primary-glow" style={{ background: '#0f172a' }} onClick={() => setShowModal(true)}>
          <span className="btn-icon">📁</span> Upload BOM Excel
        </button>
      </div>

      <div className="bom-kpi-row">
        <div className="card bom-kpi">
          <div className="bom-kpi-icon" style={{ background: '#dcfce7', color: '#16a34a' }}>📦</div>
          <div className="bom-kpi-info">
            <span className="bom-kpi-val">12,450</span>
            <span className="bom-kpi-lbl">Total Parts In Stock</span>
          </div>
        </div>
        <div className="card bom-kpi">
          <div className="bom-kpi-icon" style={{ background: '#fee2e2', color: '#dc2626' }}>⚠️</div>
          <div className="bom-kpi-info">
            <span className="bom-kpi-val">18</span>
            <span className="bom-kpi-lbl">Active Parts Shortages</span>
          </div>
        </div>
        <div className="card bom-kpi">
          <div className="bom-kpi-icon" style={{ background: '#fef3c7', color: '#d97706' }}>🛒</div>
          <div className="bom-kpi-info">
            <span className="bom-kpi-val">₹42.5K</span>
            <span className="bom-kpi-lbl">Pending PO Sourcing</span>
          </div>
        </div>
        <div className="card bom-kpi">
          <div className="bom-kpi-icon" style={{ background: '#e0f2fe', color: '#0369a1' }}>📑</div>
          <div className="bom-kpi-info">
            <span className="bom-kpi-val">28</span>
            <span className="bom-kpi-lbl">BOMs Processed MTD</span>
          </div>
        </div>
      </div>

      <div className="card bom-list-card">
        <div className="bom-list-title">
          <span>Assembly Component Blueprint</span>
          <button style={{ background: 'transparent', border: 'none', color: '#0ea5e9', cursor: 'pointer', fontWeight: 'bold' }}>
            Export CSV ↓
          </button>
        </div>
        
        <div className="bom-selector">
          <label style={{ fontWeight: 'bold', color: '#334155' }}>Select Active Job Card:</label>
          <select value={selectedJob} onChange={(e) => setSelectedJob(e.target.value)}>
            <option value="JOB-1010">JOB-1010 : AeroDynamics LLC (4-Layer FR4)</option>
            <option value="JOB-1011">JOB-1011 : MilTech Comms (Flex PCB)</option>
            <option value="JOB-1012">JOB-1012 : Quantum IoT (Rigid-Flex)</option>
          </select>
          <div style={{ marginLeft: 'auto', display: 'flex', gap: '8px' }}>
            <button className="bom-action-btn" style={{ color: '#10b981', borderColor: '#a7f3d0' }}>✓ Validate Against Inventory</button>
          </div>
        </div>

        <table className="users-table">
          <thead>
            <tr>
              <th>Part & Manufacturer N°</th>
              <th>Ref Designator</th>
              <th>Description</th>
              <th>Qty Per</th>
              <th>Total Reqd</th>
              <th>Sourcing Status</th>
              <th className="th-actions">Procurement Actions</th>
            </tr>
          </thead>
          <tbody>
            {currentBomItems.map(item => (
               <tr key={item.id} className="user-row">
                <td>
                  <div className="user-info">
                    <span className="part-number">{item.partNumber}</span>
                  </div>
                </td>
                <td><span className="ref-des">{item.refDes}</span></td>
                <td>{item.description}</td>
                <td style={{ fontWeight: 'bold' }}>{item.qtyPerBoard}x</td>
                <td><strong style={{ color: '#0f172a' }}>{item.totalNeeded}</strong></td>
                <td>
                  <span className={`status-dot status-${item.status === 'In Stock' || item.status === 'Fabricated' ? 'active' : item.status === 'Shortage' ? 'invited' : 'failed'}`} 
                        style={item.status === 'Out of Stock' ? { backgroundColor: '#fee2e2', color: '#b91c1c' } : {}}>
                    {item.status}
                    {item.status === 'Shortage' && <span style={{ marginLeft: '6px', color: '#d97706', fontSize: '11px' }}>({item.stock} avail)</span>}
                  </span>
                </td>
                <td>
                  <div className="action-buttons">
                    {item.status === 'In Stock' || item.status === 'Fabricated' ? (
                      <button className="bom-action-btn" style={{ color: '#64748b' }}>Allocated ✓</button>
                    ) : (
                      <button className="bom-action-btn" style={{ color: '#0ea5e9', borderColor: '#bae6fd', fontWeight: 'bold' }}>🛒 Auto-Create PO</button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {currentBomItems.length === 0 && <div style={{ padding: '40px', textAlign: 'center', color: '#64748b' }}>No BOM components registered for this workspace yet.</div>}
      </div>

      {showModal && (
        <div className="add-user-overlay">
          <div className="add-user-container" style={{ maxWidth: '500px' }}>
            <div className="au-card au-left" style={{ width: '100%' }}>
              <div className="au-header">
                <h3>Import Bill of Materials</h3>
                <p>Upload a standard CSV or Excel tracking sheet containing Manufacturer Part Numbers.</p>
              </div>
              <div style={{ padding: '40px', border: '2px dashed #cbd5e1', borderRadius: '12px', background: '#f8fafc', cursor: 'pointer', textAlign: 'center', margin: '20px' }}>
                <div style={{ fontSize: '40px', marginBottom: '16px' }}>📝</div>
                <p style={{ margin: '0 0 8px 0', fontWeight: 'bold', color: '#1e293b' }}>Select or Drag .CSV / .XLSX Here</p>
                <p style={{ margin: 0, fontSize: '13px', color: '#64748b' }}>Auto-maps RefDes, MPN, and Qty fields natively.</p>
              </div>
              <div className="au-actions" style={{ marginTop: '24px', padding: '0 20px 20px 20px' }}>
                <button type="button" className="btn-cancel" onClick={() => setShowModal(false)}>Cancel Processing</button>
                <button type="submit" className="btn-primary-glow" style={{ background: '#0f172a' }} onClick={() => setShowModal(false)}>Execute Parsing</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BomPage;
