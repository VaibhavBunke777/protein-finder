import React, { useState } from 'react';
import { 
  X, 
  Download, 
  Copy, 
  Check, 
  FileSpreadsheet, 
  FileCode, 
  FileText 
} from 'lucide-react';
import { ProteinSource } from '../types/protein';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  products: ProteinSource[];
}

export const ExportModal: React.FC<ExportModalProps> = ({
  isOpen,
  onClose,
  products,
}) => {
  const [copied, setCopied] = useState<boolean>(false);

  if (!isOpen) return null;

  const exportCSV = () => {
    const headers = [
      'Rank',
      'Name',
      'Brand',
      'Category',
      'Diet',
      'Price (INR)',
      'Net Weight (g)',
      'Protein per Serving (g)',
      'Protein %',
      'Price per Gram Protein (INR/g)',
      'Biological Value',
      'PDCAAS',
      'Certification',
      'Verification Method'
    ];

    const rows = products.map((p, index) => [
      index + 1,
      `"${p.name.replace(/"/g, '""')}"`,
      `"${p.brand}"`,
      p.category,
      p.diet,
      p.price_inr,
      p.net_weight_g,
      p.protein_per_serving_g,
      p.protein_percentage,
      p.price_per_gram_protein.toFixed(2),
      p.biological_value,
      p.pdcaas_score,
      `"${p.certification.replace(/"/g, '""')}"`,
      `"${p.verification_method.replace(/"/g, '""')}"`
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `protein_searcher_verified_list_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const exportJSON = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(products, null, 2));
    const link = document.createElement('a');
    link.setAttribute('href', dataStr);
    link.setAttribute('download', `protein_searcher_verified_list_${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const copyMarkdownTable = () => {
    let md = `| Rank | Product | Brand | ₹/g Protein | Protein % | BV | Certification |\n`;
    md += `| :--- | :--- | :--- | :--- | :--- | :--- | :--- |\n`;
    products.forEach((p, idx) => {
      md += `| #${idx + 1} | [${p.name}](${p.buy_url}) | ${p.brand} | ₹${p.price_per_gram_protein.toFixed(2)} | ${p.protein_percentage.toFixed(0)}% | ${p.biological_value} | ${p.certification} |\n`;
    });

    navigator.clipboard.writeText(md);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div className="relative w-full max-w-md rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl p-6 space-y-6">
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <Download className="w-5 h-5 text-emerald-400" />
            <h3 className="font-bold text-lg text-white">Export Dataset</h3>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg text-slate-400 hover:text-white bg-slate-800">
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-xs text-slate-300">
          Download or copy the current filtered list ({products.length} authentic products) ranked by cost per gram of protein.
        </p>

        <div className="space-y-2.5">
          <button
            onClick={exportCSV}
            className="w-full flex items-center justify-between p-3.5 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 text-left transition-colors group"
          >
            <div className="flex items-center gap-3">
              <FileSpreadsheet className="w-5 h-5 text-emerald-400" />
              <div>
                <strong className="text-white text-xs block group-hover:text-emerald-400 transition-colors">Download CSV Spreadsheet</strong>
                <span className="text-[10px] text-slate-400">Best for Microsoft Excel or Google Sheets</span>
              </div>
            </div>
            <Download className="w-4 h-4 text-slate-400" />
          </button>

          <button
            onClick={exportJSON}
            className="w-full flex items-center justify-between p-3.5 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 text-left transition-colors group"
          >
            <div className="flex items-center gap-3">
              <FileCode className="w-5 h-5 text-cyan-400" />
              <div>
                <strong className="text-white text-xs block group-hover:text-cyan-400 transition-colors">Download JSON Raw Data</strong>
                <span className="text-[10px] text-slate-400">Complete structured schema with lab test results</span>
              </div>
            </div>
            <Download className="w-4 h-4 text-slate-400" />
          </button>

          <button
            onClick={copyMarkdownTable}
            className="w-full flex items-center justify-between p-3.5 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 text-left transition-colors group"
          >
            <div className="flex items-center gap-3">
              <FileText className="w-5 h-5 text-indigo-400" />
              <div>
                <strong className="text-white text-xs block group-hover:text-indigo-400 transition-colors">Copy Markdown Table</strong>
                <span className="text-[10px] text-slate-400">Formatted for Notion, Obsidian, GitHub or Reddit</span>
              </div>
            </div>
            {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-slate-400" />}
          </button>
        </div>

        <div className="pt-2 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white text-xs font-semibold"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
