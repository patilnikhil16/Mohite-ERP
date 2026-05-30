import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';
import './MohiteDashboard.css';

const CHART_DATA = [
  { month: 'Jan', machines: 4 },
  { month: 'Feb', machines: 6 },
  { month: 'Mar', machines: 5 },
  { month: 'Apr', machines: 8 },
  { month: 'May', machines: 7 },
  { month: 'Jun', machines: 9 },
];

const MohiteDashboard: React.FC = () => {
  return (
    <div className="mohite-body">
      {/* Sidebar */}
      <div className="mohite-sidebar">
        <img src="https://mohiteelectronics.in/wp-content/uploads/2025/09/logo.png" alt="Mohite Electronics Logo" />
        <ul>
          <li className="active">Dashboard</li>
          <li>Production</li>
          <li>Orders</li>
          <li>Inventory</li>
          <li>Dispatch</li>
          <li>Reports</li>
        </ul>
      </div>

      {/* Main Content Area */}
      <div className="mohite-main">
        {/* Navbar */}
        <div className="mohite-navbar">
          <h3>Manufacturing Control Panel</h3>
          
          <div className="mohite-user-profile">
            <div className="mohite-user-circle">NP</div>
            <div>
              <div style={{ fontWeight: 'bold' }}>Nikhil Patil</div>
              <div style={{ fontSize: '12px', color: 'gray' }}>Production Admin</div>
            </div>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="mohite-content">
          
          {/* KPI Cards */}
          <div className="mohite-kpi-row">
            <div className="mohite-card">
              <h4>Machines in Production</h4>
              <h2>18</h2>
            </div>
            <div className="mohite-card">
              <h4>Orders Pending</h4>
              <h2>12</h2>
            </div>
            <div className="mohite-card">
              <h4>Inventory Level</h4>
              <h2>78%</h2>
            </div>
            <div className="mohite-card">
              <h4>Ready for Dispatch</h4>
              <h2>5</h2>
            </div>
          </div>

          {/* Chart Section */}
          <div className="mohite-section">
            <h4>Monthly Production</h4>
            <div style={{ width: '100%', height: '300px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={CHART_DATA} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line 
                    type="monotone" 
                    dataKey="machines" 
                    name="Machines Built" 
                    stroke="#0f172a" 
                    strokeWidth={3} 
                    dot={{ r: 5, fill: '#0f172a' }} 
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Orders Table Section */}
          <div className="mohite-section">
            <h4>Active Orders</h4>
            <table className="mohite-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Machine</th>
                  <th>Client</th>
                  <th>Status</th>
                  <th>Delivery</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>ORD-101</td>
                  <td>CNC Drilling</td>
                  <td>ABC Circuits</td>
                  <td className="mohite-status-progress">In Progress</td>
                  <td>25-Mar-2026</td>
                </tr>
                <tr>
                  <td>ORD-102</td>
                  <td>PCB Etching Line</td>
                  <td>XYZ Electronics</td>
                  <td className="mohite-status-ready">Ready</td>
                  <td>10-Mar-2026</td>
                </tr>
                <tr>
                  <td>ORD-103</td>
                  <td>Dry Film Laminator</td>
                  <td>PQR Industries</td>
                  <td className="mohite-status-hold">On Hold</td>
                  <td>05-Apr-2026</td>
                </tr>
              </tbody>
            </table>
          </div>

        </div>
      </div>
    </div>
  );
};

export default MohiteDashboard;
