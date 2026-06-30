import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import TransactionTable from '../components/TransactionTable';
import transactionService from '../services/transactionService';
import { COLORS } from '../utils/constants';

export default function Transactions() {
  const [transactions, setTransactions] = useState([]);
  const [filter, setFilter] = useState('ALL');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = async () => {
    setLoading(true);
    try {
      const data = await transactionService.getAll();
      setTransactions(data);
    } catch (err) {
      setError('Could not load transactions');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this transaction?')) return;
    try {
      await transactionService.delete(id);
      setTransactions((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      alert('Could not delete transaction');
    }
  };

  const filtered = transactions
    .filter((t) => filter === 'ALL' || t.type === filter)
    .filter((t) =>
      (t.description || '').toLowerCase().includes(search.toLowerCase()) ||
      (t.categoryName || '').toLowerCase().includes(search.toLowerCase())
    );

  return (
    <div style={{ fontFamily: "'Inter', system-ui, sans-serif", background: COLORS.bg, minHeight: '100vh', display: 'flex' }}>
      <Sidebar />
      <main style={{ flex: 1, padding: '28px 32px', overflowY: 'auto' }}>
        <h1 style={{ color: COLORS.text, fontSize: 22, fontWeight: 700, margin: '0 0 6px' }}>Transactions</h1>
        <div style={{ color: COLORS.muted, fontSize: 13, marginBottom: 24 }}>{filtered.length} entries found</div>

        {error && (
          <div style={{ background: COLORS.redDim, color: COLORS.red, padding: '12px 16px', borderRadius: 8, fontSize: 13, marginBottom: 20 }}>
            {error}
          </div>
        )}

        <div style={{ display: 'flex', gap: 12, marginBottom: 20, flexWrap: 'wrap' }}>
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search transactions…"
            style={{ flex: 1, minWidth: 200, background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 8, padding: '9px 14px', color: COLORS.text, fontSize: 13, outline: 'none' }} />
          <div style={{ display: 'flex', gap: 8 }}>
            {['ALL', 'INCOME', 'EXPENSE'].map((f) => (
              <button key={f} onClick={() => setFilter(f)} style={{
                padding: '9px 16px', borderRadius: 8, border: 'none',
                background: filter === f ? COLORS.accent : COLORS.surface,
                color: filter === f ? '#0B1628' : COLORS.muted,
                fontWeight: filter === f ? 700 : 400, fontSize: 13,
              }}>{f}</button>
            ))}
          </div>
        </div>

        <div style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 14, overflow: 'hidden' }}>
          {loading ? (
            <div style={{ padding: 40, textAlign: 'center', color: COLORS.muted, fontSize: 14 }}>Loading…</div>
          ) : (
            <TransactionTable transactions={filtered} onDelete={handleDelete} />
          )}
        </div>
      </main>
    </div>
  );
}
