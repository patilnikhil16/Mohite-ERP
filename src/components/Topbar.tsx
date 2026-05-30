import React, { useState, useRef, useEffect } from 'react';
import { User } from './UsersRolesPage';
import './Topbar.css';

interface TopbarProps {
  onLogout: () => void;
  user?: User;
}

const Topbar: React.FC<TopbarProps> = ({ onLogout, user }) => {
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    };
    if (showDropdown) document.addEventListener('mousedown', handleClickOutside);
    else document.removeEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showDropdown]);

  return (
  <header className="topbar">
    <div>
      <div className="topbar__title">PCB Manufacturing Monitoring Dashboard</div>
      <div className="topbar__sub">Full UI Prototype · MEL Production Hub</div>
    </div>
    <div className="topbar__actions">
      <div className="topbar__avatar-wrapper" ref={dropdownRef}>
        <div 
          className="topbar__avatar"
          style={{ background: '#7c3aed', color: 'white', fontWeight: '800' }}
          onClick={() => setShowDropdown(!showDropdown)}
        >
          {user ? user.name.charAt(0).toUpperCase() : 'A'}
        </div>
        
        {showDropdown && (
          <div className="topbar__dropdown">
            <div className="topbar__dropdown-header">
              <div className="topbar__dropdown-name">{user ? user.name : 'System Admin'}</div>
              <div className="topbar__dropdown-role">{user ? user.role : 'Administrator'}</div>
            </div>
            <div className="topbar__dropdown-divider" />
            <button className="topbar__dropdown-item logout" onClick={onLogout}>
              🚪 Logout
            </button>
          </div>
        )}
      </div>
    </div>
  </header>
  );
};

export default Topbar;
