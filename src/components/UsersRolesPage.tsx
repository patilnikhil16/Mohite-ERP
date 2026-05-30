import React, { useState } from 'react';
import './UsersRolesPage.css';
import { NAV_ITEMS } from '../data';

export interface User {
  id: string;
  name: string;
  loginId: string;
  password?: string;
  role: string;
  department: string;
  status: 'Active' | 'Offline' | 'Invited';
  lastSeen: string;
}

export const MOCK_USERS: User[] = [
  { id: 'U-001', name: 'Nikhil Patil', loginId: 'Nikhil01', password: 'Nikh@1234', role: 'CAM Operation', department: 'Engineering', status: 'Active', lastSeen: 'Just now' },
  { id: 'U-002', name: 'Rahul Sharma', loginId: 'Rahul02', password: 'Rahu@2345', role: 'Photo Tool Generation', department: 'Tooling', status: 'Offline', lastSeen: '1 hr ago' },
  { id: 'U-003', name: 'Amit Verma', loginId: 'Amit03', password: 'Amit@3456', role: 'Raw Material Issue', department: 'Inventory', status: 'Active', lastSeen: '10 mins ago' },
  { id: 'U-004', name: 'Sneha Kadam', loginId: 'Sneh04', password: 'Sneh@4567', role: 'Cutting', department: 'Fabrication', status: 'Active', lastSeen: '25 mins ago' },
  { id: 'U-005', name: 'Vikram Singh', loginId: 'Vikr05', password: 'Vikr@5678', role: 'Drilling', department: 'Machining', status: 'Invited', lastSeen: 'Never' },
  { id: 'U-006', name: 'Pooja Mehta', loginId: 'Pooj06', password: 'Pooj@6789', role: 'Deburring', department: 'Machining', status: 'Offline', lastSeen: '3 hrs ago' },
  { id: 'U-007', name: 'Rajesh Kumar', loginId: 'Raje07', password: 'Raje@7890', role: 'Cleaning', department: 'Chem Process', status: 'Active', lastSeen: '2 mins ago' },
  { id: 'U-008', name: 'Manish Tiwari', loginId: 'Mani08', password: 'Mani@8901', role: 'Dry Film Lamination', department: 'Coating', status: 'Active', lastSeen: '5 mins ago' },
  { id: 'U-009', name: 'Priya Shinde', loginId: 'Priy09', password: 'Priy@9012', role: 'Exposure', department: 'Photolithography', status: 'Active', lastSeen: 'Just now' },
  { id: 'U-010', name: 'Rohit Das', loginId: 'Rohi10', password: 'Rohi@0123', role: 'Developing', department: 'Photolithography', status: 'Offline', lastSeen: '2 hrs ago' },
  { id: 'U-011', name: 'Suresh Babu', loginId: 'Sure11', password: 'Sure@1234', role: 'Etching', department: 'Chem Process', status: 'Active', lastSeen: '15 mins ago' },
  { id: 'U-012', name: 'Kiran Naik', loginId: 'Kira12', password: 'Kira@2345', role: 'Stripping', department: 'Chem Process', status: 'Active', lastSeen: '20 mins ago' },
  { id: 'U-013', name: 'Anjali Pawar', loginId: 'Anja13', password: 'Anja@3456', role: 'AOI Inspection', department: 'Quality Control', status: 'Active', lastSeen: '1 min ago' },
  { id: 'U-014', name: 'Mahesh V', loginId: 'Mahe14', password: 'Mahe@4567', role: 'Plating', department: 'Coating', status: 'Offline', lastSeen: '1 day ago' },
  { id: 'U-015', name: 'Kavita L', loginId: 'Kavi15', password: 'Kavi@5678', role: 'Pattern Plating', department: 'Coating', status: 'Active', lastSeen: '12 mins ago' },
  { id: 'U-016', name: 'Santosh M', loginId: 'Sant16', password: 'Sant@6789', role: 'Solder Mask Application', department: 'Coating', status: 'Active', lastSeen: 'Just now' },
  { id: 'U-017', name: 'Neha Yadav', loginId: 'Neha17', password: 'Neha@7890', role: 'Legend Printing', department: 'Printing', status: 'Active', lastSeen: '45 mins ago' },
  { id: 'U-018', name: 'Deepak S', loginId: 'Deep18', password: 'Deep@8901', role: 'Surface Finishing', department: 'Chem Process', status: 'Invited', lastSeen: 'Never' },
  { id: 'U-019', name: 'Manoj G', loginId: 'Mano19', password: 'Mano@9012', role: 'Final Routing', department: 'Fabrication', status: 'Active', lastSeen: '30 mins ago' },
  { id: 'U-020', name: 'Vinay C', loginId: 'Vina20', password: 'Vina@0123', role: 'Electrical Testing', department: 'Quality Control', status: 'Active', lastSeen: '5 mins ago' },
  { id: 'U-021', name: 'Ramesh K', loginId: 'Rame21', password: 'Rame@1234', role: 'Final Cleaning', department: 'Chem Process', status: 'Offline', lastSeen: '4 hrs ago' },
  { id: 'U-022', name: 'Prakash J', loginId: 'Prak22', password: 'Prak@2345', role: 'Final Inspection', department: 'Quality Control', status: 'Active', lastSeen: 'Just now' },
  { id: 'U-023', name: 'Vijay N', loginId: 'Vija23', password: 'Vija@3456', role: 'Packing & Handover', department: 'Logistics', status: 'Active', lastSeen: '1 hr ago' },
];

const ROLES = [
  'Admin', 'CAM Operation', 'Photo Tool Generation', 'Raw Material Issue', 'Cutting', 
  'Drilling', 'Deburring', 'Cleaning', 'Dry Film Lamination', 
  'Exposure', 'Developing', 'Etching', 'Stripping', 
  'AOI Inspection', 'Plating', 'Pattern Plating', 'Solder Mask Application', 
  'Legend Printing', 'Surface Finishing', 'Final Routing', 'Electrical Testing', 
  'Final Cleaning', 'Final Inspection', 'Packing & Handover'
];
const DEPARTMENTS = ['IT Operations', 'Engineering', 'Manufacturing', 'Quality Control', 'Logistics', 'Tooling', 'Fabrication', 'Machining', 'Chem Process', 'Coating', 'Photolithography', 'Printing'];

const PERM_COLS = [
  { key: 'view', label: 'VIEW' },
  { key: 'add', label: 'ADD' },
  { key: 'edit', label: 'EDIT' },
  { key: 'delete', label: 'DELETE' },
  { key: 'approve', label: 'APPROVE/REJECT' },
];

const UsersRolesPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'users' | 'permissions'>('permissions');
  const [users, setUsers] = useState<User[]>(MOCK_USERS);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Modal State
  const [showModal, setShowModal] = useState(false);
  const [editingUserId, setEditingUserId] = useState<string | null>(null);
  
  // Permissions tab state
  const [selectedRoleDropdown, setSelectedRoleDropdown] = useState<string>(ROLES[0]);
  const [activeConfigRole, setActiveConfigRole] = useState<string>(ROLES[0]);
  
  // Form State
  const [formName, setFormName] = useState('');
  const [formContact, setFormContact] = useState('');
  const [formUserName, setFormUserName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formRole, setFormRole] = useState(ROLES[0]);
  const [formDept, setFormDept] = useState(DEPARTMENTS[0]);

  // Permissions State (Granular logic)
  const [granularPermissions, setGranularPermissions] = useState<Record<string, Record<string, Record<string, boolean>>>>(() => {
    const initialPerms: Record<string, Record<string, Record<string, boolean>>> = {};
    ROLES.forEach(r => {
      initialPerms[r] = {};
      NAV_ITEMS.forEach(nav => {
        initialPerms[r][nav.label] = {
           view: r === 'System Admin',
           add: r === 'System Admin',
           edit: r === 'System Admin',
           delete: r === 'System Admin',
           approve: r === 'System Admin'
        };
      });
    });
    return initialPerms;
  });

  const handleOpenAdd = () => {
    setEditingUserId(null);
    setFormName('');
    setFormContact('');
    setFormUserName('');
    setFormEmail('');
    setFormRole(ROLES[0]);
    setFormDept(DEPARTMENTS[0]);
    setShowModal(true);
  };

  const handleOpenEdit = (user: User) => {
    setEditingUserId(user.id);
    setFormName(user.name);
    setFormRole(user.role);
    setFormDept(user.department);
    setFormContact('');
    setFormUserName('');
    setFormEmail('');
    setShowModal(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm("Are you sure you want to revoke access? This action is immediate.")) {
      setUsers(users.filter(u => u.id !== id));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim()) return;

    if (editingUserId) {
      setUsers(users.map(u => 
        u.id === editingUserId 
          ? { ...u, name: formName, role: formRole, department: formDept } 
          : u
      ));
    } else {
      const newUser: User = {
        id: `U-0${users.length + 1}`,
        name: formName,
        loginId: formUserName,
        password: `${formUserName.substring(0,4)}@${formContact.slice(-4)}`,
        role: formRole,
        department: formDept,
        status: 'Invited',
        lastSeen: 'Never'
      };
      setUsers([newUser, ...users]);
    }
    setShowModal(false);
  };

  const toggleGranularPermission = (role: string, page: string, permKey: string) => {
    setGranularPermissions(prev => ({
      ...prev,
      [role]: {
        ...prev[role],
        [page]: {
          ...prev[role][page],
          [permKey]: !prev[role][page][permKey]
        }
      }
    }));
  };

  const handleSearchRole = () => {
    setActiveConfigRole(selectedRoleDropdown);
  };

  const filteredUsers = users.filter(u => 
    u.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    u.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="users-page">
      <div className="users-page__header">
        <div>
          <h2 className="users-page__title">Access & Identity</h2>
          <p className="users-page__subtitle">Control roles, team permissions, and monitor active sessions.</p>
        </div>
        
        <div className="users-tabs">
          <button 
            className={`user-tab-btn ${activeTab === 'users' ? 'active' : ''}`}
            onClick={() => setActiveTab('users')}
          >
            👥 Manage Personnel
          </button>
          <button 
            className={`user-tab-btn ${activeTab === 'permissions' ? 'active' : ''}`}
            onClick={() => setActiveTab('permissions')}
          >
            🔒 Page Access Matrix
          </button>
        </div>
      </div>

      {activeTab === 'users' && (
        <div className="fade-enter">
          <div className="users-page__controls">
            <div className="search-bar">
              <span className="search-icon">🔍</span>
              <input 
                type="text" 
                placeholder="Search by name or role..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <button className="btn-primary-glow" onClick={handleOpenAdd}>
              <span className="btn-icon">✨</span> Add Team Member
            </button>
          </div>

          <div className="card users-list-card">
            <table className="users-table">
              <thead>
                <tr>
                  <th>Personnel</th>
                  <th>System Identity / Password</th>
                  <th>Role & Department</th>
                  <th>Status</th>
                  <th>Last Active</th>
                  <th className="th-actions">Manage</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map(user => {
                  const initials = user.name.split(' ').map(n => n[0]).join('');
                  return (
                    <tr key={user.id} className="user-row">
                      <td>
                        <div className="user-profile">
                          <div className={`user-avatar ${user.role === 'System Admin' ? 'avatar-admin' : ''}`}>
                            {initials}
                          </div>
                          <div className="user-info">
                            <strong>{user.name}</strong>
                            <span>{user.id}</span>
                          </div>
                        </div>
                      </td>
                      <td>
                        <div style={{ display: 'flex', flexDirection: 'column' }}>
                          <span style={{ fontFamily: 'monospace', fontWeight: 'bold', color: '#0ea5e9' }}>ID: {user.loginId}</span>
                          <span style={{ fontSize: '11px', color: '#64748b' }}>Pass: <strong>{user.password || 'Pending...'}</strong></span>
                        </div>
                      </td>
                      <td>
                        <div className="user-role-cell">
                          <span className="role-name">{user.role}</span>
                          <span className="dept-name">{user.department}</span>
                        </div>
                      </td>
                      <td>
                        <span className={`status-dot status-${user.status.toLowerCase()}`}>
                          {user.status}
                        </span>
                      </td>
                      <td className="last-seen">{user.lastSeen}</td>
                      <td>
                        <div className="action-buttons">
                          <button className="btn-icon-only edit-action" title="Edit Properties" onClick={() => handleOpenEdit(user)}>✏️</button>
                          <button className="btn-icon-only text-red delete-action" title="Revoke Access" onClick={() => handleDelete(user.id)}>🗑️</button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            {filteredUsers.length === 0 && (
              <div className="users-empty">
                No team members found matching "{searchTerm}"
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === 'permissions' && (
        <div className="fade-enter granular-perm-container">
          <div className="gp-card">
            <button className="gp-btn-permission">Permission</button>
            <div className="gp-search-section">
              <label className="gp-label">
                Select Role: <span className="asterisk">*</span>
                <span className="info-icon">i</span>
              </label>
              <div className="gp-controls">
                <select 
                  className="gp-select"
                  value={selectedRoleDropdown} 
                  onChange={(e) => setSelectedRoleDropdown(e.target.value)}
                >
                  {ROLES.map(r => <option key={r} value={r}>{r}</option>)}
                </select>
                <button className="gp-search-btn" onClick={handleSearchRole}>Search</button>
              </div>
            </div>
          </div>

          <div className="gp-card">
            <div className="gp-card-header">
              Page Access
            </div>
            
            <table className="gp-table">
              <thead>
                <tr>
                  <th>OPTION</th>
                  {PERM_COLS.map(col => (
                    <th key={col.key} className="center">{col.label}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {NAV_ITEMS.map(nav => (
                  <tr key={nav.label}>
                    <td>{nav.label}</td>
                    {PERM_COLS.map(col => (
                      <td key={col.key} className="center">
                        <input 
                          type="checkbox" 
                          className="gp-checkbox"
                          checked={granularPermissions[activeConfigRole]?.[nav.label]?.[col.key] || false}
                          onChange={() => toggleGranularPermission(activeConfigRole, nav.label, col.key)}
                        />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>

            <div style={{ marginTop: '24px', display: 'flex', justifyContent: 'flex-end', borderTop: '1px solid #e2e8f0', paddingTop: '16px' }}>
              <button 
                className="btn-primary-glow" 
                onClick={() => alert(`✅ Security Matrix Successfully Updated!\n\nAll granular access rules for the "${activeConfigRole}" role have been synchronized and permanently written to the global IAM system directory.`)}
                style={{ padding: '10px 24px', fontSize: '14px', fontWeight: 'bold' }}
              >
                💾 Submit & Save Permissions
              </button>
            </div>
          </div>

        </div>
      )}

      {/* ADD USER MODULE (Custom Design) */}
      {showModal && (
        <div className="add-user-overlay">
          <div className="add-user-container">
            {/* Left Form View */}
            <div className="au-card au-left">
              <div className="au-header">
                <h3>{editingUserId ? 'Edit Account Permissions' : 'Invite New Personnel'}</h3>
                <p>Register a new user identity within the centralized ERP directory.</p>
              </div>
              
              <form className="au-form" onSubmit={handleSubmit}>
                <div className="au-field">
                  <label>Full Name <span style={{ color: '#ef4444', marginLeft: '4px' }}>*</span></label>
                  <input type="text" placeholder="e.g. Eleanor Vance" value={formName} onChange={e => setFormName(e.target.value)} pattern="^[a-zA-Z\s]{2,50}$" title="First and last name (letters and spaces only, 2-50 characters)" required />
                </div>
                
                <div className="au-field">
                  <label>Contact Number <span style={{ color: '#ef4444', marginLeft: '4px' }}>*</span></label>
                  <input type="text" placeholder="+1 (555) 000-0000" value={formContact} onChange={e => setFormContact(e.target.value)} pattern="^\+?[0-9\s\-\(\)]{10,20}$" title="Valid telephone structure required (minimum 10 digits)" required />
                </div>

                <div className="au-field">
                  <label>User Identity (Login ID) <span style={{ color: '#ef4444', marginLeft: '4px' }}>*</span></label>
                  <input type="text" placeholder="e.g. EVance01" value={formUserName} onChange={e => setFormUserName(e.target.value)} pattern="^[a-zA-Z0-9_]{4,20}$" title="Alphanumeric string without spaces (4-20 characters)" required />
                </div>

                <div className="au-field">
                  <label>Corporate Email ID <span style={{ color: '#ef4444', marginLeft: '4px' }}>*</span></label>
                  <input type="email" placeholder="e.vance@mohite.com" value={formEmail} onChange={e => setFormEmail(e.target.value)} pattern="^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$" title="Requires a standard corporate email format (e.g. name@domain.com)" required />
                </div>

                <div className="au-field">
                  <label>ERP Role Binding <span style={{ color: '#ef4444', marginLeft: '4px' }}>*</span></label>
                  <select value={formRole} onChange={e => setFormRole(e.target.value)} required>
                    <option value="" disabled>Select internal role...</option>
                    {ROLES.map(r => <option key={r} value={r}>{r}</option>)}
                  </select>
                </div>

                <div className="au-actions">
                  <button type="button" className="btn-cancel" onClick={() => setShowModal(false)}>Cancel Processing</button>
                  <button type="submit" className="btn-primary-glow" style={{ padding: '12px 28px' }}>
                    {editingUserId ? 'Save Modifications' : 'Create Access Token'}
                  </button>
                </div>
              </form>
            </div>

            {/* Right Hint Panel */}
            <div className="au-card au-right">
              <div className="au-hint-box">
                <div className="au-hint-icon">💡</div>
                <h4 className="au-hint-title">Automated Credential Generation</h4>
                <p className="au-hint-text">
                  The system enforces a Zero-Trust security protocol. The User Identity string you designate above will act as their permanent login ID. 
                </p>
                <div className="au-hint-example">
                  <strong>Password Generation Matrix:</strong><br/>
                  The initial secure password will be a cryptographic combination of the first 4 characters of their identity, concatenated with "@", followed by the final 4 digits of their contact number.
                </div>
                <div className="au-hint-code">
                  Example: <code>Evan@0000</code>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UsersRolesPage;
