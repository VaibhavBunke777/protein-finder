import React from 'react';
import { 
  TrendingDown, 
  ShieldCheck, 
  Egg, 
  Dna, 
  Zap, 
  AlertTriangle,
  ArrowRight
} from 'lucide-react';

interface HeroStatsProps {
  onQuickFilter: (category: string) => void;
}

export const HeroStats: React.FC<HeroStatsProps> = ({ onQuickFilter }) => {
  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 border-b border-slate-800/80 pt-8 pb-10">
      {/* Background ambient glow */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-10 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Main Title & Subtitle */}
        <div className="text-center max-w-3xl mx-auto mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800/80 border border-slate-700/60 text-xs font-mono text-emerald-400 mb-4 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            LIVE MARKET SCRAPER &bull; ZERO AMINO SPIKING VERIFIED
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black font-display tracking-tight text-white leading-tight">
            Stop Overpaying For Protein. <br />
            <span className="gradient-text-emerald">Ranked by ₹ / Gram of Protein.</span>
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
            Every product is mathematically normalized by <span className="text-white font-semibold">Total Price &divide; (Protein per Serving &times; Servings)</span>. 
            Filtered only for authentic, <strong>Trustified-passed</strong>, <strong>Informed Choice</strong>, and direct dairy backed sources with anti-counterfeit guarantee.
          </p>
        </div>

        {/* 4 Key Benchmark Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Card 1: Absolute Cheapest */}
          <div 
            onClick={() => onQuickFilter('Whole Foods')}
            className="group p-4 rounded-xl bg-slate-900/80 hover:bg-slate-800/70 border border-emerald-500/30 hover:border-emerald-500/60 transition-all cursor-pointer shadow-lg shadow-emerald-950/20"
          >
            <div className="flex items-center justify-between text-xs text-emerald-400 font-mono mb-2">
              <span className="flex items-center gap-1.5 font-bold uppercase tracking-wide">
                <TrendingDown className="w-4 h-4" /> Global Lowest ₹/g
              </span>
              <span className="px-1.5 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800/60 text-[10px]">
                52% Protein
              </span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-black font-display text-white group-hover:text-emerald-300 transition-colors">
                ₹0.25<span className="text-sm font-normal text-slate-400 font-mono"> /g</span>
              </span>
            </div>
            <div className="text-xs font-semibold text-slate-200 mt-1">Fortune / Nutrela Soya Chunks</div>
            <p className="text-[11px] text-slate-400 mt-1">
              520g pure protein for just ₹130. Unbeatable vegetarian staple.
            </p>
          </div>

          {/* Card 2: Highest Bioavailability (BV 100) */}
          <div 
            onClick={() => onQuickFilter('Whole Foods')}
            className="group p-4 rounded-xl bg-slate-900/80 hover:bg-slate-800/70 border border-cyan-500/30 hover:border-cyan-500/60 transition-all cursor-pointer shadow-lg shadow-cyan-950/20"
          >
            <div className="flex items-center justify-between text-xs text-cyan-400 font-mono mb-2">
              <span className="flex items-center gap-1.5 font-bold uppercase tracking-wide">
                <Egg className="w-4 h-4" /> BV 100 Gold Standard
              </span>
              <span className="px-1.5 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800/60 text-[10px]">
                Peak Absorption
              </span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-black font-display text-white group-hover:text-cyan-300 transition-colors">
                ₹1.05<span className="text-sm font-normal text-slate-400 font-mono"> /g</span>
              </span>
            </div>
            <div className="text-xs font-semibold text-slate-200 mt-1">Poultry Fresh Whole Eggs</div>
            <p className="text-[11px] text-slate-400 mt-1">
              Tray of 30 eggs (~₹6.50/egg). Full amino spectrum &amp; vitamins.
            </p>
          </div>

          {/* Card 3: Cheapest Trustified Powder */}
          <div 
            onClick={() => onQuickFilter('Plant Protein')}
            className="group p-4 rounded-xl bg-slate-900/80 hover:bg-slate-800/70 border border-amber-500/30 hover:border-amber-500/60 transition-all cursor-pointer shadow-lg shadow-amber-950/20"
          >
            <div className="flex items-center justify-between text-xs text-amber-400 font-mono mb-2">
              <span className="flex items-center gap-1.5 font-bold uppercase tracking-wide">
                <ShieldCheck className="w-4 h-4" /> Lowest Tested Powder
              </span>
              <span className="px-1.5 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-800/60 text-[10px]">
                Eurofins Lab
              </span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-black font-display text-white group-hover:text-amber-300 transition-colors">
                ₹0.96<span className="text-sm font-normal text-slate-400 font-mono"> /g</span>
              </span>
            </div>
            <div className="text-xs font-semibold text-slate-200 mt-1">Nakpro / AS-IT-IS Soy Isolate</div>
            <p className="text-[11px] text-slate-400 mt-1">
              Passed heavy metals &amp; amino spiking. 83% pure isolate.
            </p>
          </div>

          {/* Card 4: Best Value Certified Whey */}
          <div 
            onClick={() => onQuickFilter('Whey Protein')}
            className="group p-4 rounded-xl bg-slate-900/80 hover:bg-slate-800/70 border border-indigo-500/30 hover:border-indigo-500/60 transition-all cursor-pointer shadow-lg shadow-indigo-950/20"
          >
            <div className="flex items-center justify-between text-xs text-indigo-400 font-mono mb-2">
              <span className="flex items-center gap-1.5 font-bold uppercase tracking-wide">
                <Zap className="w-4 h-4" /> Lowest Certified Whey
              </span>
              <span className="px-1.5 py-0.5 rounded bg-indigo-950 text-indigo-300 border border-indigo-800/60 text-[10px]">
                Trustified Pass
              </span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-black font-display text-white group-hover:text-indigo-300 transition-colors">
                ₹2.71<span className="text-sm font-normal text-slate-400 font-mono"> /g</span>
              </span>
            </div>
            <div className="text-xs font-semibold text-slate-200 mt-1">Nakpro Perform / Amul Sachets</div>
            <p className="text-[11px] text-slate-400 mt-1">
              Sub-₹2.80/g for 100% genuine whey concentrate.
            </p>
          </div>
        </div>

        {/* Real Cost Comparison Bar */}
        <div className="mt-6 p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <Dna className="w-5 h-5" />
            </div>
            <div>
              <span className="font-semibold text-white block">Category Average Cost per Gram Benchmark:</span>
              <span className="text-slate-400">Whole Foods (₹0.95/g) &bull; Plant Isolate (₹1.08/g) &bull; Direct Dairy (₹1.80/g) &bull; Whey Concentrate (₹2.95/g) &bull; Whey Isolate (₹3.40/g) &bull; Imported ON/Dymatize (₹5.50/g)</span>
            </div>
          </div>
          <div className="flex items-center gap-2 text-slate-400 text-right">
            <span className="font-mono text-emerald-400 font-semibold">100g/Day Target:</span>
            <span className="px-2 py-1 rounded bg-slate-800 font-mono text-white border border-slate-700">₹25 - ₹70 / day</span>
          </div>
        </div>
      </div>
    </div>
  );
};
