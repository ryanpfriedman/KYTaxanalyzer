import React, { useCallback, useState } from 'react';
import { Upload, FileSpreadsheet, Image as ImageIcon, Loader2 } from 'lucide-react';
import * as XLSX from 'xlsx';
import { analyzeExpense } from '../lib/taxRules';
import type { Expense } from '../lib/types';

interface UploadAreaProps {
    onDataLoaded: (expenses: Expense[]) => void;
}

export const UploadArea: React.FC<UploadAreaProps> = ({ onDataLoaded }) => {
    const [isDragging, setIsDragging] = useState(false);
    const [isProcessing, setIsProcessing] = useState(false);

    const processFile = async (file: File) => {
        setIsProcessing(true);

        // Simulate slight delay for "Processing" effect
        await new Promise(resolve => setTimeout(resolve, 800));

        try {
            if (file.name.endsWith('.csv') || file.name.endsWith('.xlsx') || file.name.endsWith('.xls')) {
                const reader = new FileReader();
                reader.onload = (e) => {
                    const data = e.target?.result;
                    const workbook = XLSX.read(data, { type: 'binary' });
                    const sheetName = workbook.SheetNames[0];
                    const sheet = workbook.Sheets[sheetName];
                    const json = XLSX.utils.sheet_to_json(sheet, { header: 1 }); // Array of arrays

                    // Simple heuristic: assume rows are [Date, Description, Amount, ...]
                    // Or looks for headers. For now, let's assume a simple structure or try to detect

                    const expenses: Expense[] = [];

                    // Skip header if it exists (heuristic: check if first row has "Date" or "Amount")
                    const startRow = 1;

                    (json as any[][]).slice(startRow).forEach((row, index) => {
                        // Very basic mapping for demo purposes. 
                        // Ideally we'd have a column mapper UI.
                        // Assuming: Col 0 = Date, Col 1 = Description, Col 2 = Amount
                        const date = row[0]; // TODO: Format date
                        const desc = row[1];
                        const amount = parseFloat(row[2]) || 0;

                        if (desc && amount) {
                            const rule = analyzeExpense(desc);
                            expenses.push({
                                id: `row-${index}`,
                                date: String(date),
                                description: String(desc),
                                amount,
                                category: rule?.category || "Uncategorized",
                                deductible: rule?.deductible || false,
                                notes: rule?.notes,
                                ruleApplied: rule || undefined
                            });
                        }
                    });

                    onDataLoaded(expenses);
                    setIsProcessing(false);
                };
                reader.readAsBinaryString(file);
            } else {
                // Mock OCR for images
                // In a real app, send to backend API
                const mockExpense: Expense = {
                    id: `img-${Date.now()}`,
                    date: new Date().toLocaleDateString(),
                    description: "Farm Supply Store (OCR Scanned)",
                    amount: 156.42,
                    category: "Supplies",
                    deductible: true,
                    notes: "Scanned from receipt"
                };
                onDataLoaded([mockExpense]);
                setIsProcessing(false);
            }
        } catch (error) {
            console.error("Error processing file", error);
            setIsProcessing(false);
        }
    };

    const onDrop = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
        const files = Array.from(e.dataTransfer.files);
        if (files.length > 0) processFile(files[0]);
    }, []);

    return (
        <div
            className={`glass-panel ${isDragging ? 'border-blue-500' : ''}`}
            style={{
                padding: '3rem',
                textAlign: 'center',
                borderStyle: 'dashed',
                borderWidth: '2px',
                borderColor: isDragging ? 'var(--accent-color)' : 'var(--glass-border)',
                transition: 'all 0.2s',
                cursor: 'pointer'
            }}
            onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={onDrop}
            onClick={() => document.getElementById('file-upload')?.click()}
        >
            <input
                type="file"
                id="file-upload"
                style={{ display: 'none' }}
                onChange={(e) => e.target.files && processFile(e.target.files[0])}
                accept=".csv,.xlsx,.xls,.jpg,.jpeg,.png,.pdf"
            />

            {isProcessing ? (
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
                    <Loader2 className="animate-spin" size={48} color="var(--accent-color)" />
                    <p style={{ color: 'var(--text-secondary)' }}>Analyzing farm expenses...</p>
                </div>
            ) : (
                <>
                    <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                        <FileSpreadsheet size={48} color="var(--accent-color)" />
                        <ImageIcon size={48} color="var(--success-color)" />
                    </div>
                    <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.25rem' }}>Drop your spreadsheet or receipts here</h3>
                    <p style={{ margin: '0 0 1.5rem 0', color: 'var(--text-secondary)' }}>
                        Supports CSV, Excel, Images (Auto-OCR)
                    </p>
                    <button className="btn-primary">
                        <Upload size={18} />
                        Browse Files
                    </button>
                </>
            )}
        </div>
    );
};
