import React, { useState } from 'react';
import './AccountsPage.css';

const MOCK_INVOICES = [
  { id: 'INV-1010', client: 'AeroDynamics LLC', poNumber: 'PO-9100', amount: '₹6,000.00', issueDate: '2026-03-1', dueDate: '2026-04-1', status: 'Paid' },
  { id: 'INV-1011', client: 'MilTech Comms', poNumber: 'PO-9101', amount: '₹7,200.00', issueDate: '2026-03-2', dueDate: '2026-04-2', status: 'Paid' },
  { id: 'INV-1012', client: 'Quantum IoT', poNumber: 'PO-9102', amount: '₹8,400.00', issueDate: '2026-03-3', dueDate: '2026-04-3', status: 'Paid' },
  { id: 'INV-1013', client: 'Stellar Auto', poNumber: 'PO-9103', amount: '₹9,600.00', issueDate: '2026-03-4', dueDate: '2026-04-4', status: 'Paid' },
  { id: 'INV-1014', client: 'MedTech Inc', poNumber: 'PO-9104', amount: '₹10,800.00', issueDate: '2026-03-5', dueDate: '2026-04-5', status: 'Pending' },
  { id: 'INV-1015', client: 'CyberDyne Systems', poNumber: 'PO-9105', amount: '₹12,000.00', issueDate: '2026-03-6', dueDate: '2026-04-6', status: 'Pending' },
  { id: 'INV-1016', client: 'Stark Industries', poNumber: 'PO-9106', amount: '₹13,200.00', issueDate: '2026-03-7', dueDate: '2026-04-7', status: 'Pending' },
  { id: 'INV-1017', client: 'Wayne Tech', poNumber: 'PO-9107', amount: '₹14,400.00', issueDate: '2026-03-8', dueDate: '2026-04-8', status: 'Pending' },
  { id: 'INV-1018', client: 'LexCorp', poNumber: 'PO-9108', amount: '₹15,600.00', issueDate: '2026-03-9', dueDate: '2026-04-9', status: 'Pending' },
  { id: 'INV-1019', client: 'Globex Corp', poNumber: 'PO-9109', amount: '₹16,800.00', issueDate: '2026-03-10', dueDate: '2026-04-10', status: 'Pending' },
  { id: 'INV-1020', client: 'Massive Dynamic', poNumber: 'PO-9110', amount: '₹18,000.00', issueDate: '2026-03-11', dueDate: '2026-04-11', status: 'Pending' },
  { id: 'INV-1021', client: 'Umbrella Corp', poNumber: 'PO-9111', amount: '₹19,200.00', issueDate: '2026-03-12', dueDate: '2026-04-12', status: 'Pending' },
  { id: 'INV-1022', client: 'Tyrell Corp', poNumber: 'PO-9112', amount: '₹20,400.00', issueDate: '2026-03-13', dueDate: '2026-04-13', status: 'Pending' },
  { id: 'INV-1023', client: 'Weyland-Yutani', poNumber: 'PO-9113', amount: '₹21,600.00', issueDate: '2026-03-14', dueDate: '2026-04-14', status: 'Pending' },
  { id: 'INV-1024', client: 'Omni Consumer', poNumber: 'PO-9114', amount: '₹22,800.00', issueDate: '2026-03-15', dueDate: '2026-04-15', status: 'Pending' },
  { id: 'INV-1025', client: 'Oscorp', poNumber: 'PO-9115', amount: '₹24,000.00', issueDate: '2026-03-16', dueDate: '2026-04-16', status: 'Pending' },
  { id: 'INV-1026', client: 'Virtucon', poNumber: 'PO-9116', amount: '₹25,200.00', issueDate: '2026-03-17', dueDate: '2026-04-17', status: 'Pending' },
  { id: 'INV-1027', client: 'Cybertronics', poNumber: 'PO-9117', amount: '₹26,400.00', issueDate: '2026-03-18', dueDate: '2026-04-18', status: 'Pending' },
  { id: 'INV-1028', client: 'Delos Inc', poNumber: 'PO-9118', amount: '₹27,600.00', issueDate: '2026-03-19', dueDate: '2026-04-19', status: 'Pending' },
  { id: 'INV-1029', client: 'InGen', poNumber: 'PO-9119', amount: '₹28,800.00', issueDate: '2026-03-20', dueDate: '2026-04-20', status: 'Pending' },
  { id: 'INV-1030', client: 'Blue Sun', poNumber: 'PO-9120', amount: '₹30,000.00', issueDate: '2026-03-21', dueDate: '2026-04-21', status: 'Pending' },
  { id: 'INV-1031', client: 'Hooli', poNumber: 'PO-9121', amount: '₹31,200.00', issueDate: '2026-03-22', dueDate: '2026-04-22', status: 'Overdue' },
  { id: 'INV-1032', client: 'Pied Piper', poNumber: 'PO-9122', amount: '₹32,400.00', issueDate: '2026-02-23', dueDate: '2026-03-23', status: 'Overdue' },
  { id: 'INV-1033', client: 'Aviato', poNumber: 'PO-9123', amount: '₹33,600.00', issueDate: '2026-03-24', dueDate: '2026-04-24', status: 'Pending' },
  { id: 'INV-1034', client: 'RavN', poNumber: 'PO-9124', amount: '₹34,800.00', issueDate: '2026-03-25', dueDate: '2026-04-25', status: 'Pending' },
  { id: 'INV-1035', client: 'Veidt Enterprises', poNumber: 'PO-9125', amount: '₹36,000.00', issueDate: '2026-03-26', dueDate: '2026-04-26', status: 'Pending' },
  { id: 'INV-1036', client: 'Rekall', poNumber: 'PO-9126', amount: '₹37,200.00', issueDate: '2026-03-27', dueDate: '2026-04-27', status: 'Processing' },
  { id: 'INV-1037', client: 'Lunar Industries', poNumber: 'PO-9127', amount: '₹38,400.00', issueDate: '2026-03-28', dueDate: '2026-04-28', status: 'Pending' },
  { id: 'INV-1038', client: 'Soylent Corp', poNumber: 'PO-9128', amount: '₹39,600.00', issueDate: '2026-03-1', dueDate: '2026-04-1', status: 'Pending' },
  { id: 'INV-1039', client: 'Acme Corp', poNumber: 'PO-9129', amount: '₹40,800.00', issueDate: '2026-03-2', dueDate: '2026-04-2', status: 'Pending' }
];

const AccountsPage: React.FC = () => {
  const [showModal, setShowModal] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState<any>(null);
  const [billType, setBillType] = useState<'customer' | 'internal'>('customer');

  return (
    <div className="acc-page fade-enter">
      <div className="acc-header">
        <div>
          <h2 className="acc-page__title">Corporate Accounts & Billing</h2>
          <p className="acc-page__subtitle">Track realized revenue streams, manage client invoices, and monitor Accounts Receivable timelines.</p>
        </div>
        <button className="btn-primary-glow" style={{ background: '#059669' }} onClick={() => setShowModal(true)}>
          <span className="btn-icon">🧾</span> Generate New Invoice
        </button>
      </div>

      <div className="acc-kpi-row">
        <div className="card acc-kpi">
          <div className="acc-kpi-icon" style={{ background: '#dcfce7', color: '#16a34a' }}>💰</div>
          <div className="acc-kpi-info">
            <span className="acc-kpi-val">₹31.2K</span>
            <span className="acc-kpi-lbl">Total Realized Yield (YTD)</span>
          </div>
        </div>
        <div className="card acc-kpi">
          <div className="acc-kpi-icon" style={{ background: '#fef3c7', color: '#d97706' }}>⏳</div>
          <div className="acc-kpi-info">
            <span className="acc-kpi-val">26</span>
            <span className="acc-kpi-lbl">Outstanding Invoices</span>
          </div>
        </div>
        <div className="card acc-kpi">
          <div className="acc-kpi-icon" style={{ background: '#fee2e2', color: '#dc2626' }}>📉</div>
          <div className="acc-kpi-info">
            <span className="acc-kpi-val">₹608K</span>
            <span className="acc-kpi-lbl">Accounts Receivable</span>
          </div>
        </div>
        <div className="card acc-kpi">
          <div className="acc-kpi-icon" style={{ background: '#e0e7ff', color: '#4f46e5' }}>⏱️</div>
          <div className="acc-kpi-info">
            <span className="acc-kpi-val">18 Days</span>
            <span className="acc-kpi-lbl">Avg Collection Time</span>
          </div>
        </div>
      </div>

      <div className="card acc-list-card">
        <div className="acc-list-title">
          <span>Client Invoice Ledger</span>
          <button style={{ background: 'transparent', border: 'none', color: '#0ea5e9', cursor: 'pointer', fontWeight: 'bold' }}>
            Export Full Ledger (CSV) ↓
          </button>
        </div>
        <table className="users-table">
          <thead>
            <tr>
              <th>Invoice / Billing ID</th>
              <th>Client & PO Number</th>
              <th>Net Amount</th>
              <th>Timelines (Issue &rarr; Due)</th>
              <th>Payment Status</th>
              <th className="th-actions">Corporate Actions</th>
            </tr>
          </thead>
          <tbody>
            {MOCK_INVOICES.map(inv => (
               <tr key={inv.id} className="user-row">
                <td>
                  <div className="user-info">
                    <strong style={{ fontFamily: 'monospace', fontSize: '15px', color: '#1e293b' }}>{inv.id}</strong>
                  </div>
                </td>
                <td>
                  <div className="user-info">
                    <strong>{inv.client}</strong>
                    <span style={{ color: '#0ea5e9', fontWeight: 'bold', fontSize: '12px' }}>{inv.poNumber}</span>
                  </div>
                </td>
                <td><span className="acc-amount">{inv.amount}</span></td>
                <td>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                    <span className="acc-date">Issued: {inv.issueDate}</span>
                    <span className="acc-date" style={{ color: inv.status === 'Overdue' ? '#dc2626' : '#64748b' }}>Due: <strong>{inv.dueDate}</strong></span>
                  </div>
                </td>
                <td>
                  <span className={`status-dot status-₹{inv.status === 'Paid' ? 'active' : inv.status === 'Pending' ? 'invited' : inv.status === 'Overdue' ? 'failed' : 'offline'}`} 
                        style={inv.status === 'Overdue' ? { backgroundColor: '#fee2e2', color: '#b91c1c' } : {}}>
                    {inv.status}
                  </span>
                </td>
                <td>
                  <div className="action-buttons">
                    <button className="acc-action-btn" title="View Secure PDF Statement" onClick={() => { setSelectedInvoice(inv); setBillType('customer'); }}>📄 View</button>
                    {inv.status === 'Overdue' && <button className="acc-action-btn" style={{ color: '#dc2626', borderColor: '#fca5a5' }} title="Send Warning Email">✉️ Remind</button>}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="add-user-overlay">
          <div className="add-user-container" style={{ maxWidth: '480px' }}>
            <div className="au-card au-left" style={{ width: '100%' }}>
              <div className="au-header">
                <h3>Draft Commercial Invoice</h3>
                <p>Register a financial bill against a completed Purchase Order.</p>
              </div>
              <form className="au-form" onSubmit={(e) => { e.preventDefault(); setShowModal(false); }}>
                <div className="au-field">
                  <label>Client Entity <span style={{ color: '#ef4444' }}>*</span></label>
                  <select required>
                    <option value="">Select client from CRM directory...</option>
                    <option>AeroDynamics LLC</option>
                    <option>MilTech Communications</option>
                    <option>Quantum IoT Solutions</option>
                    <option>Stellar Automotive Systems</option>
                  </select>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div className="au-field">
                    <label>Purchase Order # <span style={{ color: '#ef4444' }}>*</span></label>
                    <input type="text" placeholder="e.g. PO-8890" required />
                  </div>
                  <div className="au-field">
                    <label>Net Amount (INR) <span style={{ color: '#ef4444' }}>*</span></label>
                    <input type="number" step="0.01" placeholder="45000.00" required />
                  </div>
                </div>
                <div className="au-field">
                  <label>Payment Terms <span style={{ color: '#ef4444' }}>*</span></label>
                  <select required>
                    <option value="">Select agreed collection terms...</option>
                    <option>Net 15 Days</option>
                    <option>Net 30 Days</option>
                    <option>Net 60 Days</option>
                    <option>Due on Receipt</option>
                  </select>
                </div>
                <div className="au-actions" style={{ marginTop: '24px' }}>
                  <button type="button" className="btn-cancel" onClick={() => setShowModal(false)}>Discard Draft</button>
                  <button type="submit" className="btn-primary-glow" style={{ background: '#059669' }}>Finalize & Generate PDF</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

            {selectedInvoice && (() => {
        const rawAmount = parseFloat(selectedInvoice.amount.replace(/[^0-9.]/g, '')) || 0;
        const cogs = rawAmount * 0.45; 
        const machineCost = rawAmount * 0.15;
        const laborCost = rawAmount * 0.10;
        const mat1 = rawAmount * 0.20; 
        const mat2 = rawAmount * 0.05; 
        
        return (
          <div className="add-user-overlay" onClick={() => setSelectedInvoice(null)}>
            <div className="add-user-container" style={{ maxWidth: '700px' }} onClick={e => e.stopPropagation()}>
              <div className="au-card" style={{ width: '100%', padding: '32px' }}>
                
                <div style={{ display: 'flex', gap: '8px', marginBottom: '24px', background: '#f1f5f9', padding: '6px', borderRadius: '8px' }}>
                  <button 
                    onClick={() => setBillType('customer')}
                    style={{ flex: 1, padding: '10px', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold', background: billType === 'customer' ? 'white' : 'transparent', color: billType === 'customer' ? '#0ea5e9' : '#64748b', boxShadow: billType === 'customer' ? '0 1px 3px rgba(0,0,0,0.1)' : 'none', transition: 'all 0.2s' }}>
                    📄 Client View (Tax Invoice)
                  </button>
                  <button 
                    onClick={() => setBillType('internal')}
                    style={{ flex: 1, padding: '10px', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold', background: billType === 'internal' ? '#1e293b' : 'transparent', color: billType === 'internal' ? 'white' : '#64748b', boxShadow: billType === 'internal' ? '0 1px 3px rgba(0,0,0,0.1)' : 'none', transition: 'all 0.2s' }}>
                    🔒 Internal Audit (BOM Costing)
                  </button>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '2px solid #e2e8f0', paddingBottom: '16px', marginBottom: '24px' }}>
                  <div>
                    <h2 style={{ margin: 0, color: billType === 'customer' ? '#0f172a' : '#1e293b', fontFamily: 'var(--ff1)' }}>
                      {billType === 'customer' ? 'COMMERCIAL TAX INVOICE' : 'INTERNAL FINANCIAL AUDIT'}
                    </h2>
                    <p style={{ margin: '4px 0 0 0', color: '#64748b' }}>{selectedInvoice.id} | PO: {selectedInvoice.poNumber}</p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <h3 style={{ margin: 0, color: '#334155' }}>Mechanical Eng. Workshop</h3>
                    <p style={{ margin: '4px 0 0 0', color: '#64748b', fontSize: '12px' }}>GSTIN: 22AAAAA0000A1Z5</p>
                  </div>
                </div>
                
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '32px' }}>
                  <div>
                    <p style={{ fontSize: '12px', color: '#64748b', fontWeight: 'bold', textTransform: 'uppercase', marginBottom: '4px' }}>{billType === 'customer' ? 'Billed To:' : 'Target Account:'}</p>
                    <p style={{ margin: 0, fontWeight: '600', color: '#1e293b' }}>{selectedInvoice.client}</p>
                    <p style={{ margin: '4px 0 0 0', color: '#475569', fontSize: '13px' }}>Clearance: {selectedInvoice.status}</p>
                  </div>
                  <div>
                    <p style={{ fontSize: '12px', color: '#64748b', fontWeight: 'bold', textTransform: 'uppercase', marginBottom: '4px' }}>Billing Timelines:</p>
                    <p style={{ margin: 0, fontSize: '13px' }}>Issue Date: <strong>{selectedInvoice.issueDate}</strong></p>
                    <p style={{ margin: '4px 0 0 0', fontSize: '13px' }}>Due Date: <strong style={{ color: selectedInvoice.status === 'Overdue' ? '#dc2626' : 'inherit' }}>{selectedInvoice.dueDate}</strong></p>
                  </div>
                </div>
                
                <div style={{ maxHeight: '220px', overflowY: 'auto', marginBottom: '32px', paddingRight: '8px' }} className="invoice-scroll-container">
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
                    <thead style={{ position: 'sticky', top: 0, zIndex: 10 }}>
                      <tr style={{ borderBottom: '2px solid #cbd5e1', textAlign: 'left', color: '#475569', background: 'white' }}>
                        <th style={{ padding: '12px 0', background: 'white' }}>{billType === 'customer' ? 'Description of Services' : 'Bill of Materials (BOM) & Overhead Breakdown'}</th>
                        <th style={{ padding: '12px 0', textAlign: 'right', background: 'white' }}>{billType === 'customer' ? 'Amount (INR)' : 'Cost Value (INR)'}</th>
                      </tr>
                    </thead>
                  <tbody>
                    {billType === 'customer' ? (
                      <>
                        <tr style={{ borderBottom: '1px solid #f1f5f9' }}>
                          <td style={{ padding: '16px 0', color: '#1e293b' }}>Precision PCB Manufacturing Base Lot</td>
                          <td style={{ padding: '16px 0', textAlign: 'right', fontWeight: '500' }}>₹{(rawAmount * 0.8).toLocaleString('en-IN', {minimumFractionDigits: 2})}</td>
                        </tr>
                        <tr style={{ borderBottom: '1px solid #f1f5f9' }}>
                          <td style={{ padding: '16px 0', color: '#1e293b' }}>Engineering Setup & QA Testing Fee</td>
                          <td style={{ padding: '16px 0', textAlign: 'right', fontWeight: '500' }}>₹{(rawAmount * 0.2).toLocaleString('en-IN', {minimumFractionDigits: 2})}</td>
                        </tr>
                      </>
                    ) : (
                      <>
                        <tr style={{ borderBottom: '1px solid #f1f5f9' }}>
                          <td style={{ padding: '12px 0', color: '#1e293b' }}>[BOM-01] Cu Clad Laminate (FR4) & Bare Boards</td>
                          <td style={{ padding: '12px 0', textAlign: 'right', fontWeight: '500', color: '#ef4444' }}>-₹{mat1.toLocaleString('en-IN', {minimumFractionDigits: 2})}</td>
                        </tr>
                        <tr style={{ borderBottom: '1px solid #f1f5f9' }}>
                          <td style={{ padding: '12px 0', color: '#1e293b' }}>[BOM-02] Active/Passive SMT Components (ICs, Resistors)</td>
                          <td style={{ padding: '12px 0', textAlign: 'right', fontWeight: '500', color: '#ef4444' }}>-₹{mat2.toLocaleString('en-IN', {minimumFractionDigits: 2})}</td>
                        </tr>
                        <tr style={{ borderBottom: '1px solid #f1f5f9' }}>
                          <td style={{ padding: '12px 0', color: '#1e293b' }}>[OPS-88] CNC & Line Machine Overhead</td>
                          <td style={{ padding: '12px 0', textAlign: 'right', fontWeight: '500', color: '#f59e0b' }}>-₹{machineCost.toLocaleString('en-IN', {minimumFractionDigits: 2})}</td>
                        </tr>
                        <tr style={{ borderBottom: '1px solid #cbd5e1' }}>
                          <td style={{ padding: '12px 0', color: '#1e293b' }}>[HR-09] Direct Labor & Shift Allocation</td>
                          <td style={{ padding: '12px 0', textAlign: 'right', fontWeight: '500', color: '#f59e0b' }}>-₹{laborCost.toLocaleString('en-IN', {minimumFractionDigits: 2})}</td>
                        </tr>
                      </>
                    )}
                  </tbody>
                </table>
                </div>
                
                <div style={{ display: 'flex', justifyContent: 'flex-end', borderTop: '2px solid #e2e8f0', paddingTop: '16px' }}>
                  <div style={{ width: '300px' }}>
                    {billType === 'customer' ? (
                      <>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '14px' }}>
                          <span style={{ color: '#64748b' }}>IGST (18%)</span>
                          <span>Included</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: '20px', color: '#0ea5e9' }}>
                          <span>Net Payable (INR)</span>
                          <span>{selectedInvoice.amount}</span>
                        </div>
                      </>
                    ) : (
                      <>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '14px' }}>
                          <span style={{ color: '#64748b' }}>Total Gross Revenue</span>
                          <span style={{ color: '#10b981', fontWeight: 'bold' }}>+₹{rawAmount.toLocaleString('en-IN', {minimumFractionDigits: 2})}</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '14px' }}>
                          <span style={{ color: '#64748b' }}>Total COGS & Ops</span>
                          <span style={{ color: '#ef4444', fontWeight: 'bold' }}>-₹{cogs.toLocaleString('en-IN', {minimumFractionDigits: 2})}</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: '20px', color: '#0f172a', borderTop: '1px dashed #cbd5e1', paddingTop: '8px', marginTop: '8px' }}>
                          <span>Net Profit Margin</span>
                          <span style={{ color: '#10b981' }}>₹{(Math.max(rawAmount - cogs, 0)).toLocaleString('en-IN', {minimumFractionDigits: 2})} <span style={{fontSize: '14px', color: '#64748b'}}>(55%)</span></span>
                        </div>
                      </>
                    )}
                  </div>
                </div>
                
                <div style={{ marginTop: '32px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '16px', paddingBottom: '16px' }}>
                  <button className="btn-cancel" onClick={() => setSelectedInvoice(null)} style={{ margin: 0, padding: '10px 24px' }}>Close Viewer</button>
                  <button className="btn-primary-glow" style={{ background: billType === 'customer' ? '#0ea5e9' : '#1e293b', margin: 0, padding: '10px 24px' }}>
                    🖨️ {billType === 'customer' ? 'Export PDF to Client' : 'Print Audit Sheet'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      })()}

    </div>
  );
};

export default AccountsPage;
