import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import { validateRegisterForm } from '../utils/validators';
import { COLORS } from '../utils/constants';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [loading, setLoading] = useState(false);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');
    const validationErrors = validateRegisterForm(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setLoading(true);
    try {
      await register(form.name, form.email, form.password);
      navigate('/dashboard');
    } catch (err) {
      setApiError(err.response?.data?.message || 'Could not create account. Try again.');
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = (hasError) => ({
    width: '100%', background: COLORS.surfaceHover,
    border: `1px solid ${hasError ? COLORS.red : COLORS.border}`,
    borderRadius: 8, padding: '12px 14px', color: COLORS.text, fontSize: 14,
    outline: 'none', boxSizing: 'border-box',
  });
  const labelStyle = { color: COLORS.muted, fontSize: 12, fontWeight: 500, letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: 6, display: 'block' };

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: COLORS.bg, padding: 20,
    }}>
      <div style={{ width: '100%', maxWidth: 400 }}>
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{
            width: 48, height: 48, borderRadius: 12, background: COLORS.accent,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 22, fontWeight: 700, margin: '0 auto 16px', color: '#0B1628',
          }}>₹</div>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: COLORS.text, marginBottom: 6 }}>Create your account</h1>
          <div style={{ color: COLORS.muted, fontSize: 13 }}>Start tracking your finances today</div>
        </div>

        <form onSubmit={handleSubmit} style={{
          background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 16, padding: 32,
        }}>
          {apiError && (
            <div style={{ background: COLORS.redDim, color: COLORS.red, padding: '10px 14px', borderRadius: 8, fontSize: 13, marginBottom: 18 }}>
              {apiError}
            </div>
          )}

          <div style={{ marginBottom: 18 }}>
            <label style={labelStyle}>Full Name</label>
            <input value={form.name} onChange={(e) => set('name', e.target.value)}
              placeholder="Enter your full name" style={inputStyle(errors.name)} />
            {errors.name && <div style={{ color: COLORS.red, fontSize: 12, marginTop: 5 }}>{errors.name}</div>}
          </div>

          <div style={{ marginBottom: 18 }}>
            <label style={labelStyle}>Email</label>
            <input type="email" value={form.email} onChange={(e) => set('email', e.target.value)}
              placeholder="Enter your email" style={inputStyle(errors.email)} />
            {errors.email && <div style={{ color: COLORS.red, fontSize: 12, marginTop: 5 }}>{errors.email}</div>}
          </div>

          <div style={{ marginBottom: 24 }}>
            <label style={labelStyle}>Password</label>
            <input type="password" value={form.password} onChange={(e) => set('password', e.target.value)}
              placeholder="At least 6 characters" style={inputStyle(errors.password)} />
            {errors.password && <div style={{ color: COLORS.red, fontSize: 12, marginTop: 5 }}>{errors.password}</div>}
          </div>

          <button type="submit" disabled={loading} style={{
            width: '100%', padding: '13px 0', background: COLORS.accent, border: 'none',
            borderRadius: 9, color: '#0B1628', fontWeight: 700, fontSize: 15,
            opacity: loading ? 0.7 : 1,
          }}>
            {loading ? 'Creating account…' : 'Create Account'}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: 20, color: COLORS.muted, fontSize: 13 }}>
          Already have an account?{' '}
          <Link to="/login" style={{ color: COLORS.accent, fontWeight: 600 }}>Log in</Link>
        </div>
      </div>
    </div>
  );
}
