import React, { useState, useEffect } from 'react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import Sidebar from '../components/Sidebar';
import StatCard from '../components/StatCard';
import TransactionTable from '../components/TransactionTable';
import transactionService from '../services/transactionService';
import reportService from '../services/reportService';
import { COLORS, CATEGORY_COLORS } from '../utils/constants';
import { fmtCurrency } from '../utils/validators';

export default function Dashboard() {
  const [summary, setSummary] = useState(null);
  const [yearly, setYearly] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const [summaryData, yearlyData] = await Promise.all([
          transactionService.getDashboard(),
          reportService.getYearly(new Date().getFullYear()),
        ]);
        setSummary(summaryData);
        setYearly(yearlyData);
      } catch (err) {
        setError('Could not load dashboard data. Make sure the backend is running.');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const pieData = summary
    ? Object.entries(summary.expenseByCategory || {}).map(([name, value], i) => ({
        name, value, color: CATEGORY_COLORS[i % CATEGORY_COLORS.length],
      }))
    : [];

  const barData = yearly
    ? Object.keys({ ...yearly.monthlyIncome, ...yearly.monthlyExpense })
        .map(Number).sort((a, b) => a - b)
        .map((m) => ({
          month: new Date(2024, m - 1).toLocaleString('en', { month: 'short' }),
          income: yearly.monthlyIncome[m] || 0,
          expense: yearly.monthlyExpense[m] || 0,
        }))
    : [];

  const savingsRate = summary && summary.totalIncome > 0
    ? Math.round((summary.balance / summary.totalIncome) * 100)
    : 0;

  return (
    <div style={{ fontFamily: "'Inter', system-ui, sans-serif", background: COLORS.bg, minHeight: '100vh', display: 'flex' }}>
      <Sidebar />
      <main style={{ flex: 1, padding: '28px 32px', overflowY: 'auto' }}>
        <div style={{ marginBottom: 28 }}>
          <h1 style={{ color: COLORS.text, fontSize: 22, fontWeight: 700, margin: 0 }}>Dashboard</h1>
          <div style={{ color: COLORS.muted, fontSize: 13, marginTop: 4 }}>Your financial overview</div>
        </div>

        {error && (
          <div style={{ background: COLORS.redDim, color: COLORS.red, padding: '12px 16px', borderRadius: 8, fontSize: 13, marginBottom: 20 }}>
            {error}
          </div>
        )}

        {loading ? (
          <div style={{ color: COLORS.muted, fontSize: 14 }}>Loading…</div>
        ) : summary ? (
          <>
            <div style={{ display: 'flex', gap: 16, marginBottom: 28, flexWrap: 'wrap' }}>
              <StatCard label="Net Balance" value={summary.balance} accent={COLORS.accent} icon="◈" sub="Income − Expenses" />
              <StatCard label="Total Income" value={summary.totalIncome} accent={COLORS.blue} icon="↑" sub="All time" />
              <StatCard label="Total Expenses" value={summary.totalExpense} accent={COLORS.amber} icon="↓" sub="All time" />
              <StatCard label="Savings Rate" value={savingsRate} prefix="" accent={COLORS.accent} icon="%" sub={`${fmtCurrency(summary.balance)} saved`} />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: pieData.length ? '1fr 1.6fr' : '1fr', gap: 20, marginBottom: 28 }}>
              {pieData.length > 0 && (
                <div style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: 24 }}>
                  <div style={{ color: COLORS.text, fontWeight: 600, fontSize: 14, marginBottom: 20 }}>Expense by Category</div>
                  <ResponsiveContainer width="100%" height={200}>
                    <PieChart>
                      <Pie data={pieData} dataKey="value" innerRadius={55} outerRadius={85} paddingAngle={3}>
                        {pieData.map((e, i) => <Cell key={i} fill={e.color} />)}
                      </Pie>
                      <Tooltip formatter={(v) => fmtCurrency(v)} contentStyle={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 8, fontSize: 13 }} />
                    </PieChart>
                  </ResponsiveContainer>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px 14px', marginTop: 8 }}>
                    {pieData.map((d) => (
                      <div key={d.name} style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11, color: COLORS.muted }}>
                        <span style={{ width: 8, height: 8, borderRadius: '50%', background: d.color, display: 'inline-block' }} />
                        {d.name}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: 24 }}>
                <div style={{ color: COLORS.text, fontWeight: 600, fontSize: 14, marginBottom: 20 }}>Monthly Income vs Expense</div>
                {barData.length > 0 ? (
                  <ResponsiveContainer width="100%" height={220}>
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
            </div>

            <div style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: 24 }}>
              <div style={{ color: COLORS.text, fontWeight: 600, fontSize: 14, marginBottom: 18 }}>Recent Transactions</div>
              <TransactionTable transactions={summary.recentTransactions} compact />
            </div>
          </>
        ) : null}
      </main>
    </div>
  );
}
