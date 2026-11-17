import React from 'react';
import { 
  X, 
  Scale, 
  ShieldCheck, 
  ExternalLink, 
  TrendingDown, 
  Flame, 
  Dna,
  CheckCircle2,
  Trash2
} from 'lucide-react';
import { ProteinSource } from '../types/protein';

interface CompareModalProps {
  isOpen: boolean;
  onClose: () => void;
  comparedProducts: ProteinSource[];
  onRemoveProduct: (productId: string) => void;
  onClearAll: () => void;
}

export const CompareModal: React.FC<CompareModalProps> = ({
  isOpen,
  onClose,
  comparedProducts,
  onRemoveProduct,
  onClearAll,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-5xl rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl p-6 sm:p-8 space-y-6 my-8 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/30">
              <Scale className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-bold font-display text-white">
                Face-Off: Side-by-Side Comparison
              </h2>
              <p className="text-xs text-slate-400">
                Comparing {comparedProducts.length} protein sources by true cost, purity, and lab verification
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onClearAll}
              className="text-xs text-slate-400 hover:text-rose-400 px-3 py-1.5 rounded-lg border border-slate-800 hover:border-rose-900/60 transition-colors"
            >
              Clear All
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {comparedProducts.length === 0 ? (
          <div className="text-center py-16 space-y-3">
            <Scale className="w-12 h-12 text-slate-600 mx-auto" />
            <p className="text-slate-400 text-sm">No products selected for comparison yet.</p>
            <p className="text-xs text-slate-500">
              Click the "Compare" button on any product card or table row to compare side by side.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse min-w-[650px]">
              <thead>
                <tr>
                  <th className="p-3 text-slate-400 font-mono w-44">Feature</th>
                  {comparedProducts.map((p) => (
                    <th key={p.id} className="p-3 text-white font-display text-sm w-60 border-l border-slate-800">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="text-[10px] font-mono text-emerald-400 uppercase font-semibold block">
                            {p.brand}
                          </span>
                          <span className="font-bold line-clamp-2">{p.name}</span>
                        </div>
                        <button
                          onClick={() => onRemoveProduct(p.id)}
                          className="text-slate-500 hover:text-rose-400 p-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80 font-mono">
                {/* 1. True Cost / g Protein */}
                <tr className="bg-emerald-950/20">
                  <td className="p-3 text-emerald-400 font-bold uppercase text-[11px]">
                    ₹ / g Protein
                  </td>
                  {comparedProducts.map((p) => (
                    <td key={p.id} className="p-3 border-l border-slate-800 text-base font-black text-emerald-400">
                      ₹{p.price_per_gram_protein.toFixed(2)} /g
                    </td>
                  ))}
                </tr>

                {/* 2. Monthly Cost for 100g Daily Protein */}
                <tr>
                  <td className="p-3 text-slate-300">
                    Monthly Spend (100g/day)
                  </td>
                  {comparedProducts.map((p) => {
                    const monthly = p.price_per_gram_protein * 100 * 30;
                    return (
                      <td key={p.id} className="p-3 border-l border-slate-800 text-white font-bold">
                        ₹{monthly.toFixed(0)} <span className="text-slate-500 text-[10px] font-normal">/mo</span>
                      </td>
                    );
                  })}
                </tr>

                {/* 3. Pack Price & Net Weight */}
                <tr>
                  <td className="p-3 text-slate-400">Pack Price &amp; Size</td>
                  {comparedProducts.map((p) => (
                    <td key={p.id} className="p-3 border-l border-slate-800 text-slate-200">
                      ₹{p.price_inr.toLocaleString()} &bull; {p.net_weight_g >= 1000 ? `${p.net_weight_g/1000}kg` : `${p.net_weight_g}g`}
                    </td>
                  ))}
                </tr>

                {/* 4. Protein Concentration */}
                <tr>
                  <td className="p-3 text-slate-400">Protein %</td>
                  {comparedProducts.map((p) => (
                    <td key={p.id} className="p-3 border-l border-slate-800 text-white font-bold">
                      {p.protein_percentage.toFixed(0)}%
                    </td>
                  ))}
                </tr>

                {/* 5. Protein Per Serving */}
                <tr>
                  <td className="p-3 text-slate-400">Protein per Serving</td>
                  {comparedProducts.map((p) => (
                    <td key={p.id} className="p-3 border-l border-slate-800 text-slate-200">
                      <strong className="text-emerald-400">{p.protein_per_serving_g}g</strong> / {p.serving_size_g}g
                    </td>
                  ))}
                </tr>

                {/* 6. Calories & Carbs & Fats */}
                <tr>
                  <td className="p-3 text-slate-400">Calories &amp; Macros</td>
                  {comparedProducts.map((p) => (
                    <td key={p.id} className="p-3 border-l border-slate-800 text-slate-300 text-[11px]">
                      {p.calories_per_serving} kcal &bull; {p.carbs_per_serving_g}g C &bull; {p.fat_per_serving_g}g F
                    </td>
                  ))}
                </tr>

                {/* 7. Biological Value & PDCAAS */}
                <tr>
                  <td className="p-3 text-slate-400">Bioavailability</td>
                  {comparedProducts.map((p) => (
                    <td key={p.id} className="p-3 border-l border-slate-800 text-cyan-300">
                      BV {p.biological_value} &bull; PDCAAS {p.pdcaas_score.toFixed(2)}
                    </td>
                  ))}
                </tr>

                {/* 8. Certification */}
                <tr>
                  <td className="p-3 text-slate-400">Certification</td>
                  {comparedProducts.map((p) => (
                    <td key={p.id} className="p-3 border-l border-slate-800 text-slate-200 font-sans text-xs">
                      <div className="flex items-center gap-1.5 text-emerald-400 font-semibold mb-0.5">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        <span>{p.certification}</span>
                      </div>
                      <p className="text-[10px] text-slate-400">{p.trustified_status}</p>
                    </td>
                  ))}
                </tr>

                {/* 9. Anti-Counterfeit Verification */}
                <tr>
                  <td className="p-3 text-slate-400">Authenticity Check</td>
                  {comparedProducts.map((p) => (
                    <td key={p.id} className="p-3 border-l border-slate-800 text-slate-300 font-sans text-[11px]">
                      {p.verification_method}
                    </td>
                  ))}
                </tr>

                {/* 10. Buy CTA */}
                <tr>
                  <td className="p-3 text-slate-400">Purchase Link</td>
                  {comparedProducts.map((p) => (
                    <td key={p.id} className="p-3 border-l border-slate-800">
                      <a
                        href={p.buy_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs transition-colors shadow-sm"
                      >
                        <span>Buy from Source</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
