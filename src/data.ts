import { Machine, AlertItem, OrderStat, ProductionItem, NavItem, StatCard } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Dashboard',           icon: '⊞' },
  { label: 'Marketing',           icon: '📈' },
  { label: 'Production Planning', icon: '📋' },
  { label: 'BOM Manager',         icon: '📝' },
  { label: 'Inventory',           icon: '📦' },
  { label: 'Production',          icon: '⚙️' },
  { label: 'Quality Control',     icon: '🔍' },
  { label: 'Dispatch',            icon: '🚚' },
  { label: 'Accounts',            icon: '💰' },
  { label: 'Users & Roles',       icon: '👥' },
];

export const STAT_CARDS: StatCard[] = [
  { icon: '📋', label: 'Total Orders',       value: 30 },
  { icon: '⚙️', label: 'In Production',      value: 12  },
  { icon: '🔍', label: 'In QC',              value: 6  },
  { icon: '⏰', label: 'Delayed',            value: 0,  accent: 'red'   },
  { icon: '🚚', label: 'Ready for Dispatch', value: 8, accent: 'green' },
  { icon: '🔄', label: 'Rework',             value: 0,  accent: 'amber' },
];

export const PRODUCTION_DATA: ProductionItem[] = [
  { stage: 'Drilling', val: 78 },
  { stage: 'Plating',  val: 45 },
  { stage: 'Etching',  val: 60 },
  { stage: 'Masking',  val: 30 },
  { stage: 'Routing',  val: 55 },
  { stage: 'Testing',  val: 40 },
];

export const ORDER_STATS: OrderStat[] = [
  { label: 'On Time', value: 24, color: '#3b82f6' },
  { label: 'Delayed', value: 2, color: '#f59e0b' },
  { label: 'Urgent',  value: 4, color: '#ef4444' },
];

export const MACHINES: Machine[] = [
  { id: 'cnc-01',     name: 'CNC-01',     status: 'Running', utilization: 85, operator: 'Ravi',   issues: 0 },
  { id: 'plating-02', name: 'Plating-02', status: 'Idle',    utilization: 40, operator: 'No Job', issues: 0 },
  { id: 'router-01',  name: 'Router-01',  status: 'Down',    utilization: 0,  operator: '—',      issues: 3 },
  { id: 'router-02',  name: 'Router-02',  status: 'Running', utilization: 72, operator: 'Akash',  issues: 1 },
];

export const ALERTS: AlertItem[] = [
  { id: 'a1', message: '🔴 HIGH PRIORITY JOB-001 Delayed at: CNC Milling',  type: 'error',   time: '5 min ago'  },
  { id: 'a2', message: 'Haas VM-3 Maintenance Due (Spindle Check)',          type: 'warning', time: '12 min ago' },
  { id: 'a3', message: 'JOB-004 Failed QC: Dimensional Tolerance exceeded',  type: 'error',   time: '20 min ago' },
  { id: 'a4', message: 'Welding Bay Exhaust System Maintenance Due',         type: 'warning', time: '25 min ago' },
  { id: 'a5', message: 'Low Stock: 6061 Aluminum Block (12x12)',             type: 'info',    time: '30 min ago' },
];
