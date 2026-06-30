import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import Sidebar from '../components/Sidebar';
import reportService from '../services/reportService';
import { COLORS } from '../utils/constants';
import { fmtCurrency } from '../utils/validators';

export default function Reports() {
  const [monthly, setMonthly] = useState(null);
  const [yearly, setYearly] = useState(null);
  const [categoryReport, setCategoryReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const now = new Date();
        const [m, y, c] = await Promise.all([
          reportService.getMonthly(now.getFullYear(), now.getMonth() + 1),
          reportService.getYearly(now.getFullYear()),
          reportService.getByCategory(),
        ]);
        setMonthly(m);
        setYearly(y);
        setCategoryReport(c);
      } catch (err) {
        setError('Could not load reports. Make sure the backend is running.');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const barData = yearly
    ? Object.keys({ ...yearly.monthlyIncome, ...yearly.monthlyExpense })
        .map(Number).sort((a, b) => a - b)
        .map((m) => ({
          month: new Date(2024, m - 1).toLocaleString('en', { month: 'short' }),
          income: yearly.monthlyIncome[m] || 0,
          expense: yearly.monthlyExpense[m] || 0,
        }))
    : [];

  const downloadCSV = () => {
    if (!categoryReport) return;
    let csv = 'Category,Amount\n';
    Object.entries(categoryReport).forEach(([cat, amt]) => {
      csv += `${cat},${amt}\n`;
    });
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'expense-report.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div style={{ fontFamily: "'Inter', system-ui, sans-serif", background: COLORS.bg, minHeight: '100vh', display: 'flex' }}>
      <Sidebar />
      <main style={{ flex: 1, padding: '28px 32px', overflowY: 'auto' }}>
        <h1 style={{ color: COLORS.text, fontSize: 22, fontWeight: 700, margin: '0 0 6px' }}>Reports</h1>
        <div style={{ color: COLORS.muted, fontSize: 13, marginBottom: 28 }}>Analyse and export your financial data</div>

        {error && (
          <div style={{ background: COLORS.redDim, color: COLORS.red, padding: '12px 16px', borderRadius: 8, fontSize: 13, marginBottom: 20 }}>
            {error}
          </div>
        )}

        {loading ? (
          <div style={{ color: COLORS.muted, fontSize: 14 }}>Loading…</div>
        ) : (
          <>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16, marginBottom: 28 }}>
              <div style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: 24 }}>
                <div style={{ fontSize: 28, marginBottom: 12 }}>📅</div>
                <div style={{ color: COLORS.text, fontWeight: 600, fontSize: 15, marginBottom: 4 }}>Monthly Report</div>
                <div style={{ color: COLORS.muted, fontSize: 12, marginBottom: 4 }}>
                  Income: <span style={{ color: COLORS.accent }}>{fmtCurrency(monthly?.totalIncome)}</span>
                </div>
                <div style={{ color: COLORS.muted, fontSize: 12, marginBottom: 16 }}>
                  Expense: <span style={{ color: COLORS.amber }}>{fmtCurrency(monthly?.totalExpense)}</span>
                </div>
                <div style={{ color: COLORS.muted, fontSize: 12 }}>{monthly?.transactionCount || 0} transactions this month</div>
              </div>

              <div style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: 24 }}>
                <div style={{ fontSize: 28, marginBottom: 12 }}>📊</div>
                <div style={{ color: COLORS.text, fontWeight: 600, fontSize: 15, marginBottom: 4 }}>Category Report</div>
                <div style={{ color: COLORS.muted, fontSize: 12, marginBottom: 16 }}>
                  {categoryReport ? Object.keys(categoryReport).length : 0} categories with activity
                </div>
                <button onClick={downloadCSV} style={{ padding: '8px 16px', background: COLORS.accentDim, color: COLORS.accent, border: 'none', borderRadius: 7, fontSize: 12, fontWeight: 600 }}>
                  Download CSV
                </button>
              </div>

              <div style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: 24 }}>
                <div style={{ fontSize: 28, marginBottom: 12 }}>📈</div>
                <div style={{ color: COLORS.text, fontWeight: 600, fontSize: 15, marginBottom: 4 }}>Yearly Report</div>
                <div style={{ color: COLORS.muted, fontSize: 12, marginBottom: 16 }}>{yearly?.year} full-year summary</div>
                <button onClick={() => window.print()} style={{ padding: '8px 16px', background: COLORS.accentDim, color: COLORS.accent, border: 'none', borderRadius: 7, fontSize: 12, fontWeight: 600 }}>
                  Print / Save PDF
                </button>
              </div>
            </div>

            <div style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: 24 }}>
              <div style={{ color: COLORS.text, fontWeight: 600, fontSize: 14, marginBottom: 20 }}>{yearly?.year} Trend</div>
              {barData.length > 0 ? (
                <ResponsiveContainer width="100%" height={260}>
                  <BarChart data={barData} barCategoryGap="30%">
                    <XAxis dataKey="month" tick={{ fill: COLORS.muted, fontSize: 12 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: COLORS.muted, fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${v / 1000}k`} />
                    <Tooltip formatter={(v) => fmtCurrency(v)} contentStyle={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 8, fontSize: 13 }} />
                    <Legend wrapperStyle={{ color: COLORS.muted, fontSize: 12 }} />
                    <Bar dataKey="income" name="Income" fill={COLORS.blue} radius={[4, 4, 0, 0]} />
                    <Bar dataKey="expense" name="Expense" fill={COLORS.amber} radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div style={{ color: COLORS.muted, fontSize: 13, padding: 40, textAlign: 'center' }}>No data yet this year</div>
              )}
            </div>
          </>
        )}
      </main>
    </div>
  );
}
