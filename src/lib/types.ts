import type { TaxRule } from './taxRules';

export interface Expense {
    id: string;
    date: string;
    description: string;
    amount: number;
    category: string;
    deductible: boolean;
    notes?: string;
    ruleApplied?: TaxRule;
}

export interface SummaryStats {
    totalExpenses: number;
    totalDeductible: number;
    potentialSavings: number; // Est. 25% tax bracket for now
    categoryBreakdown: { name: string; value: number }[];
}
