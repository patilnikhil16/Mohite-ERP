import React from 'react';
import './StatCards.css';
import { STAT_CARDS } from '../data';

const StatCards: React.FC = () => (
  <div className="stat-row">
    {STAT_CARDS.map((card, i) => (
      <div
        key={card.label}
        className={`stat-card${card.accent ? ` stat-card--${card.accent}` : ''}`}
        style={{ animationDelay: `${0.04 + i * 0.05}s` }}
      >
        <span className="stat-card__icon">{card.icon}</span>
        <div>
          <div className="stat-card__value">{card.value}</div>
          <div className="stat-card__label">{card.label}</div>
        </div>
      </div>
    ))}
  </div>
);

export default StatCards;
