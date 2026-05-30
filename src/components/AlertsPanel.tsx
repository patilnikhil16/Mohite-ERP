import React from 'react';
import './AlertsPanel.css';
import { ALERTS } from '../data';
import { AlertType } from '../types';

const ICONS: Record<AlertType, string> = {
  error:   '⛔',
  warning: '⚠️',
  info:    '🔵',
};

const AlertsPanel: React.FC = () => (
  <div className="card">
    <div className="card__header">
      <span className="card__title">Alerts</span>
      <button className="btn-link">View All →</button>
    </div>
    <div className="alerts-panel">
      {ALERTS.map((a, i) => (
        <div
          key={a.id}
          className={`alerts-panel__item alerts-panel__item--${a.type}`}
          style={{ animationDelay: `${i * 0.08}s` }}
        >
          <span className="alerts-panel__icon">{ICONS[a.type]}</span>
          <div>
            <div className="alerts-panel__message">{a.message}</div>
            <div className="alerts-panel__time">{a.time}</div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default AlertsPanel;
