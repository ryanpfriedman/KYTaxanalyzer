import React, { useState, useMemo } from 'react';
import { UploadArea } from './UploadArea';
import { ExpenseTable } from './ExpenseTable';
import type { Expense } from '../lib/types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { DollarSign, TrendingUp, PieChart, Save } from 'lucide-react';

import farmerImage from '../assets/farmer.jpg';

import * as XLSX from 'xlsx';

export const Dashboard: React.FC = () => {
    const [expenses, setExpenses] = useState<Expense[]>([]);

    // Derived State
    const totalExpenses = useMemo(() => expenses.reduce((sum, e) => sum + e.amount, 0), [expenses]);
    const totalDeductible = useMemo(() => expenses.filter(e => e.deductible).reduce((sum, e) => sum + e.amount, 0), [expenses]);
    const potentialSavings = totalDeductible * 0.25; // Estimate

    const chartData = useMemo(() => {
        const data: Record<string, number> = {};
        expenses.forEach(e => {
            if (!data[e.category]) data[e.category] = 0;
            data[e.category] += e.amount;
        });
        return Object.entries(data).map(([name, value]) => ({ name, value }));
    }, [expenses]);

    const downloadReport = () => {
        const worksheet = XLSX.utils.json_to_sheet(expenses.map(e => ({
            Date: e.date,
            Description: e.description,
            Category: e.category,
            Amount: e.amount,
            Deductible: e.deductible ? 'Yes' : 'No',
            Notes: e.notes || '',
            'Tax Rule': e.ruleApplied?.description || ''
        })));
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, "Expenses");
        XLSX.writeFile(workbook, "KY_Farm_Tax_Report.xlsx");
    };

    return (
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
            <header style={{ marginBottom: '3rem', textAlign: 'center' }}>
                <div className="glass-panel" style={{
                    marginBottom: '2rem',
                    height: '300px',
                    position: 'relative',
                    overflow: 'hidden',
                    borderRadius: '1rem'
                }}>
                    <img
                        src={farmerImage}
                        alt="Funny Farmer on Tractor"
                        style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 20%' }}
                    />
                </div>
                <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem', background: 'linear-gradient(to right, #fff, #94a3b8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                    KY Farm Tax Analyzer
                </h1>
                <p style={{ color: 'var(--text-secondary)' }}>
                    Analyze expenses, identify deductions, and maximize farm profitability.
                </p>
            </header>

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1rem' }}>
                <button onClick={downloadReport} className="btn-primary" disabled={expenses.length === 0} style={{ opacity: expenses.length === 0 ? 0.5 : 1 }}>
                    <Save size={18} /> Download Report
                </button>
            </div>

            {/* Summary Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
                <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ padding: '1rem', background: 'rgba(59, 130, 246, 0.2)', borderRadius: '50%', color: '#3b82f6' }}>
                        <DollarSign size={24} />
                    </div>
                    <div>
                        <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Total Expenses</p>
                        <h2 style={{ margin: 0, fontSize: '1.8rem' }}>\${totalExpenses.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</h2>
                    </div>
                </div>

                <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ padding: '1rem', background: 'rgba(16, 185, 129, 0.2)', borderRadius: '50%', color: '#10b981' }}>
                        <TrendingUp size={24} />
                    </div>
                    <div>
                        <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Deductible Amount</p>
                        <h2 style={{ margin: 0, fontSize: '1.8rem', color: 'var(--success-color)' }}>\${totalDeductible.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</h2>
                    </div>
                </div>

                <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ padding: '1rem', background: 'rgba(245, 158, 11, 0.2)', borderRadius: '50%', color: '#f59e0b' }}>
                        <Save size={24} />
                    </div>
                    <div>
                        <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Est. Tax Savings (25%)</p>
                        <h2 style={{ margin: 0, fontSize: '1.8rem', color: '#f59e0b' }}>\${potentialSavings.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</h2>
                    </div>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '2rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    <UploadArea onDataLoaded={(data) => setExpenses(prev => [...prev, ...data])} />
                    <ExpenseTable expenses={expenses} />
                </div>

                {/* Sidebar / Charts */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    <div className="glass-panel" style={{ padding: '1.5rem', minHeight: '300px' }}>
                        <h3 style={{ marginTop: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <PieChart size={20} /> Expense Breakdown
                        </h3>
                        <div style={{ height: '250px', width: '100%' }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={chartData} layout="vertical" margin={{ top: 5, right: 30, left: 40, bottom: 5 }}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" horizontal={false} />
                                    <XAxis type="number" hide />
                                    <YAxis dataKey="name" type="category" width={80} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                                    <Tooltip
                                        contentStyle={{ background: '#1e293b', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                                        cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                                    />
                                    <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                                        {chartData.map((_entry, index) => (
                                            <Cell key={index} fill={['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899'][index % 5]} />
                                        ))}
                                    </Bar>
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    <div className="glass-panel" style={{ padding: '1.5rem' }}>
                        <h3 style={{ marginTop: 0 }}>Active Tax Rules</h3>
                        <ul style={{ listStyle: 'none', padding: 0, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                            <li style={{ marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10b981' }}></span>
                                KY Ag Sales Tax Exemption (Feed/Seed)
                            </li>
                            <li style={{ marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#f59e0b' }}></span>
                                Section 179 Expensing (Equipment)
                            </li>
                            <li style={{ marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#3b82f6' }}></span>
                                Ky. Selling Farmer Tax Credit
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};
