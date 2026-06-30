import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import { COLORS } from '../utils/constants';

const NAV = [
  { to: '/dashboard', label: 'Dashboard', icon: '⊞' },
  { to: '/transactions', label: 'Transactions', icon: '⇄' },
  { to: '/budget', label: 'Budget', icon: '◎' },
  { to: '/reports', label: 'Reports', icon: '▦' },
  { to: '/add-transaction', label: 'Add Transaction', icon: '＋' },
  { to: '/profile', label: 'Profile', icon: '◉' },
];

export default function Sidebar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const initial = (user?.name || 'U').charAt(0).toUpperCase();

  return (
    <aside style={{
      width: 220, background: COLORS.surface, borderRight: `1px solid ${COLORS.border}`,
      display: 'flex', flexDirection: 'column', padding: '28px 0', flexShrink: 0,
    }}>
      <div style={{ padding: '0 24px 32px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 32, height: 32, borderRadius: 8, background: COLORS.accent, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, fontWeight: 700 }}>₹</div>
          <div>
            <div style={{ color: COLORS.white, fontWeight: 700, fontSize: 15, lineHeight: 1 }}>MoneyMate</div>
            <div style={{ color: COLORS.muted, fontSize: 11 }}>Personal Finance</div>
          </div>
        </div>
      </div>

      <nav style={{ flex: 1 }}>
        {NAV.map((n) => (
          <NavLink
            key={n.to}
            to={n.to}
            style={({ isActive }) => ({
              display: 'flex', alignItems: 'center', gap: 12,
              width: '100%', padding: '11px 24px',
              background: isActive ? COLORS.accentDim : 'transparent',
              borderLeft: isActive ? `3px solid ${COLORS.accent}` : '3px solid transparent',
              color: isActive ? COLORS.accent : COLORS.muted,
              fontWeight: isActive ? 600 : 400,
              fontSize: 14,
            })}
          >
            <span style={{ fontSize: 16 }}>{n.icon}</span>
            {n.label}
          </NavLink>
        ))}
      </nav>

      <div style={{ padding: '16px 24px', borderTop: `1px solid ${COLORS.border}` }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
          <div style={{
            width: 34, height: 34, borderRadius: '50%',
            background: 'linear-gradient(135deg,#7B8FF5,#00C896)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#fff', fontWeight: 700, fontSize: 14,
          }}>{initial}</div>
          <div style={{ overflow: 'hidden' }}>
            <div style={{ color: COLORS.text, fontSize: 13, fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user?.name}</div>
            <div style={{ color: COLORS.muted, fontSize: 11, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user?.email}</div>
          </div>
        </div>
        <button onClick={handleLogout} style={{
          width: '100%', padding: '9px 0', background: COLORS.redDim, color: COLORS.red,
          border: 'none', borderRadius: 8, fontSize: 13, fontWeight: 600,
        }}>
          Log out
        </button>
      </div>
    </aside>
  );
}
