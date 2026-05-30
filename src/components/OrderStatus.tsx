import React, { useEffect, useState } from 'react';
import './OrderStatus.css';
import { ORDER_STATS } from '../data';

const R = 44, CX = 60, CY = 60, SW = 13;
const CIRC = 2 * Math.PI * R;

const OrderStatus: React.FC = () => {
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setAnimated(true), 200);
    return () => clearTimeout(t);
  }, []);

  let offset = 0;

  return (
    <div className="card">
      <div className="card__header">
        <span className="card__title">Order Status</span>
        <button className="btn-link">View All →</button>
      </div>
      <div className="order-status__body">
        {/* Donut */}
        <svg
          className="order-status__donut"
          width={120}
          height={120}
          viewBox="0 0 120 120"
        >
          {/* Track */}
          <circle
            cx={CX} cy={CY} r={R}
            fill="none" stroke="#f1f5f9" strokeWidth={SW}
          />
          {/* Arcs */}
          {ORDER_STATS.map((s) => {
            const dash = animated ? (s.value / 100) * CIRC : 0;
            const gap  = CIRC - dash;
            const dashOffset = -(offset / 100) * CIRC;
            offset += s.value;
            return (
              <circle
                key={s.label}
                cx={CX} cy={CY} r={R}
                fill="none"
                stroke={s.color}
                strokeWidth={SW}
                strokeDasharray={`${dash} ${gap}`}
                strokeDashoffset={dashOffset}
                style={{ transition: 'stroke-dasharray 0.7s ease' }}
              />
            );
          })}
          {/* Centre labels */}
          <text
            x={CX} y={CY - 6}
            textAnchor="middle"
            dominantBaseline="central"
            fontSize={16} fontWeight={800} fill="#0f172a"
            fontFamily="IBM Plex Sans, sans-serif"
            transform={`rotate(90, ${CX}, ${CY})`}
          >
            62%
          </text>
          <text
            x={CX} y={CY + 11}
            textAnchor="middle"
            dominantBaseline="central"
            fontSize={9} fill="#94a3b8"
            fontFamily="DM Sans, sans-serif"
            transform={`rotate(90, ${CX}, ${CY})`}
          >
            On Time
          </text>
        </svg>

        {/* Legend */}
        <div className="order-status__legend">
          {ORDER_STATS.map((s) => (
            <div className="order-status__legend-item" key={s.label}>
              <span className="order-status__dot" style={{ background: s.color }} />
              <span className="order-status__name">{s.label}</span>
              <span className="order-status__pct">{s.value}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default OrderStatus;
