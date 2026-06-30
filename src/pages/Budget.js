import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import budgetService from '../services/budgetService';
import transactionService from '../services/transactionService';
import { COLORS, CATEGORY_COLORS } from '../utils/constants';
import { fmtCurrency } from '../utils/validators';

export default function Budget() {
  const [budgets, setBudgets] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ categoryId: '', monthlyLimit: '' });
  const [saving, setSaving] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const [budgetData, categoryData] = await Promise.all([
        budgetService.getAll(),
        transactionService.getCategories(),
      ]);
      setBudgets(budgetData);
      setCategories(categoryData.filter((c) => c.type === 'EXPENSE'));
    } catch (err) {
      setError('Could not load budgets. Make sure the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!form.categoryId || !form.monthlyLimit) return;
    setSaving(true);
    try {
      await budgetService.create({ categoryId: Number(form.categoryId), monthlyLimit: parseFloat(form.monthlyLimit) });
      setForm({ categoryId: '', monthlyLimit: '' });
      setShowForm(false);
      load();
    } catch (err) {
      alert(err.response?.data?.message || 'Could not create budget');
    } finally {
      setSaving(false);
    }
  };

  const inputStyle = {
    width: '100%', background: COLORS.surfaceHover, border: `1px solid ${COLORS.border}`,
    borderRadius: 8, padding: '10px 14px', color: COLORS.text, fontSize: 13, outline: 'none', boxSizing: 'border-box',
  };

  return (
    <div style={{ fontFamily: "'Inter', system-ui, sans-serif", background: COLORS.bg, minHeight: '100vh', display: 'flex' }}>
      <Sidebar />
      <main style={{ flex: 1, padding: '28px 32px', overflowY: 'auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 28 }}>
          <div>
            <h1 style={{ color: COLORS.text, fontSize: 22, fontWeight: 700, margin: '0 0 6px' }}>Budget Manager</h1>
            <div style={{ color: COLORS.muted, fontSize: 13 }}>Monthly limits and spending progress</div>
          </div>
          <button onClick={() => setShowForm((s) => !s)} style={{
            background: COLORS.accent, color: '#0B1628', border: 'none', borderRadius: 8,
            padding: '10px 18px', fontWeight: 700, fontSize: 13,
          }}>
            {showForm ? 'Cancel' : '+ New Budget'}
          </button>
        </div>

        {error && (
          <div style={{ background: COLORS.redDim, color: COLORS.red, padding: '12px 16px', borderRadius: 8, fontSize: 13, marginBottom: 20 }}>
            {error}
          </div>
        )}

        {showForm && (
          <form onSubmit={handleCreate} style={{
            background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 14,
            padding: 24, marginBottom: 24, display: 'flex', gap: 14, alignItems: 'flex-end', flexWrap: 'wrap',
          }}>
            <div style={{ flex: 1, minWidth: 160 }}>
              <label style={{ color: COLORS.muted, fontSize: 11, fontWeight: 500, textTransform: 'uppercase', marginBottom: 6, display: 'block' }}>Category</label>
              <select value={form.categoryId} onChange={(e) => setForm((f) => ({ ...f, categoryId: e.target.value }))} style={inputStyle}>
                <option value="">Select category</option>
                {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
            <div style={{ flex: 1, minWidth: 160 }}>
              <label style={{ color: COLORS.muted, fontSize: 11, fontWeight: 500, textTransform: 'uppercase', marginBottom: 6, display: 'block' }}>Monthly Limit (₹)</label>
              <input type="number" value={form.monthlyLimit} onChange={(e) => setForm((f) => ({ ...f, monthlyLimit: e.target.value }))} placeholder="3000" style={inputStyle} />
            </div>
            <button type="submit" disabled={saving} style={{
              background: COLORS.accent, color: '#0B1628', border: 'none', borderRadius: 8,
              padding: '10px 20px', fontWeight: 700, fontSize: 13, height: 40,
            }}>
              {saving ? 'Saving…' : 'Save Budget'}
            </button>
          </form>
        )}

        {loading ? (
          <div style={{ color: COLORS.muted, fontSize: 14 }}>Loading…</div>
        ) : budgets.length === 0 ? (
          <div style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: 40, textAlign: 'center', color: COLORS.muted, fontSize: 14 }}>
            No budgets set yet. Create one to start tracking spending limits.
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            {budgets.map((b, i) => {
              const pct = Math.min((b.spent / b.monthlyLimit) * 100, 100);
              const over = Number(b.spent) > Number(b.monthlyLimit);
              const color = CATEGORY_COLORS[i % CATEGORY_COLORS.length];
              return (
                <div key={b.id} style={{ background: COLORS.surface, border: `1px solid ${over ? COLORS.red : COLORS.border}`, borderRadius: 14, padding: '20px 24px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ width: 10, height: 10, borderRadius: '50%', background: color, display: 'inline-block' }} />
                      <span style={{ color: COLORS.text, fontWeight: 600, fontSize: 14 }}>{b.categoryName}</span>
                    </div>
                    {over && <span style={{ color: COLORS.red, fontSize: 11, fontWeight: 600 }}>OVER BUDGET</span>}
                  </div>
                  <div style={{ background: COLORS.surfaceHover, borderRadius: 6, height: 7, marginBottom: 12, overflow: 'hidden' }}>
                    <div style={{ width: `${pct}%`, height: '100%', background: over ? COLORS.red : color, borderRadius: 6, transition: 'width 0.8s ease' }} />
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
                    <span style={{ color: COLORS.muted }}>Spent: <span style={{ color: over ? COLORS.red : COLORS.text, fontWeight: 600 }}>{fmtCurrency(b.spent)}</span></span>
                    <span style={{ color: COLORS.muted }}>Limit: <span style={{ color: COLORS.text, fontWeight: 600 }}>{fmtCurrency(b.monthlyLimit)}</span></span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
