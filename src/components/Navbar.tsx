import React from 'react';
import { 
  ShieldCheck, 
  Calculator, 
  Layers, 
  Download, 
  Scale, 
  Flame, 
  HelpCircle,
  Sparkles
} from 'lucide-react';

interface NavbarProps {
  activeTab: 'searcher' | 'stack_builder' | 'guide';
  setActiveTab: (tab: 'searcher' | 'stack_builder' | 'guide') => void;
  comparedCount: number;
  openCompareModal: () => void;
  openExportModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  comparedCount,
  openCompareModal,
  openExportModal,
}) => {
  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-slate-950/85 border-b border-slate-800/80 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Logo & Title */}
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-cyan-500 text-slate-950 shadow-lg shadow-emerald-500/20 font-black">
              <ShieldCheck className="w-6 h-6 text-slate-950" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display font-extrabold text-lg sm:text-xl tracking-tight text-white">
                  Protein <span className="gradient-text-emerald">Searcher</span>
                </span>
                <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-950/80 text-emerald-400 border border-emerald-800/60">
                  <Sparkles className="w-3 h-3" /> Trustified & Guaranteed
                </span>
              </div>
              <p className="text-[11px] text-slate-400 hidden md:block">
                Lowest Cost per Gram (₹/g) Across Authentic & Lab-Tested Sources
              </p>
            </div>
          </div>

          {/* Nav Tabs */}
          <nav className="flex items-center gap-1 sm:gap-2">
            <button
              onClick={() => setActiveTab('searcher')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all ${
                activeTab === 'searcher'
                  ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <Layers className="w-4 h-4" />
              <span>Rankings</span>
            </button>

            <button
              onClick={() => setActiveTab('stack_builder')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all ${
                activeTab === 'stack_builder'
                  ? 'bg-cyan-500/15 text-cyan-400 border border-cyan-500/30'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <Calculator className="w-4 h-4" />
              <span>Stack Builder</span>
              <span className="hidden lg:inline-flex px-1.5 py-0.2 text-[10px] bg-cyan-500/20 text-cyan-300 rounded font-bold">
                Save ₹₹
              </span>
            </button>

            <button
              onClick={() => setActiveTab('guide')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all ${
                activeTab === 'guide'
                  ? 'bg-amber-500/15 text-amber-400 border border-amber-500/30'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <HelpCircle className="w-4 h-4" />
              <span className="hidden md:inline">Fake Defense</span>
              <span className="md:hidden">Guide</span>
            </button>
          </nav>

          {/* Action CTAs */}
          <div className="flex items-center gap-2">
            {/* Compare Button */}
            <button
              onClick={openCompareModal}
              disabled={comparedCount === 0}
              className={`relative flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all ${
                comparedCount > 0
                  ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-md shadow-indigo-600/30 cursor-pointer animate-pulse'
                  : 'bg-slate-900 text-slate-500 border border-slate-800 cursor-not-allowed'
              }`}
              title={comparedCount === 0 ? 'Select products to compare' : 'Compare selected products'}
            >
              <Scale className="w-4 h-4" />
              <span>Compare</span>
              {comparedCount > 0 && (
                <span className="flex items-center justify-center w-5 h-5 rounded-full bg-white text-indigo-900 font-bold text-xs ml-1">
                  {comparedCount}
                </span>
              )}
            </button>

            {/* Export Button */}
            <button
              onClick={openExportModal}
              className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-300 hover:text-white bg-slate-900 hover:bg-slate-800 border border-slate-800 transition-all"
              title="Export filtered data to CSV / JSON"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
