import React from 'react';
import type { Expense } from '../lib/types';
import { CheckCircle, XCircle, AlertCircle } from 'lucide-react';

interface ExpenseTableProps {
    expenses: Expense[];
}

export const ExpenseTable: React.FC<ExpenseTableProps> = ({ expenses }) => {
    return (
        <div className="glass-panel" style={{ overflowX: 'auto', padding: '1rem' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', color: 'var(--text-primary)' }}>
                <thead>
                    <tr style={{ borderBottom: '1px solid var(--glass-border)', textAlign: 'left' }}>
                        <th style={{ padding: '1rem' }}>Date</th>
                        <th style={{ padding: '1rem' }}>Description</th>
                        <th style={{ padding: '1rem' }}>Category</th>
                        <th style={{ padding: '1rem' }}>Amount</th>
                        <th style={{ padding: '1rem' }}>Deductible</th>
                        <th style={{ padding: '1rem' }}>Status</th>
                    </tr>
                </thead>
                <tbody>
                    {expenses.map((expense) => (
                        <tr key={expense.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                            <td style={{ padding: '1rem' }}>{expense.date}</td>
                            <td style={{ padding: '1rem' }}>{expense.description}</td>
                            <td style={{ padding: '1rem' }}>
                                <span style={{
                                    background: 'rgba(59, 130, 246, 0.2)',
                                    padding: '0.25rem 0.75rem',
                                    borderRadius: '1rem',
                                    fontSize: '0.85rem',
                                    color: '#93c5fd'
                                }}>
                                    {expense.category}
                                </span>
                            </td>
                            <td style={{ padding: '1rem', fontFamily: 'monospace', fontSize: '1.1rem' }}>
                                \${expense.amount.toFixed(2)}
                            </td>
                            <td style={{ padding: '1rem' }}>
                                {expense.deductible ? (
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--success-color)' }}>
                                        <CheckCircle size={16} /> Yes
                                    </div>
                                ) : (
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)' }}>
                                        <XCircle size={16} /> No
                                    </div>
                                )}
                            </td>
                            <td style={{ padding: '1rem' }}>
                                {expense.ruleApplied?.notes ? (
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--warning-color)', fontSize: '0.85rem' }}>
                                        <AlertCircle size={16} />
                                        {expense.ruleApplied.isExempt ? 'Sales Tax Exempt' : 'Review'}
                                    </div>
                                ) : (
                                    <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>-</span>
                                )}
                            </td>
                        </tr>
                    ))}
                    {expenses.length === 0 && (
                        <tr>
                            <td colSpan={6} style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                                No expenses loaded. Upload a file to get started.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
};
