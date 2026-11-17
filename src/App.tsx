import React, { useState, useMemo } from 'react';
import { Navbar } from './components/Navbar';
import { HeroStats } from './components/HeroStats';
import { FilterBar } from './components/FilterBar';
import { ProteinCard } from './components/ProteinCard';
import { ProteinTable } from './components/ProteinTable';
import { CompareModal } from './components/CompareModal';
import { LabReportModal } from './components/LabReportModal';
import { AuthenticityGuideModal } from './components/AuthenticityGuideModal';
import { ExportModal } from './components/ExportModal';
import { DailyStackBuilder } from './components/DailyStackBuilder';
import { PROTEIN_SOURCES } from './data/proteinData';
import { FilterState, ProteinSource, ProductCategory, DietaryPreference, SortOption } from './types/protein';
import { ShieldCheck, Info, Sparkles, AlertTriangle, Heart } from 'lucide-react';

export function App() {
  const [activeTab, setActiveTab] = useState<'searcher' | 'stack_builder' | 'guide'>('searcher');

  const [filters, setFilters] = useState<FilterState>({
    searchQuery: '',
    selectedCategory: 'All',
    selectedDiet: 'All',
    certificationFilter: 'all',
    maxBudget: 15000,
    maxPricePerGram: 10,
    inStockOnly: false,
    sortBy: 'price_per_gram_asc',
    viewMode: 'grid',
  });

  // Compare List
  const [selectedCompareIds, setSelectedCompareIds] = useState<string[]>([]);
  const [isCompareModalOpen, setIsCompareModalOpen] = useState<boolean>(false);

  // Modals
  const [selectedLabProduct, setSelectedLabProduct] = useState<ProteinSource | null>(null);
  const [isExportModalOpen, setIsExportModalOpen] = useState<boolean>(false);
  const [isGuideModalOpen, setIsGuideModalOpen] = useState<boolean>(false);

  // Reset Filters
  const resetFilters = () => {
    setFilters({
      searchQuery: '',
      selectedCategory: 'All',
      selectedDiet: 'All',
      certificationFilter: 'all',
      maxBudget: 15000,
      maxPricePerGram: 10,
      inStockOnly: false,
      sortBy: 'price_per_gram_asc',
      viewMode: 'grid',
    });
  };

  // Toggle Compare
  const handleToggleCompare = (product: ProteinSource) => {
    setSelectedCompareIds(prev => {
      if (prev.includes(product.id)) {
        return prev.filter(id => id !== product.id);
      }
      if (prev.length >= 4) {
        alert('You can compare a maximum of 4 protein sources simultaneously.');
        return prev;
      }
      return [...prev, product.id];
    });
  };

  const handleRemoveCompare = (productId: string) => {
    setSelectedCompareIds(prev => prev.filter(id => id !== productId));
  };

  const handleClearCompare = () => {
    setSelectedCompareIds([]);
  };

  // Quick filter from HeroStats
  const handleQuickFilter = (category: string) => {
    setFilters(prev => ({
      ...prev,
      selectedCategory: category as ProductCategory,
      searchQuery: ''
    }));
    setActiveTab('searcher');
  };

  // Filtered and Sorted Products
  const filteredProducts = useMemo(() => {
    return PROTEIN_SOURCES.filter(product => {
      // 1. Search Query
      if (filters.searchQuery.trim()) {
        const query = filters.searchQuery.toLowerCase();
        const matchesName = product.name.toLowerCase().includes(query);
        const matchesBrand = product.brand.toLowerCase().includes(query);
        const matchesCategory = product.category.toLowerCase().includes(query);
        const matchesSubcategory = product.subcategory.toLowerCase().includes(query);
        const matchesCert = product.certification.toLowerCase().includes(query);
        if (!matchesName && !matchesBrand && !matchesCategory && !matchesSubcategory && !matchesCert) {
          return false;
        }
      }

      // 2. Category Filter
      if (filters.selectedCategory !== 'All' && product.category !== filters.selectedCategory) {
        return false;
      }

      // 3. Diet Filter
      if (filters.selectedDiet !== 'All' && product.diet !== filters.selectedDiet) {
        return false;
      }

      // 4. Certification Filter
      if (filters.certificationFilter !== 'all') {
        const cert = product.certification.toLowerCase();
        if (filters.certificationFilter === 'trustified' && !cert.includes('trustified')) return false;
        if (filters.certificationFilter === 'informed_choice' && !cert.includes('informed choice')) return false;
        if (filters.certificationFilter === 'labdoor' && !cert.includes('labdoor')) return false;
        if (filters.certificationFilter === 'direct_dairy' && product.category !== 'Dairy Beverage' && product.brand !== 'Amul' && product.brand !== 'Avvatar') return false;
      }

      // 5. In-Stock Only
      if (filters.inStockOnly && !product.in_stock) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      switch (filters.sortBy) {
        case 'price_per_gram_asc':
          return a.price_per_gram_protein - b.price_per_gram_protein;
        case 'price_per_gram_desc':
          return b.price_per_gram_protein - a.price_per_gram_protein;
        case 'protein_percentage_desc':
          return b.protein_percentage - a.protein_percentage;
        case 'price_inr_asc':
          return a.price_inr - b.price_inr;
        case 'biological_value_desc':
          return b.biological_value - a.biological_value;
        case 'calories_per_serving_asc':
          return a.calories_per_serving - b.calories_per_serving;
        case 'rating_desc':
          return b.rating - a.rating;
        default:
          return a.price_per_gram_protein - b.price_per_gram_protein;
      }
    });
  }, [filters]);

  const comparedProducts = useMemo(() => {
    return PROTEIN_SOURCES.filter(p => selectedCompareIds.includes(p.id));
  }, [selectedCompareIds]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      {/* Top Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={(tab) => {
          if (tab === 'guide') {
            setIsGuideModalOpen(true);
          } else {
            setActiveTab(tab);
          }
        }}
        comparedCount={selectedCompareIds.length}
        openCompareModal={() => setIsCompareModalOpen(true)}
        openExportModal={() => setIsExportModalOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {activeTab === 'searcher' && (
          <>
            {/* Hero Benchmark Stats */}
            <HeroStats onQuickFilter={handleQuickFilter} />

            {/* Filter and Control Bar */}
            <FilterBar
              filters={filters}
              setFilters={setFilters}
              totalMatches={filteredProducts.length}
              resetFilters={resetFilters}
            />

            {/* Product Display List */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              {filteredProducts.length === 0 ? (
                <div className="text-center py-20 rounded-3xl bg-slate-900/60 border border-slate-800 space-y-3">
                  <AlertTriangle className="w-12 h-12 text-amber-500 mx-auto" />
                  <h3 className="text-lg font-bold text-white">No matching protein sources found</h3>
                  <p className="text-xs text-slate-400 max-w-md mx-auto">
                    Try loosening your search terms, changing the dietary filter, or resetting all filters.
                  </p>
                  <button
                    onClick={resetFilters}
                    className="mt-2 px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 text-xs font-bold"
                  >
                    Reset All Filters
                  </button>
                </div>
              ) : filters.viewMode === 'grid' ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredProducts.map((product, index) => (
                    <ProteinCard
                      key={product.id}
                      product={product}
                      rank={index + 1}
                      isSelectedForCompare={selectedCompareIds.includes(product.id)}
                      onToggleCompare={handleToggleCompare}
                      onOpenLabModal={(p) => setSelectedLabProduct(p)}
                    />
                  ))}
                </div>
              ) : (
                <ProteinTable
                  products={filteredProducts}
                  selectedCompareIds={selectedCompareIds}
                  onToggleCompare={handleToggleCompare}
                  onOpenLabModal={(p) => setSelectedLabProduct(p)}
                  sortBy={filters.sortBy}
                  onSortChange={(newSort) => setFilters(prev => ({ ...prev, sortBy: newSort }))}
                />
              )}
            </div>
          </>
        )}

        {/* Stack Builder Tab */}
        {activeTab === 'stack_builder' && (
          <DailyStackBuilder />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-slate-950 border-t border-slate-900 py-10 px-4 sm:px-6 lg:px-8 text-xs text-slate-400">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 text-white font-bold text-sm">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Protein Searcher &bull; Independent Purity Index</span>
            </div>
            <p className="text-[11px] text-slate-400 max-w-xl">
              Calculated using standard chemical normalization: Total Cost &divide; (Protein per serving &times; Servings). Data referenced against Trustified.in Eurofins batch testing, Informed Choice UK, and FSSAI standards. Prices subject to Amazon / Brand store fluctuations.
            </p>
          </div>

          <div className="flex items-center gap-4 text-slate-400 text-xs">
            <button
              onClick={() => setIsGuideModalOpen(true)}
              className="hover:text-emerald-400 transition-colors"
            >
              Anti-Fake Checklist
            </button>
            <span>&bull;</span>
            <button
              onClick={() => setIsExportModalOpen(true)}
              className="hover:text-emerald-400 transition-colors"
            >
              Export CSV
            </button>
            <span>&bull;</span>
            <a
              href="https://www.trustified.in"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-400 transition-colors"
            >
              Trustified.in &rarr;
            </a>
          </div>
        </div>
      </footer>

      {/* Comparison Modal */}
      <CompareModal
        isOpen={isCompareModalOpen}
        onClose={() => setIsCompareModalOpen(false)}
        comparedProducts={comparedProducts}
        onRemoveProduct={handleRemoveCompare}
        onClearAll={handleClearCompare}
      />

      {/* Lab Report Modal */}
      <LabReportModal
        product={selectedLabProduct}
        onClose={() => setSelectedLabProduct(null)}
      />

      {/* Authenticity & Fake Defense Guide Modal */}
      <AuthenticityGuideModal
        isOpen={isGuideModalOpen}
        onClose={() => setIsGuideModalOpen(false)}
      />

      {/* Export Modal */}
      <ExportModal
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
        products={filteredProducts}
      />
    </div>
  );
}

export default App;
