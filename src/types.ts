export type MachineStatus = 'Running' | 'Idle' | 'Down';
export type AlertType = 'error' | 'warning' | 'info';

export interface Machine {
  id: string;
  name: string;
  status: MachineStatus;
  utilization: number;
  operator: string;
  issues: number;
}

export interface AlertItem {
  id: string;
  message: string;
  type: AlertType;
  time: string;
}

export interface OrderStat {
  label: string;
  value: number;
  color: string;
}

export interface ProductionItem {
  stage: string;
  val: number;
}

export interface NavItem {
  label: string;
  icon: string;
}

export interface StatCard {
  icon: string;
  label: string;
  value: number;
  accent?: 'red' | 'green' | 'amber';
}
