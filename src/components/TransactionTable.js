import React from 'react';
import { COLORS } from '../utils/constants';
import { fmtCurrency } from '../utils/validators';

export default function TransactionTable({ transactions, onDelete, compact = false }) {
  if (!transactions || transactions.length === 0) {
    return (
      <div style={{ padding: 40, textAlign: 'center', color: COLORS.muted, fontSize: 14 }}>
        No transactions yet. Add your first one to get started.
      </div>
    );
  }

  return (
    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
      <thead style={compact ? undefined : { background: COLORS.surfaceHover }}>
        <tr>
          {['Description', 'Category', 'Date', 'Type', 'Amount', onDelete ? '' : null]
            .filter((h) => h !== null)
            .map((h, i) => (
              <th key={i} style={{
                color: COLORS.muted, fontSize: 11, fontWeight: 500, textAlign: 'left',
                padding: compact ? '0 0 12px' : '13px 18px',
                letterSpacing: '0.06em', textTransform: 'uppercase',
              }}>{h}</th>
            ))}
        </tr>
      </thead>
      <tbody>
        {transactions.map((t) => (
          <tr key={t.id} style={{ borderTop: `1px solid ${COLORS.border}` }}>
            <td style={{ padding: compact ? '12px 0' : '13px 18px', color: COLORS.text, fontSize: 13, fontWeight: 500 }}>{t.description}</td>
            <td style={{ padding: compact ? '12px 0' : '13px 18px' }}>
              <span style={{ background: COLORS.surfaceHover, color: COLORS.muted, fontSize: 11, padding: '3px 10px', borderRadius: 20 }}>
                {t.categoryName || '—'}
              </span>
            </td>
            <td style={{ padding: compact ? '12px 0' : '13px 18px', color: COLORS.muted, fontSize: 12 }}>{t.transactionDate}</td>
            <td style={{ padding: compact ? '12px 0' : '13px 18px' }}>
              <span style={{
                fontSize: 11, fontWeight: 600, padding: '3px 10px', borderRadius: 20,
                background: t.type === 'INCOME' ? COLORS.accentDim : COLORS.amberDim,
                color: t.type === 'INCOME' ? COLORS.accent : COLORS.amber,
              }}>{t.type}</span>
            </td>
            <td style={{
              padding: compact ? '12px 0' : '13px 18px',
              color: t.type === 'INCOME' ? COLORS.accent : COLORS.red,
              fontWeight: 700, fontSize: 14, fontVariantNumeric: 'tabular-nums',
            }}>
              {t.type === 'INCOME' ? '+' : '−'}{fmtCurrency(t.amount)}
            </td>
            {onDelete && (
              <td style={{ padding: compact ? '12px 0' : '13px 18px' }}>
                <button onClick={() => onDelete(t.id)} style={{
                  background: COLORS.redDim, color: COLORS.red, border: 'none',
                  borderRadius: 6, padding: '5px 11px', fontSize: 12, fontWeight: 600,
                }}>
                  Delete
                </button>
              </td>
            )}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
