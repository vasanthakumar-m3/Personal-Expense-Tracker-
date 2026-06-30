import React from 'react';
import Sidebar from '../components/Sidebar';
import useAuth from '../hooks/useAuth';
import { COLORS } from '../utils/constants';

export default function Profile() {
  const { user } = useAuth();
  const initial = (user?.name || 'U').charAt(0).toUpperCase();

  return (
    <div style={{ fontFamily: "'Inter', system-ui, sans-serif", background: COLORS.bg, minHeight: '100vh', display: 'flex' }}>
      <Sidebar />
      <main style={{ flex: 1, padding: '28px 32px' }}>
        <h1 style={{ color: COLORS.text, fontSize: 22, fontWeight: 700, margin: '0 0 6px' }}>Profile</h1>
        <div style={{ color: COLORS.muted, fontSize: 13, marginBottom: 28 }}>Your account details</div>

        <div style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 16, padding: 32, maxWidth: 480 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 28 }}>
            <div style={{
              width: 64, height: 64, borderRadius: '50%',
              background: 'linear-gradient(135deg,#7B8FF5,#00C896)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: '#fff', fontWeight: 700, fontSize: 26,
            }}>{initial}</div>
            <div>
              <div style={{ color: COLORS.text, fontSize: 18, fontWeight: 700 }}>{user?.name}</div>
              <div style={{ color: COLORS.muted, fontSize: 13 }}>{user?.email}</div>
            </div>
          </div>

          <div style={{ borderTop: `1px solid ${COLORS.border}`, paddingTop: 20 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0' }}>
              <span style={{ color: COLORS.muted, fontSize: 13 }}>User ID</span>
              <span style={{ color: COLORS.text, fontSize: 13, fontWeight: 600 }}>#{user?.id}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0' }}>
              <span style={{ color: COLORS.muted, fontSize: 13 }}>Account Type</span>
              <span style={{ color: COLORS.accent, fontSize: 13, fontWeight: 600 }}>Free Plan</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
