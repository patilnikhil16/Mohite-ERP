import React, { useEffect, useRef, useState } from 'react';
import './ProductionChart.css';
import { PRODUCTION_DATA } from '../data';

const ProductionChart: React.FC = () => {
  const [animated, setAnimated] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const max = Math.max(...PRODUCTION_DATA.map(d => d.val));

  useEffect(() => {
    const t = setTimeout(() => setAnimated(true), 150);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="card" ref={ref}>
      <div className="card__header">
        <span className="card__title">Production Status</span>
        <button className="btn-sm">🔄 Refresh</button>
      </div>
      <div className="bar-chart">
        {PRODUCTION_DATA.map((d, i) => (
          <div className="bar-chart__col" key={d.stage}>
            <div
              className="bar-chart__fill"
              style={{ height: animated ? `${(d.val / max) * 76}px` : '0px' }}
            />
            <span className="bar-chart__label">{d.stage}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductionChart;
