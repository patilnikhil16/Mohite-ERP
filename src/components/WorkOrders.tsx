import React, { useState } from 'react';
import './WorkOrders.css';
import './Card.css';

interface Order {
  id: string;
  client: string;
  type: string;
  qty: number;
  priority: 'Low' | 'Medium' | 'High';
  status: string;
  date: string;
}

const initialOrders: Order[] = [
  { id: 'JOB-1010', client: 'AeroDynamics LLC', type: '4-Layer FR4', qty: 150, priority: 'High', status: 'Delivered', date: '2026-04-1' },
  { id: 'JOB-1011', client: 'MilTech Comms', type: 'Flex PCB', qty: 300, priority: 'Medium', status: 'Delivered', date: '2026-04-2' },
  { id: 'JOB-1012', client: 'Quantum IoT', type: 'Rigid-Flex', qty: 450, priority: 'Medium', status: 'Delivered', date: '2026-04-3' },
  { id: 'JOB-1013', client: 'Stellar Auto', type: 'HDI Board', qty: 600, priority: 'Medium', status: 'Delivered', date: '2026-04-4' },
  { id: 'JOB-1014', client: 'MedTech Inc', type: 'RF/Microwave', qty: 750, priority: 'High', status: 'Dispatch', date: '2026-04-5' },
  { id: 'JOB-1015', client: 'CyberDyne Systems', type: 'Aluminum Backed', qty: 900, priority: 'Medium', status: 'Dispatch', date: '2026-04-6' },
  { id: 'JOB-1016', client: 'Stark Industries', type: '4-Layer FR4', qty: 1050, priority: 'Low', status: 'Dispatch', date: '2026-04-7' },
  { id: 'JOB-1017', client: 'Wayne Tech', type: 'Flex PCB', qty: 1200, priority: 'High', status: 'Dispatch', date: '2026-04-8' },
  { id: 'JOB-1018', client: 'LexCorp', type: 'Rigid-Flex', qty: 1350, priority: 'Low', status: 'QC', date: '2026-04-9' },
  { id: 'JOB-1019', client: 'Globex Corp', type: 'HDI Board', qty: 1500, priority: 'Medium', status: 'QC', date: '2026-04-10' },
  { id: 'JOB-1020', client: 'Massive Dynamic', type: 'RF/Microwave', qty: 1650, priority: 'High', status: 'QC', date: '2026-04-11' },
  { id: 'JOB-1021', client: 'Umbrella Corp', type: 'Aluminum Backed', qty: 1800, priority: 'Medium', status: 'QC', date: '2026-04-12' },
  { id: 'JOB-1022', client: 'Tyrell Corp', type: '4-Layer FR4', qty: 1950, priority: 'High', status: 'QC', date: '2026-04-13' },
  { id: 'JOB-1023', client: 'Weyland-Yutani', type: 'Flex PCB', qty: 2100, priority: 'Medium', status: 'QC', date: '2026-04-14' },
  { id: 'JOB-1024', client: 'Omni Consumer', type: 'Rigid-Flex', qty: 2250, priority: 'Medium', status: 'In Progress', date: '2026-04-15' },
  { id: 'JOB-1025', client: 'Oscorp', type: 'HDI Board', qty: 2400, priority: 'Low', status: 'In Progress', date: '2026-04-16' },
  { id: 'JOB-1026', client: 'Virtucon', type: 'RF/Microwave', qty: 2550, priority: 'Medium', status: 'In Progress', date: '2026-04-17' },
  { id: 'JOB-1027', client: 'Cybertronics', type: 'Aluminum Backed', qty: 2700, priority: 'High', status: 'In Progress', date: '2026-04-18' },
  { id: 'JOB-1028', client: 'Delos Inc', type: '4-Layer FR4', qty: 2850, priority: 'Medium', status: 'In Progress', date: '2026-04-19' },
  { id: 'JOB-1029', client: 'InGen', type: 'Flex PCB', qty: 3000, priority: 'Low', status: 'In Progress', date: '2026-04-20' },
  { id: 'JOB-1030', client: 'Blue Sun', type: 'Rigid-Flex', qty: 3150, priority: 'High', status: 'In Progress', date: '2026-04-21' },
  { id: 'JOB-1031', client: 'Hooli', type: 'HDI Board', qty: 3300, priority: 'Medium', status: 'In Progress', date: '2026-04-22' },
  { id: 'JOB-1032', client: 'Pied Piper', type: 'RF/Microwave', qty: 3450, priority: 'High', status: 'In Progress', date: '2026-04-23' },
  { id: 'JOB-1033', client: 'Aviato', type: 'Aluminum Backed', qty: 3600, priority: 'Low', status: 'In Progress', date: '2026-04-24' },
  { id: 'JOB-1034', client: 'RavN', type: '4-Layer FR4', qty: 3750, priority: 'Medium', status: 'In Progress', date: '2026-04-25' },
  { id: 'JOB-1035', client: 'Veidt Enterprises', type: 'Flex PCB', qty: 3900, priority: 'High', status: 'In Progress', date: '2026-04-26' },
  { id: 'JOB-1036', client: 'Rekall', type: 'Rigid-Flex', qty: 4050, priority: 'Medium', status: 'Pending', date: '2026-04-27' },
  { id: 'JOB-1037', client: 'Lunar Industries', type: 'HDI Board', qty: 4200, priority: 'Medium', status: 'Pending', date: '2026-04-28' },
  { id: 'JOB-1038', client: 'Soylent Corp', type: 'RF/Microwave', qty: 4350, priority: 'High', status: 'Pending', date: '2026-04-1' },
  { id: 'JOB-1039', client: 'Acme Corp', type: 'Aluminum Backed', qty: 4500, priority: 'Low', status: 'Pending', date: '2026-04-2' }
];

const WorkOrders: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [showModal, setShowModal] = useState(false);
  const [showImportModal, setShowImportModal] = useState(false);
  const [isImporting, setIsImporting] = useState(false);

  // Form state
  const [client, setClient] = useState('');
  const [type, setType] = useState('CNC Milling');
  const [qty, setQty] = useState('');
  const [priority, setPriority] = useState<'Low' | 'Medium' | 'High'>('Medium');

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!client || !qty) return;

    const newOrder: Order = {
      id: `JOB-00${orders.length + 1}`,
      client,
      type,
      qty: parseInt(qty) || 0,
      priority,
      status: 'Pending',
      date: new Date().toISOString().split('T')[0],
    };

    // Add new order at the top of the list
    setOrders([newOrder, ...orders]);
    
    // Close modal and reset form
    setShowModal(false);
    setClient('');
    setQty('');
    setType('CNC Milling');
    setPriority('Medium');
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsImporting(true);
    
    // Simulate secure Excel parsing flow
    setTimeout(() => {
      const parsedOrders: Order[] = [
        { id: `JOB-00${orders.length + 1}`, client: 'Batch Extracted Data', type: 'Assembly & Layout', qty: 900, priority: 'Medium', status: 'Pending', date: new Date().toISOString().split('T')[0] },
        { id: `JOB-00${orders.length + 2}`, client: 'Automotive Excel Sys', type: 'CNC Turning', qty: 1500, priority: 'High', status: 'Pending', date: new Date().toISOString().split('T')[0] }
      ];
      
      setOrders([...parsedOrders, ...orders]);
      setIsImporting(false);
      setShowImportModal(false);
    }, 1800);
  };

  return (
    <div className="work-orders">
      <div className="work-orders__header">
        <h2 className="work-orders__title">Workshop Production Orders</h2>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button className="work-orders__create-btn" style={{ background: '#f8fafc', color: '#0ea5e9', border: '1px solid #bae6fd' }} onClick={() => setShowImportModal(true)}>
            📊 Import Excel
          </button>
          <button className="work-orders__create-btn" onClick={() => setShowModal(true)}>
            ➕ Issue Job Card
          </button>
        </div>
      </div>

      <div className="work-orders__list card">
        <table className="work-orders__table">
          <thead>
            <tr>
              <th>Job ID</th>
              <th>Client / Dept</th>
              <th>Process Type</th>
              <th>Quantity</th>
              <th>Priority</th>
              <th>Status</th>
              <th>Date Created</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id} style={{ backgroundColor: o.priority === 'High' ? 'rgba(239, 68, 68, 0.05)' : '' }}>
                <td className="font-mono" style={{ color: o.priority === 'High' ? '#ef4444' : '' }}>{o.id}</td>
                <td><strong>{o.client}</strong></td>
                <td>{o.type}</td>
                <td>{o.qty.toLocaleString()}</td>
                <td>
                  <span style={{ 
                    color: o.priority === 'High' ? '#ef4444' : (o.priority === 'Medium' ? '#f59e0b' : '#10b981'),
                    fontWeight: o.priority === 'High' ? '800' : '600',
                    display: 'flex', alignItems: 'center', gap: '4px'
                  }}>
                    {o.priority === 'High' && '🔴'} {o.priority}
                  </span>
                </td>
                <td>
                  <span className={`status-badge status-${o.status.toLowerCase().replace(' ', '-')}`}>
                    {o.status}
                  </span>
                </td>
                <td>{o.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {orders.length === 0 && <div className="work-orders__empty">No active workshop orders.</div>}
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content card">
            <div className="modal-header">
              <h3>Issue New Engineering Job Card</h3>
              <button className="modal-close" onClick={() => setShowModal(false)}>✖</button>
            </div>
            <form onSubmit={handleCreate} className="modal-form">
              <div className="form-group">
                <label>Client / Internal Dept <span style={{ color: '#ef4444', marginLeft: '4px' }}>*</span></label>
                <input 
                  type="text" 
                  value={client} 
                  onChange={(e) => setClient(e.target.value)} 
                  placeholder="e.g. R&D Dept" 
                  pattern="^[a-zA-Z0-9\s.,&'-]{3,50}$"
                  title="Client name (3-50 chars, no special characters)"
                  autoFocus
                  required 
                />
              </div>
              <div className="form-group">
                <label>Workshop Process Type</label>
                <select value={type} onChange={(e) => setType(e.target.value)}>
                  <option>CNC Milling</option>
                  <option>CNC Turning</option>
                  <option>TIG Welding</option>
                  <option>Sheet Metal Fabrication</option>
                  <option>Assembly & Layout</option>
                </select>
              </div>
              
              <div className="form-group">
                <label>Urgency Level <span style={{ color: '#ef4444', marginLeft: '4px' }}>*</span></label>
                <select 
                  value={priority} 
                  onChange={(e) => setPriority(e.target.value as any)} 
                  style={{ borderColor: priority === 'High' ? '#ef4444' : '', color: priority === 'High' ? '#ef4444' : '', fontWeight: priority === 'High' ? 'bold' : 'normal' }}
                >
                  <option value="Low">Low - Stock / Routine</option>
                  <option value="Medium">Medium - Standard Processing</option>
                  <option value="High">🔴 HIGH PRIORITY - EXPEDITE</option>
                </select>
              </div>

              <div className="form-group">
                <label>Parts Quantity <span style={{ color: '#ef4444', marginLeft: '4px' }}>*</span></label>
                <input 
                  type="number" 
                  value={qty} 
                  onChange={(e) => setQty(e.target.value)} 
                  placeholder="e.g. 50" 
                  min="1"
                  max="1000000"
                  step="1"
                  title="Manufacturing batch constraints allow 1 - 1,000,000 units per order"
                  required 
                />
              </div>
              <div className="modal-actions">
                <button type="button" className="btn-cancel" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn-submit" style={{ backgroundColor: priority === 'High' ? '#ef4444' : '' }}>Generate Job Card</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* EXCEL UPLOAD MODAL */}
      {showImportModal && (
        <div className="modal-overlay">
          <div className="modal-content card" style={{ maxWidth: '500px', textAlign: 'center' }}>
            <div className="modal-header" style={{ justifyContent: 'center' }}>
              <h3 style={{ margin: 0 }}>Batch Import via Excel Spreadsheet</h3>
              <button className="modal-close" style={{ position: 'absolute', right: '20px' }} onClick={() => setShowImportModal(false)}>✖</button>
            </div>
            
            <div style={{ padding: '30px 20px' }}>
               <div style={{ padding: '40px', border: '2px dashed #cbd5e1', borderRadius: '12px', background: '#f8fafc', cursor: 'pointer', position: 'relative' }}>
                 <div style={{ fontSize: '40px', marginBottom: '16px' }}>📂</div>
                 <p style={{ margin: '0 0 8px 0', fontWeight: 'bold', color: '#1e293b' }}>Select or Drag .XLSX File Here</p>
                 <p style={{ margin: 0, fontSize: '13px', color: '#64748b' }}>System will automatically parse standard Job Card data formats.</p>
                 
                 <input 
                   type="file" 
                   accept=".xlsx, .xls, .csv" 
                   onChange={handleFileUpload}
                   style={{
                     position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
                     opacity: 0, cursor: 'pointer'
                   }}
                 />
               </div>
               
               {isImporting && (
                 <div style={{ marginTop: '20px' }}>
                   <p style={{ fontSize: '14px', fontWeight: 'bold', color: '#0ea5e9', margin: '0 0 8px 0' }}>Extracting Rows & Validating ERP Data...</p>
                   <div style={{ width: '100%', height: '6px', background: '#e2e8f0', borderRadius: '4px', overflow: 'hidden' }}>
                     <div style={{ width: '50%', height: '100%', background: '#0ea5e9', animation: 'indeterminate 1.5s infinite linear' }}></div>
                   </div>
                 </div>
               )}
            </div>
            
            <div className="modal-actions" style={{ borderTop: '1px solid #e2e8f0', margin: 0, padding: '20px', background: '#f1f5f9', borderBottomLeftRadius: '12px', borderBottomRightRadius: '12px' }}>
              <button type="button" className="btn-cancel" onClick={() => setShowImportModal(false)}>Cancel Upload</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default WorkOrders;
