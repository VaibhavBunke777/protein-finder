import React from 'react';
import { 
  Search, 
  Filter, 
  RotateCcw, 
  LayoutGrid, 
  Table2, 
  ArrowUpDown,
  CheckCircle2,
  Sparkles,
  SlidersHorizontal
} from 'lucide-react';
import { FilterState, ProductCategory, DietaryPreference, SortOption } from '../types/protein';
import { CATEGORIES, DIETS, CERTIFICATIONS } from '../data/proteinData';

interface FilterBarProps {
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  totalMatches: number;
  resetFilters: () => void;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  filters,
  setFilters,
  totalMatches,
  resetFilters,
}) => {
  return (
    <div className="bg-slate-900/90 border-b border-slate-800/80 sticky top-16 z-30 backdrop-blur-md py-4 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-3">
        {/* Top Row: Search + Sort + View Mode */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
          {/* Search Box */}
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={filters.searchQuery}
              onChange={(e) => setFilters(prev => ({ ...prev, searchQuery: e.target.value }))}
              placeholder="Search by brand (Nakpro, Amul, MuscleBlaze), food (Eggs, Soya), or flavor..."
              className="w-full pl-10 pr-4 py-2 bg-slate-950 border border-slate-700/80 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 rounded-xl text-xs sm:text-sm text-white placeholder-slate-500 outline-none transition-all shadow-inner"
            />
            {filters.searchQuery && (
              <button
                onClick={() => setFilters(prev => ({ ...prev, searchQuery: '' }))}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-white"
              >
                Clear
              </button>
            )}
          </div>

          {/* Sort & Controls */}
          <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap">
            {/* Sort Selector */}
            <div className="flex items-center gap-1.5 bg-slate-950 border border-slate-700/80 px-3 py-1.5 rounded-xl text-xs">
              <ArrowUpDown className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-slate-400 hidden sm:inline">Sort:</span>
              <select
                value={filters.sortBy}
                onChange={(e) => setFilters(prev => ({ ...prev, sortBy: e.target.value as SortOption }))}
                className="bg-transparent text-white font-medium outline-none cursor-pointer text-xs"
              >
                <option value="price_per_gram_asc" className="bg-slate-900 text-white">Lowest ₹/g Protein (Best Value)</option>
                <option value="protein_percentage_desc" className="bg-slate-900 text-white">Highest Protein % (Purity)</option>
                <option value="price_inr_asc" className="bg-slate-900 text-white">Total Price: Low to High</option>
                <option value="biological_value_desc" className="bg-slate-900 text-white">Highest Bioavailability (BV)</option>
                <option value="calories_per_serving_asc" className="bg-slate-900 text-white">Lowest Calories (Leanest)</option>
                <option value="rating_desc" className="bg-slate-900 text-white">Highest User Rating</option>
              </select>
            </div>

            {/* View Mode Toggle */}
            <div className="flex items-center bg-slate-950 border border-slate-700/80 p-0.5 rounded-xl">
              <button
                onClick={() => setFilters(prev => ({ ...prev, viewMode: 'grid' }))}
                className={`p-1.5 rounded-lg text-xs transition-all ${
                  filters.viewMode === 'grid'
                    ? 'bg-emerald-500 text-slate-950 font-bold shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
                title="Card Grid View"
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setFilters(prev => ({ ...prev, viewMode: 'table' }))}
                className={`p-1.5 rounded-lg text-xs transition-all ${
                  filters.viewMode === 'table'
                    ? 'bg-emerald-500 text-slate-950 font-bold shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
                title="Data Table View"
              >
                <Table2 className="w-4 h-4" />
              </button>
            </div>

            {/* Reset Button */}
            <button
              onClick={resetFilters}
              className="flex items-center gap-1 text-slate-400 hover:text-white p-2 rounded-xl bg-slate-950 border border-slate-800 hover:border-slate-700 text-xs transition-all"
              title="Reset all filters"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Second Row: Category Pills + Diet Selector + Certification */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-3 pt-1">
          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full lg:w-auto pb-1 lg:pb-0 scrollbar-none">
            {CATEGORIES.map((cat) => {
              const isSelected = filters.selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setFilters(prev => ({ ...prev, selectedCategory: cat.id as ProductCategory }))}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                    isSelected
                      ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20'
                      : 'bg-slate-950 text-slate-300 hover:bg-slate-800 border border-slate-800'
                  }`}
                >
                  <span>{cat.label}</span>
                  <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                    isSelected ? 'bg-slate-950/20 text-slate-950 font-black' : 'bg-slate-800 text-slate-400'
                  }`}>
                    {cat.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Diet Pills + Certification Filter */}
          <div className="flex items-center gap-2 flex-wrap w-full lg:w-auto justify-start lg:justify-end">
            {/* Diet Filter */}
            <div className="flex items-center gap-1 bg-slate-950 border border-slate-800 p-1 rounded-xl">
              {DIETS.map((diet) => {
                const isSelected = filters.selectedDiet === diet.id;
                return (
                  <button
                    key={diet.id}
                    onClick={() => setFilters(prev => ({ ...prev, selectedDiet: diet.id as DietaryPreference }))}
                    className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
                      isSelected
                        ? 'bg-slate-800 text-emerald-400 font-semibold border border-slate-700'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {diet.label}
                  </button>
                );
              })}
            </div>

            {/* Certification Dropdown */}
            <select
              value={filters.certificationFilter}
              onChange={(e) => setFilters(prev => ({ ...prev, certificationFilter: e.target.value }))}
              className="bg-slate-950 border border-slate-800 text-slate-200 text-xs rounded-xl px-3 py-1.5 outline-none focus:border-emerald-500 cursor-pointer font-medium"
            >
              {CERTIFICATIONS.map(cert => (
                <option key={cert.id} value={cert.id} className="bg-slate-900">
                  {cert.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Third Row: Stats Badge & Active Filter Summary */}
        <div className="flex items-center justify-between text-xs text-slate-400 pt-1">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-white">Showing {totalMatches}</span>
            <span>authentic verified protein sources</span>
            {filters.selectedCategory !== 'All' && (
              <span className="px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-800/60 font-mono text-[10px]">
                {filters.selectedCategory}
              </span>
            )}
            {filters.selectedDiet !== 'All' && (
              <span className="px-2 py-0.5 rounded-full bg-cyan-950 text-cyan-400 border border-cyan-800/60 font-mono text-[10px]">
                {filters.selectedDiet}
              </span>
            )}
            {filters.certificationFilter !== 'all' && (
              <span className="px-2 py-0.5 rounded-full bg-indigo-950 text-indigo-400 border border-indigo-800/60 font-mono text-[10px]">
                Certified Filter Active
              </span>
            )}
          </div>

          <div className="text-[11px] font-mono text-emerald-400 hidden sm:block">
            Prices calibrated to pure protein yield &bull; 0 Hidden Fillers
          </div>
        </div>
      </div>
    </div>
  );
};
