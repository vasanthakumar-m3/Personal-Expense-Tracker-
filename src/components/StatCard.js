import React, { useState, useEffect, useRef } from 'react';
import { COLORS } from '../utils/constants';

function AnimatedNumber({ value, prefix = '₹' }) {
  const [display, setDisplay] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    let start = 0;
    const end = Number(value) || 0;
    if (start === end) { setDisplay(end); return; }
    const duration = 900;
    const step = end / (duration / 16);
    ref.current = setInterval(() => {
      start += step;
      if ((step > 0 && start >= end) || (step < 0 && start <= end)) {
        setDisplay(end);
        clearInterval(ref.current);
      } else {
        setDisplay(Math.round(start));
      }
    }, 16);
    return () => clearInterval(ref.current);
  }, [value]);

  return <span>{prefix}{Number(display).toLocaleString('en-IN')}</span>;
}

export default function StatCard({ label, value, accent, icon, sub, prefix = '₹' }) {
  return (
    <div style={{
      background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 14,
      padding: '22px 24px', flex: 1, minWidth: 180,
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <div style={{ color: COLORS.muted, fontSize: 12, fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 8 }}>{label}</div>
          <div style={{ color: accent, fontSize: 26, fontWeight: 700, fontVariantNumeric: 'tabular-nums', letterSpacing: '-0.02em' }}>
            <AnimatedNumber value={value} prefix={prefix} />
          </div>
          {sub && <div style={{ color: COLORS.muted, fontSize: 12, marginTop: 6 }}>{sub}</div>}
        </div>
        <div style={{ width: 40, height: 40, borderRadius: 10, background: `${accent}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>
          {icon}
        </div>
      </div>
    </div>
  );
}
