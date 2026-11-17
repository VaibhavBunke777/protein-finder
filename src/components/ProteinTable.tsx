import React from 'react';
import { 
  ShieldCheck, 
  ExternalLink, 
  FileText, 
  Scale, 
  Check, 
  ArrowUpDown,
  Sparkles
} from 'lucide-react';
import { ProteinSource, SortOption } from '../types/protein';

interface ProteinTableProps {
  products: ProteinSource[];
  selectedCompareIds: string[];
  onToggleCompare: (product: ProteinSource) => void;
  onOpenLabModal: (product: ProteinSource) => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
}

export const ProteinTable: React.FC<ProteinTableProps> = ({
  products,
  selectedCompareIds,
  onToggleCompare,
  onOpenLabModal,
  sortBy,
  onSortChange,
}) => {
  return (
    <div className="w-full overflow-x-auto rounded-2xl border border-slate-800 bg-slate-950/90 shadow-xl">
      <table className="w-full text-left text-xs border-collapse">
        <thead>
          <tr className="bg-slate-900/90 border-b border-slate-800 text-slate-400 font-mono uppercase tracking-wider text-[11px]">
            <th className="py-3.5 px-4 w-12 text-center">Rank</th>
            <th className="py-3.5 px-4">Product Name &amp; Brand</th>
            <th 
              onClick={() => onSortChange(sortBy === 'price_per_gram_asc' ? 'price_per_gram_desc' : 'price_per_gram_asc')}
              className="py-3.5 px-4 cursor-pointer hover:text-white transition-colors bg-emerald-950/40 border-x border-emerald-900/40 text-emerald-400"
            >
              <div className="flex items-center gap-1.5 font-bold">
                <span>₹ / g Protein</span>
                <ArrowUpDown className="w-3.5 h-3.5" />
              </div>
            </th>
            <th 
              onClick={() => onSortChange('price_inr_asc')}
              className="py-3.5 px-4 cursor-pointer hover:text-white transition-colors"
            >
              <div className="flex items-center gap-1.5">
                <span>Pack Price</span>
                <ArrowUpDown className="w-3.5 h-3.5" />
              </div>
            </th>
            <th className="py-3.5 px-4">Serve / Protein</th>
            <th 
              onClick={() => onSortChange('protein_percentage_desc')}
              className="py-3.5 px-4 cursor-pointer hover:text-white transition-colors"
            >
              <div className="flex items-center gap-1.5">
                <span>Protein %</span>
                <ArrowUpDown className="w-3.5 h-3.5" />
              </div>
            </th>
            <th 
              onClick={() => onSortChange('biological_value_desc')}
              className="py-3.5 px-4 cursor-pointer hover:text-white transition-colors"
            >
              <div className="flex items-center gap-1.5">
                <span>Bio Value</span>
                <ArrowUpDown className="w-3.5 h-3.5" />
              </div>
            </th>
            <th className="py-3.5 px-4">Certification &amp; Batch Check</th>
            <th className="py-3.5 px-4 text-center">Compare</th>
            <th className="py-3.5 px-4 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-800/80">
          {products.map((product, idx) => {
            const isSelected = selectedCompareIds.includes(product.id);
            const isTop3 = idx < 3;

            return (
              <tr 
                key={product.id}
                className={`hover:bg-slate-900/60 transition-colors ${
                  isSelected ? 'bg-indigo-950/20' : idx % 2 === 0 ? 'bg-slate-950' : 'bg-slate-900/20'
                }`}
              >
                {/* Rank */}
                <td className="py-3.5 px-4 text-center font-mono font-bold">
                  <span className={`inline-flex items-center justify-center w-6 h-6 rounded-lg text-xs ${
                    idx === 0 
                      ? 'bg-emerald-500 text-slate-950 font-black' 
                      : isTop3 
                        ? 'bg-cyan-500/20 text-cyan-300 font-bold border border-cyan-500/40' 
                        : 'text-slate-400'
                  }`}>
                    {idx + 1}
                  </span>
                </td>

                {/* Product Name & Brand */}
                <td className="py-3.5 px-4">
                  <div className="flex items-start gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[10px] text-emerald-400 font-semibold uppercase">
                          {product.brand}
                        </span>
                        <span className="text-[10px] px-1.5 py-0.2 rounded bg-slate-800 text-slate-300">
                          {product.category}
                        </span>
                        <span className="text-[10px] px-1.5 py-0.2 rounded bg-slate-800 text-slate-400">
                          {product.diet}
                        </span>
                      </div>
                      <div className="font-semibold text-white hover:text-emerald-300 transition-colors mt-0.5 line-clamp-1 max-w-md">
                        {product.name}
                      </div>
                    </div>
                  </div>
                </td>

                {/* Price / g Protein */}
                <td className="py-3.5 px-4 font-mono font-bold text-sm bg-emerald-950/20 border-x border-emerald-900/30">
                  <div className="flex items-baseline gap-1">
                    <span className="text-emerald-400 text-base">
                      ₹{product.price_per_gram_protein.toFixed(2)}
                    </span>
                    <span className="text-[10px] text-slate-400 font-normal">/g</span>
                  </div>
                  <span className="text-[10px] text-slate-500 block font-normal">
                    ₹{(product.price_per_gram_protein * 25).toFixed(1)} / 25g
                  </span>
                </td>

                {/* Pack Price & Net Weight */}
                <td className="py-3.5 px-4 font-mono">
                  <div className="font-semibold text-white">₹{product.price_inr.toLocaleString()}</div>
                  <div className="text-[10px] text-slate-400">{product.net_weight_g >= 1000 ? `${product.net_weight_g / 1000}kg` : `${product.net_weight_g}g`}</div>
                </td>

                {/* Serve / Protein */}
                <td className="py-3.5 px-4 font-mono">
                  <div className="text-slate-200">
                    <strong className="text-emerald-400">{product.protein_per_serving_g}g</strong> / {product.serving_size_g}g
                  </div>
                  <div className="text-[10px] text-slate-500">
                    {product.calories_per_serving} kcal &bull; {product.bcaa_per_serving_g || '—'}g BCAA
                  </div>
                </td>

                {/* Protein % Concentration */}
                <td className="py-3.5 px-4 font-mono">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-white">{product.protein_percentage.toFixed(0)}%</span>
                    <div className="w-12 h-1.5 rounded-full bg-slate-800 overflow-hidden hidden sm:block">
                      <div 
                        className="h-full bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full" 
                        style={{ width: `${Math.min(product.protein_percentage, 100)}%` }} 
                      />
                    </div>
                  </div>
                </td>

                {/* Biological Value */}
                <td className="py-3.5 px-4 font-mono">
                  <span className={`px-2 py-0.5 rounded font-bold ${
                    product.biological_value >= 100 
                      ? 'bg-cyan-950 text-cyan-300 border border-cyan-800/60' 
                      : 'text-slate-300'
                  }`}>
                    BV {product.biological_value}
                  </span>
                </td>

                {/* Certification */}
                <td className="py-3.5 px-4">
                  <div className="flex items-center gap-1.5 text-slate-200">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span className="line-clamp-1">{product.certification}</span>
                  </div>
                  <span className="text-[10px] text-slate-500 block truncate max-w-xs font-mono">
                    {product.verification_method}
                  </span>
                </td>

                {/* Compare Checkbox */}
                <td className="py-3.5 px-4 text-center">
                  <button
                    onClick={() => onToggleCompare(product)}
                    className={`p-1.5 rounded-lg border transition-all ${
                      isSelected
                        ? 'bg-indigo-600 border-indigo-500 text-white'
                        : 'bg-slate-900 border-slate-700 text-slate-400 hover:text-white'
                    }`}
                    title={isSelected ? 'Remove from compare' : 'Add to compare'}
                  >
                    <Scale className="w-3.5 h-3.5" />
                  </button>
                </td>

                {/* Actions */}
                <td className="py-3.5 px-4 text-right">
                  <div className="flex items-center justify-end gap-1.5">
                    <button
                      onClick={() => onOpenLabModal(product)}
                      className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-colors"
                      title="View Lab Test Report & Verification"
                    >
                      <FileText className="w-3.5 h-3.5 text-cyan-400" />
                    </button>
                    <a
                      href={product.buy_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs transition-colors shadow-sm"
                    >
                      <span>Buy</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};
