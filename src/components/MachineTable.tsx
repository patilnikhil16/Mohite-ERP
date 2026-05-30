import React from 'react';
import './MachineTable.css';
import { MACHINES } from '../data';
import { MachineStatus } from '../types';

const BADGE: Record<MachineStatus, string> = {
  Running: 'badge badge--run',
  Idle:    'badge badge--idle',
  Down:    'badge badge--down',
};

const MachineTable: React.FC = () => (
  <div className="card">
    <div className="card__header">
      <span className="card__title">Machine Utilization</span>
      <button className="btn-sm">⚙️ Filter</button>
    </div>
    <table className="machine-table">
      <thead>
        <tr>
          <th>Machine ↕</th>
          <th>Status ↕</th>
          <th>Utilization ↕</th>
          <th>Operator</th>
          <th>Issues</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        {MACHINES.map((m) => (
          <tr key={m.id}>
            <td><span className="machine-table__name">{m.name}</span></td>
            <td><span className={BADGE[m.status]}>{m.status}</span></td>
            <td>
              <div className="machine-table__util">
                <div className="machine-table__util-bg">
                  <div
                    className={`machine-table__util-fill${m.status === 'Down' ? ' machine-table__util-fill--danger' : ''}`}
                    style={{ width: `${m.utilization}%` }}
                  />
                </div>
                <span className="machine-table__util-pct">{m.utilization}%</span>
              </div>
            </td>
            <td className="machine-table__operator">{m.operator}</td>
            <td>
              {m.issues > 0
                ? <span className="machine-table__issue-badge">{m.issues}</span>
                : <span className="machine-table__no-issue">—</span>}
            </td>
            <td><span className="machine-table__arrow">›</span></td>
          </tr>
        ))}
      </tbody>
    </table>
    <div className="machine-table__footer">Remarks</div>
  </div>
);

export default MachineTable;
