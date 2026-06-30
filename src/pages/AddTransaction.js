import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import transactionService from '../services/transactionService';
import { validateTransactionForm } from '../utils/validators';
import { COLORS } from '../utils/constants';

const today = () => new Date().toISOString().split('T')[0];

export default function AddTransaction() {
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({ description: '', amount: '', type: 'EXPENSE', categoryId: '', transactionDate: today() });
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    transactionService.getCategories().then(setCategories).catch(() => {});
  }, []);

  const filteredCategories = categories.filter((c) => c.type === form.type);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const handleTypeChange = (type) => {
    setForm((f) => ({ ...f, type, categoryId: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');
    const validationErrors = validateTransactionForm(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setLoading(true);
    try {
      await transactionService.create({
        description: form.description,
        amount: parseFloat(form.amount),
        type: form.type,
        transactionDate: form.transactionDate,
        categoryId: Number(form.categoryId),
      });
      setForm({ description: '', amount: '', type: form.type, categoryId: '', transactionDate: today() });
      setSuccess(true);
      setTimeout(() => setSuccess(false), 2500);
    } catch (err) {
      setApiError(err.response?.data?.message || 'Could not save transaction');
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = (hasError) => ({
    width: '100%', background: COLORS.surfaceHover,
    border: `1px solid ${hasError ? COLORS.red : COLORS.border}`,
    borderRadius: 8, padding: '11px 14px', color: COLORS.text, fontSize: 14,
    outline: 'none', boxSizing: 'border-box',
  });
  const labelStyle = { color: COLORS.muted, fontSize: 12, fontWeight: 500, letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: 6, display: 'block' };

  return (
    <div style={{ fontFamily: "'Inter', system-ui, sans-serif", background: COLORS.bg, minHeight: '100vh', display: 'flex' }}>
      <Sidebar />
      <main style={{ flex: 1, padding: '28px 32px' }}>
        <h1 style={{ color: COLORS.text, fontSize: 22, fontWeight: 700, margin: '0 0 6px' }}>Add Transaction</h1>
        <div style={{ color: COLORS.muted, fontSize: 13, marginBottom: 28 }}>Record a new income or expense entry</div>

        <form onSubmit={handleSubmit} style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 16, padding: 32, maxWidth: 540 }}>
          {apiError && (
            <div style={{ background: COLORS.redDim, color: COLORS.red, padding: '10px 14px', borderRadius: 8, fontSize: 13, marginBottom: 18 }}>
              {apiError}
            </div>
          )}

          <div style={{ marginBottom: 24 }}>
            <label style={labelStyle}>Transaction Type</label>
            <div style={{ display: 'flex', gap: 10 }}>
              {['INCOME', 'EXPENSE'].map((t) => (
                <button type="button" key={t} onClick={() => handleTypeChange(t)} style={{
                  flex: 1, padding: '11px 0', borderRadius: 8, border: 'none',
                  fontWeight: 600, fontSize: 13,
                  background: form.type === t ? (t === 'INCOME' ? COLORS.accentDim : COLORS.amberDim) : COLORS.surfaceHover,
                  color: form.type === t ? (t === 'INCOME' ? COLORS.accent : COLORS.amber) : COLORS.muted,
                  outline: form.type === t ? `1.5px solid ${t === 'INCOME' ? COLORS.accent : COLORS.amber}` : '1.5px solid transparent',
                }}>{t === 'INCOME' ? '↑ Income' : '↓ Expense'}</button>
              ))}
            </div>
          </div>

          <div style={{ marginBottom: 20 }}>
            <label style={labelStyle}>Description</label>
            <input value={form.description} onChange={(e) => set('description', e.target.value)}
              placeholder="e.g. Zomato Order" style={inputStyle(errors.description)} />
            {errors.description && <div style={{ color: COLORS.red, fontSize: 12, marginTop: 5 }}>{errors.description}</div>}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 20 }}>
            <div>
              <label style={labelStyle}>Amount (₹)</label>
              <input type="number" step="0.01" value={form.amount} onChange={(e) => set('amount', e.target.value)}
                placeholder="0.00" style={inputStyle(errors.amount)} />
              {errors.amount && <div style={{ color: COLORS.red, fontSize: 12, marginTop: 5 }}>{errors.amount}</div>}
            </div>
            <div>
              <label style={labelStyle}>Date</label>
              <input type="date" value={form.transactionDate} onChange={(e) => set('transactionDate', e.target.value)} style={inputStyle(errors.transactionDate)} />
              {errors.transactionDate && <div style={{ color: COLORS.red, fontSize: 12, marginTop: 5 }}>{errors.transactionDate}</div>}
            </div>
          </div>

          <div style={{ marginBottom: 28 }}>
            <label style={labelStyle}>Category</label>
            <select value={form.categoryId} onChange={(e) => set('categoryId', e.target.value)} style={{ ...inputStyle(errors.categoryId), appearance: 'none' }}>
              <option value="">Select a category</option>
              {filteredCategories.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
            {errors.categoryId && <div style={{ color: COLORS.red, fontSize: 12, marginTop: 5 }}>{errors.categoryId}</div>}
          </div>

          <button type="submit" disabled={loading} style={{
            width: '100%', padding: '13px 0', background: COLORS.accent, border: 'none',
            borderRadius: 9, color: '#0B1628', fontWeight: 700, fontSize: 15,
            opacity: loading ? 0.7 : 1,
          }}>
            {loading ? 'Saving…' : 'Save Transaction'}
          </button>

          {success && (
            <div style={{ marginTop: 14, padding: '11px 16px', background: COLORS.accentDim, borderRadius: 8, color: COLORS.accent, fontSize: 13, fontWeight: 500, textAlign: 'center' }}>
              ✓ Transaction saved successfully
            </div>
          )}
        </form>
      </main>
    </div>
  );
}
