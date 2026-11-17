import React from 'react';
import { 
  ShieldCheck, 
  ExternalLink, 
  FileText, 
  Check, 
  Plus, 
  Flame, 
  Sparkles, 
  Award, 
  Dna,
  Scale
} from 'lucide-react';
import { ProteinSource } from '../types/protein';

interface ProteinCardProps {
  product: ProteinSource;
  rank: number;
  isSelectedForCompare: boolean;
  onToggleCompare: (product: ProteinSource) => void;
  onOpenLabModal: (product: ProteinSource) => void;
  onAddToStack?: (product: ProteinSource) => void;
}

export const ProteinCard: React.FC<ProteinCardProps> = ({
  product,
  rank,
  isSelectedForCompare,
  onToggleCompare,
  onOpenLabModal,
  onAddToStack,
}) => {
  const costPer25g = (product.price_per_gram_protein * 25).toFixed(1);

  // Badge colors based on certification
  const isTrustified = product.certification.toLowerCase().includes('trustified');
  const isInformedChoice = product.certification.toLowerCase().includes('informed choice');
  const isAmulOrDairy = product.category === 'Dairy Beverage' || product.brand === 'Amul';

  return (
    <div className={`relative flex flex-col justify-between rounded-2xl bg-slate-900/90 border transition-all duration-200 hover:-translate-y-1 hover:shadow-xl ${
      isSelectedForCompare
        ? 'border-indigo-500 ring-2 ring-indigo-500/30 shadow-indigo-950/40 bg-slate-900'
        : rank === 1 
          ? 'border-emerald-500/60 shadow-emerald-950/20' 
          : 'border-slate-800/90 hover:border-slate-700 shadow-slate-950/30'
    }`}>
      {/* Top Header Card Info */}
      <div className="p-5 pb-3">
        {/* Badges Row */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-1.5 flex-wrap">
            {/* Rank Badge */}
            <span className={`px-2 py-0.5 rounded-md text-[11px] font-mono font-bold ${
              rank === 1
                ? 'bg-emerald-500 text-slate-950'
                : rank <= 3
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                  : 'bg-slate-800 text-slate-400'
            }`}>
              #{rank} {rank === 1 && 'BEST VALUE'}
            </span>

            {/* Category Tag */}
            <span className="px-2 py-0.5 rounded-md bg-slate-800/80 text-slate-300 border border-slate-700/60 text-[10px] font-medium">
              {product.category}
            </span>

            {/* Diet Tag */}
            <span className={`px-2 py-0.5 rounded-md text-[10px] font-medium ${
              product.diet === 'Vegan'
                ? 'bg-emerald-950 text-emerald-300 border border-emerald-800/50'
                : product.diet === 'Vegetarian'
                  ? 'bg-green-950 text-green-300 border border-green-800/50'
                  : product.diet === 'Eggetarian'
                    ? 'bg-amber-950 text-amber-300 border border-amber-800/50'
                    : 'bg-rose-950 text-rose-300 border border-rose-800/50'
            }`}>
              {product.diet}
            </span>
          </div>

          {/* Compare Checkbox */}
          <button
            onClick={() => onToggleCompare(product)}
            className={`flex items-center gap-1 text-[11px] font-medium px-2 py-1 rounded-lg border transition-all ${
              isSelectedForCompare
                ? 'bg-indigo-600 border-indigo-500 text-white'
                : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
            }`}
          >
            <Scale className="w-3 h-3" />
            <span>{isSelectedForCompare ? 'Selected' : 'Compare'}</span>
          </button>
        </div>

        {/* Brand & Product Name */}
        <div className="mb-3">
          <div className="text-xs font-mono font-semibold text-emerald-400 tracking-wide uppercase">
            {product.brand}
          </div>
          <h3 className="font-display font-bold text-base text-white line-clamp-2 leading-snug mt-0.5 group-hover:text-emerald-300 transition-colors">
            {product.name}
          </h3>
        </div>

        {/* THE DEFINITIVE METRIC: ₹/g PROTEIN */}
        <div className="my-3 p-3 rounded-xl bg-slate-950/80 border border-slate-800/90 flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400 block">
              True Cost / g Protein
            </span>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-black font-display text-emerald-400">
                ₹{product.price_per_gram_protein.toFixed(2)}
              </span>
              <span className="text-xs font-mono text-slate-400">/ g</span>
            </div>
          </div>

          <div className="text-right">
            <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400 block">
              Cost per 25g Dose
            </span>
            <span className="text-sm font-bold font-mono text-white">
              ₹{costPer25g}
            </span>
            <span className="text-[10px] text-slate-400 block font-mono">
              Total: ₹{product.price_inr.toLocaleString()}
            </span>
          </div>
        </div>

        {/* Macros & Nutritional Breakdown */}
        <div className="grid grid-cols-4 gap-2 text-center my-3 p-2 rounded-xl bg-slate-950/40 border border-slate-800/50 text-xs">
          <div>
            <span className="text-[10px] text-slate-500 block font-mono">Protein</span>
            <span className="font-bold text-emerald-400">{product.protein_per_serving_g}g</span>
          </div>
          <div>
            <span className="text-[10px] text-slate-500 block font-mono">Purity</span>
            <span className="font-bold text-white">{product.protein_percentage.toFixed(0)}%</span>
          </div>
          <div>
            <span className="text-[10px] text-slate-500 block font-mono">Calories</span>
            <span className="font-bold text-slate-300">{product.calories_per_serving}</span>
          </div>
          <div>
            <span className="text-[10px] text-slate-500 block font-mono">BCAA</span>
            <span className="font-bold text-cyan-400">{product.bcaa_per_serving_g || '—'}g</span>
          </div>
        </div>

        {/* Quality Scores: Biological Value & PDCAAS */}
        <div className="flex items-center justify-between text-[11px] text-slate-300 bg-slate-800/40 px-3 py-1.5 rounded-lg border border-slate-700/40 mb-3">
          <div className="flex items-center gap-1.5">
            <Dna className="w-3.5 h-3.5 text-cyan-400" />
            <span>Biological Value:</span>
            <strong className="text-white font-mono">{product.biological_value}</strong>
          </div>
          <div>
            <span>PDCAAS:</span>{' '}
            <strong className="text-emerald-400 font-mono">{product.pdcaas_score.toFixed(2)}</strong>
          </div>
        </div>

        {/* Certification & Guarantee Stamp */}
        <div className="p-2.5 rounded-xl bg-slate-950/90 border border-slate-800 mb-3">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-400 mb-1">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span className="line-clamp-1">{product.certification}</span>
          </div>
          <p className="text-[11px] text-slate-400 line-clamp-1">
            {product.trustified_status}
          </p>
          <div className="text-[10px] text-slate-500 font-mono mt-1 flex items-center gap-1 line-clamp-1">
            <span className="text-slate-400">Auth Check:</span> {product.verification_method}
          </div>
        </div>
      </div>

      {/* Card Action Buttons Footer */}
      <div className="p-4 pt-0 border-t border-slate-800/80 mt-2 space-y-2">
        <div className="flex items-center gap-2 pt-3">
          {/* Lab Report Button */}
          {product.lab_details ? (
            <button
              onClick={() => onOpenLabModal(product)}
              className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition-all border border-slate-700"
            >
              <FileText className="w-3.5 h-3.5 text-cyan-400" />
              <span>Lab Test</span>
            </button>
          ) : (
            <button
              onClick={() => onOpenLabModal(product)}
              className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-slate-800/60 hover:bg-slate-800 text-slate-300 text-xs font-medium transition-all border border-slate-700/60"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Details</span>
            </button>
          )}

          {/* Add to Daily Stack */}
          {onAddToStack && (
            <button
              onClick={() => onAddToStack(product)}
              className="flex items-center justify-center gap-1 py-2 px-3 rounded-xl bg-cyan-950/80 hover:bg-cyan-900/90 text-cyan-300 border border-cyan-800/60 text-xs font-semibold transition-all"
              title="Add this source to your custom daily protein stack planner"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Stack</span>
            </button>
          )}

          {/* Buy Link */}
          <a
            href={product.buy_url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 py-2 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold transition-all shadow-md shadow-emerald-500/20"
          >
            <span>Buy</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
};
