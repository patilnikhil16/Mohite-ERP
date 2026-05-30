import React, { useState, Suspense, lazy } from 'react';
import './Dashboard.css';
import './Card.css';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import StatCards from './StatCards';
import ProductionChart from './ProductionChart';
import OrderStatus from './OrderStatus';
import AlertsPanel from './AlertsPanel';
import MachineTable from './MachineTable';
import { User } from './UsersRolesPage';

// CTO Level Optimization: Code-split heavy modules to reduce initial bundle size (Lazy Loading)
const WorkOrders = lazy(() => import('./WorkOrders'));
const ProductionWorkflow = lazy(() => import('./ProductionWorkflow'));
const InventoryPage = lazy(() => import('./InventoryPage'));
const MarketingPage = lazy(() => import('./MarketingPage'));
const QualityControlPage = lazy(() => import('./QualityControlPage'));
const DispatchPage = lazy(() => import('./DispatchPage'));
const AccountsPage = lazy(() => import('./AccountsPage'));
const BomPage = lazy(() => import('./BomPage'));
const UsersRolesPage = lazy(() => import('./UsersRolesPage'));

// Modern sleek loader for Suspense fallback
const ModuleLoader = () => (
  <div className="cto-module-loader">
    <div className="spinner"></div>
    <p>Loading module...</p>
  </div>
);

interface DashboardProps {
  onLogout: () => void;
  user: User;
}

const Dashboard: React.FC<DashboardProps> = ({ onLogout, user }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeNav, setActiveNav] = useState('Dashboard');

  return (
    <div className="dashboard">
      <Sidebar 
        activeNav={activeNav} 
        onNavChange={setActiveNav} 
        user={user}
      />
      <div className="dashboard__main">
        <Topbar onLogout={onLogout} user={user} />
        <div className="dashboard__content">
          {activeNav === 'Dashboard' && (
            <>
              <StatCards />
              <div className="dashboard__mid-row">
                <ProductionChart />
                <OrderStatus />
              </div>
              <div className="dashboard__bot-row">
                <MachineTable />
                <AlertsPanel />
              </div>
            </>
          )}

          <Suspense fallback={<ModuleLoader />}>
            {activeNav === 'Production Planning' && <WorkOrders />}
            {activeNav === 'Production' && <ProductionWorkflow user={user} />}
            {activeNav === 'Inventory' && <InventoryPage />}
            {activeNav === 'Marketing' && <MarketingPage />}
            {activeNav === 'Quality Control' && <QualityControlPage />}
            {activeNav === 'Dispatch' && <DispatchPage />}
            {activeNav === 'Accounts' && <AccountsPage />}
            {activeNav === 'BOM Manager' && <BomPage />}
            {activeNav === 'Users & Roles' && <UsersRolesPage />}
          </Suspense>

          {(activeNav !== 'Dashboard' && activeNav !== 'Accounts' && activeNav !== 'BOM Manager' && activeNav !== 'Quality Control' && activeNav !== 'Dispatch' && activeNav !== 'Marketing' && activeNav !== 'Production Planning' && activeNav !== 'Production' && activeNav !== 'Inventory' && activeNav !== 'Users & Roles') && (
            <div className="generic-page card">
              <h2 style={{ fontFamily: 'var(--ff1)', color: 'var(--t1)', marginBottom: '16px' }}>{activeNav} Module</h2>
              <p style={{ color: 'var(--t3)' }}>This dedicated workflow step is successfully registered in the ERP structure, and its UI module is currently pending full development.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
