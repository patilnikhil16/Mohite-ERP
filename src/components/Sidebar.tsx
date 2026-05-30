import React from 'react';
import './Sidebar.css';
import { NAV_ITEMS } from '../data';
import { User } from './UsersRolesPage';

interface SidebarProps {
  activeNav: string;
  onNavChange: (label: string) => void;
  user: User;
}

const Sidebar: React.FC<SidebarProps> = ({ activeNav, onNavChange, user }) => {
  return (
    <aside className="sidebar">
      <div className="sidebar__logo">
        <div className="sidebar__logo-icon">M</div>
        <div>
          <div className="sidebar__logo-name">MEL</div>
          <div className="sidebar__logo-sub">Production Hub</div>
        </div>
      </div>
      <nav className="sidebar__nav">
        {NAV_ITEMS.filter(item => {
          // CTO Optimization: Scalable Role-Based Access Control Matrix
          const rolePrivileges: Record<string, string[]> = {
            'System Admin': ['ALL'],
            'Admin': ['ALL'],
            'Production Admin': ['Dashboard', 'Production Planning', 'Production', 'Inventory', 'Dispatch', 'Quality Control', 'BOM Manager'],
            'Store Manager': ['Dashboard', 'Inventory', 'BOM Manager', 'Dispatch'],
            'Quality Inspector': ['Dashboard', 'Quality Control'],
          };

          const userLevel = rolePrivileges[user.role] || ['Dashboard', 'Production']; // Fallback
          
          if (userLevel.includes('ALL') || userLevel.includes(item.label)) {
            return true;
          }
          return false;
        }).map((item) => (
          <button
            key={item.label}
            className={`sidebar__navbtn${activeNav === item.label ? ' sidebar__navbtn--active' : ''}`}
            onClick={() => onNavChange(item.label)}
          >
            <span className="sidebar__navbtn-icon">{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
