import React, { useState, useMemo } from 'react';
import { 
  Calculator, 
  Sparkles, 
  Plus, 
  Minus, 
  Trash2, 
  Copy, 
  Check, 
  DollarSign, 
  Flame, 
  Dna,
  ShieldCheck,
  TrendingDown
} from 'lucide-react';
import { ProteinSource, DietaryPreference } from '../types/protein';
import { PROTEIN_SOURCES } from '../data/proteinData';

interface StackItem {
  product: ProteinSource;
  servings: number;
}

export const DailyStackBuilder: React.FC = () => {
  const [targetWeightKg, setTargetWeightKg] = useState<number>(70);
  const [fitnessGoal, setFitnessGoal] = useState<'build' | 'maintain' | 'cut'>('build');
  const [dietPreference, setDietPreference] = useState<DietaryPreference>('Eggetarian');
  const [copied, setCopied] = useState<boolean>(false);

  // Target protein in grams
  const targetProteinGrams = useMemo(() => {
    const multiplier = fitnessGoal === 'build' ? 2.0 : fitnessGoal === 'cut' ? 2.2 : 1.5;
    return Math.round(targetWeightKg * multiplier);
  }, [targetWeightKg, fitnessGoal]);

  // Initial smart default stack based on diet
  const [customStack, setCustomStack] = useState<StackItem[]>(() => {
    const soya = PROTEIN_SOURCES.find(p => p.id === 'food-soya-chunks-fortune')!;
    const eggs = PROTEIN_SOURCES.find(p => p.id === 'food-whole-eggs')!;
    const amulWhey = PROTEIN_SOURCES.find(p => p.id === 'supp-amul-whey-protein-sachets-60') || PROTEIN_SOURCES.find(p => p.id === 'supp-nakpro-perform-whey-conc-1kg')!;
    const buttermilk = PROTEIN_SOURCES.find(p => p.id === 'supp-amul-protein-buttermilk')!;

    return [
      { product: soya, servings: 1 },        // 26g protein, ~₹6.50
      { product: eggs, servings: 2 },        // 25.2g protein, ~₹26.00
      { product: amulWhey, servings: 1 },    // 25g protein, ~₹70.00
      { product: buttermilk, servings: 1 },  // 15g protein, ~₹25.00
    ].filter(Boolean);
  });

  // Calculate totals
  const totalProtein = useMemo(() => {
    return customStack.reduce((sum, item) => sum + (item.product.protein_per_serving_g * item.servings), 0);
  }, [customStack]);

  const totalDailyCost = useMemo(() => {
    return customStack.reduce((sum, item) => {
      const costPerServing = (item.product.price_inr / (item.product.total_protein_g / item.product.protein_per_serving_g));
      return sum + (costPerServing * item.servings);
    }, 0);
  }, [customStack]);

  const totalCalories = useMemo(() => {
    return customStack.reduce((sum, item) => sum + (item.product.calories_per_serving * item.servings), 0);
  }, [customStack]);

  const monthlyCost = totalDailyCost * 30;

  // Auto-generate optimal budget stack
  const generateOptimalBudgetStack = () => {
    const available = PROTEIN_SOURCES.filter(p => {
      if (dietPreference === 'Vegan') return p.diet === 'Vegan';
      if (dietPreference === 'Vegetarian') return p.diet === 'Vegetarian' || p.diet === 'Vegan';
      if (dietPreference === 'Eggetarian') return p.diet !== 'Non-Veg';
      return true;
    });

    const newStack: StackItem[] = [];
    let currentProtein = 0;

    // 1. Add foundational whole food (e.g. Soya or Chicken or Eggs)
    const cheapWholeFood = available.find(p => p.category === 'Whole Foods');
    if (cheapWholeFood) {
      newStack.push({ product: cheapWholeFood, servings: 1 });
      currentProtein += cheapWholeFood.protein_per_serving_g;
    }

    // 2. Add egg or secondary food if applicable
    if (dietPreference === 'Eggetarian') {
      const eggs = available.find(p => p.id === 'food-whole-eggs');
      if (eggs) {
        newStack.push({ product: eggs, servings: 2 });
        currentProtein += eggs.protein_per_serving_g * 2;
      }
    } else if (dietPreference === 'Non-Veg') {
      const chicken = available.find(p => p.id === 'food-chicken-breast');
      if (chicken) {
        newStack.push({ product: chicken, servings: 1.5 });
        currentProtein += chicken.protein_per_serving_g * 1.5;
      }
      const eggs = available.find(p => p.id === 'food-whole-eggs');
      if (eggs && currentProtein < targetProteinGrams) {
        newStack.push({ product: eggs, servings: 2 });
        currentProtein += eggs.protein_per_serving_g * 2;
      }
    }

    // 3. Add 1 serving of Trustified Whey or Plant Isolate
    const powder = available.find(p => p.category === 'Whey Protein' || p.category === 'Plant Protein');
    if (powder && currentProtein < targetProteinGrams) {
      newStack.push({ product: powder, servings: 1 });
      currentProtein += powder.protein_per_serving_g;
    }

    // 4. Add dairy beverage if vegetarian
    const dairyDrink = available.find(p => p.category === 'Dairy Beverage');
    if (dairyDrink && currentProtein < targetProteinGrams) {
      newStack.push({ product: dairyDrink, servings: 1 });
      currentProtein += dairyDrink.protein_per_serving_g;
    }

    setCustomStack(newStack);
  };

  const updateServings = (index: number, delta: number) => {
    setCustomStack(prev => {
      const copy = [...prev];
      const newServings = Math.max(0.5, copy[index].servings + delta);
      copy[index].servings = Math.round(newServings * 10) / 10;
      return copy;
    });
  };

  const removeItem = (index: number) => {
    setCustomStack(prev => prev.filter((_, i) => i !== index));
  };

  const handleAddProduct = (product: ProteinSource) => {
    setCustomStack(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item => item.product.id === product.id ? { ...item, servings: item.servings + 1 } : item);
      }
      return [...prev, { product, servings: 1 }];
    });
  };

  const copyPlanToClipboard = () => {
    const text = `=== MY OPTIMAL PROTEIN DIET PLAN ===\n` +
      `Target: ${targetProteinGrams}g Protein/day | Cost: ₹${totalDailyCost.toFixed(1)}/day (₹${monthlyCost.toFixed(0)}/month)\n\n` +
      customStack.map((item, idx) => 
        `${idx + 1}. ${item.product.name} — ${item.servings}x serving (${(item.product.protein_per_serving_g * item.servings).toFixed(1)}g protein, ${item.product.calories_per_serving * item.servings} kcal) @ ₹${((item.product.price_inr / (item.product.total_protein_g / item.product.protein_per_serving_g)) * item.servings).toFixed(1)}`
      ).join('\n') +
      `\n\nTotal Protein: ${totalProtein.toFixed(1)}g / ${targetProteinGrams}g\nTotal Calories: ${totalCalories} kcal\nGenerated via Protein Searcher`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-800/60 text-xs font-mono text-cyan-300 mb-3">
          <Calculator className="w-3.5 h-3.5" /> SMART BUDGET STACK PLANNER
        </div>
        <h2 className="text-2xl sm:text-3xl font-black font-display text-white">
          Hit Your Protein Target for the <span className="gradient-text-emerald">Lowest Daily Cost</span>
        </h2>
        <p className="text-xs sm:text-sm text-slate-300 mt-2">
          Calculate your exact daily requirement and combine whole foods with Trustified supplements for peak biological value at minimum ₹/month.
        </p>
      </div>

      {/* Calculator Configurator Card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 p-6 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-5">
          <h3 className="font-bold text-white text-base flex items-center gap-2">
            <Calculator className="w-4 h-4 text-emerald-400" />
            <span>1. Set Your Metrics</span>
          </h3>

          {/* Bodyweight */}
          <div>
            <div className="flex justify-between text-xs mb-1.5">
              <span className="text-slate-400">Your Body Weight:</span>
              <span className="font-bold text-white font-mono">{targetWeightKg} kg</span>
            </div>
            <input
              type="range"
              min="40"
              max="130"
              value={targetWeightKg}
              onChange={(e) => setTargetWeightKg(Number(e.target.value))}
              className="w-full accent-emerald-500 cursor-pointer"
            />
          </div>

          {/* Fitness Goal */}
          <div>
            <label className="text-xs text-slate-400 block mb-1.5">Fitness Goal:</label>
            <div className="grid grid-cols-3 gap-1.5">
              <button
                onClick={() => setFitnessGoal('cut')}
                className={`py-1.5 px-2 rounded-lg text-xs font-semibold border transition-all ${
                  fitnessGoal === 'cut'
                    ? 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                    : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-white'
                }`}
              >
                Fat Loss (2.2g)
              </button>
              <button
                onClick={() => setFitnessGoal('build')}
                className={`py-1.5 px-2 rounded-lg text-xs font-semibold border transition-all ${
                  fitnessGoal === 'build'
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                    : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-white'
                }`}
              >
                Muscle (2.0g)
              </button>
              <button
                onClick={() => setFitnessGoal('maintain')}
                className={`py-1.5 px-2 rounded-lg text-xs font-semibold border transition-all ${
                  fitnessGoal === 'maintain'
                    ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40'
                    : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-white'
                }`}
              >
                Maintain (1.5g)
              </button>
            </div>
          </div>

          {/* Diet Preference */}
          <div>
            <label className="text-xs text-slate-400 block mb-1.5">Dietary Filter:</label>
            <select
              value={dietPreference}
              onChange={(e) => setDietPreference(e.target.value as DietaryPreference)}
              className="w-full bg-slate-950 border border-slate-800 text-white rounded-xl px-3 py-2 text-xs font-medium outline-none focus:border-emerald-500"
            >
              <option value="Eggetarian">Eggetarian (Eggs + Dairy + Plant)</option>
              <option value="Vegetarian">Pure Vegetarian (Dairy + Plant)</option>
              <option value="Vegan">100% Vegan (Plant Only)</option>
              <option value="Non-Veg">Non-Vegetarian (Chicken + Fish + Eggs)</option>
            </select>
          </div>

          {/* Target Output */}
          <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800/80">
            <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 block">
              Recommended Daily Target
            </span>
            <div className="flex items-baseline gap-1 mt-0.5">
              <span className="text-3xl font-black font-display text-emerald-400">
                {targetProteinGrams}
              </span>
              <span className="text-xs font-mono text-slate-400">grams protein / day</span>
            </div>
          </div>

          {/* Generate Button */}
          <button
            onClick={generateOptimalBudgetStack}
            className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-slate-950 font-bold text-xs transition-all shadow-md shadow-emerald-500/20"
          >
            <Sparkles className="w-4 h-4" />
            <span>Auto-Generate Cheapest Stack</span>
          </button>
        </div>

        {/* Stack Items & Budget Breakdown */}
        <div className="lg:col-span-2 space-y-4">
          {/* Summary Stat Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800">
              <span className="text-[10px] uppercase font-mono text-slate-400 block">Current Protein</span>
              <div className="flex items-baseline gap-1">
                <span className={`text-xl font-bold font-mono ${totalProtein >= targetProteinGrams ? 'text-emerald-400' : 'text-amber-400'}`}>
                  {totalProtein.toFixed(1)}g
                </span>
                <span className="text-[10px] text-slate-500">/ {targetProteinGrams}g</span>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800">
              <span className="text-[10px] uppercase font-mono text-slate-400 block">Daily Spend</span>
              <div className="text-xl font-bold font-mono text-white">
                ₹{totalDailyCost.toFixed(1)}
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800">
              <span className="text-[10px] uppercase font-mono text-slate-400 block">Monthly Budget</span>
              <div className="text-xl font-bold font-mono text-emerald-400">
                ₹{monthlyCost.toFixed(0)}
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800">
              <span className="text-[10px] uppercase font-mono text-slate-400 block">Calories</span>
              <div className="text-xl font-bold font-mono text-slate-300">
                {totalCalories} kcal
              </div>
            </div>
          </div>

          {/* List of items in current stack */}
          <div className="rounded-2xl bg-slate-900/90 border border-slate-800 overflow-hidden">
            <div className="p-4 border-b border-slate-800 flex items-center justify-between">
              <h4 className="font-bold text-white text-sm">Active Protein Stack Items</h4>
              <button
                onClick={copyPlanToClipboard}
                className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition-all border border-slate-700"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied!' : 'Copy Diet Plan'}</span>
              </button>
            </div>

            <div className="divide-y divide-slate-800/80 p-2">
              {customStack.map((item, idx) => {
                const itemProtein = item.product.protein_per_serving_g * item.servings;
                const costPerServing = (item.product.price_inr / (item.product.total_protein_g / item.product.protein_per_serving_g));
                const itemCost = costPerServing * item.servings;

                return (
                  <div key={idx} className="p-3 flex items-center justify-between gap-3 hover:bg-slate-950/40 rounded-xl transition-colors">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[10px] text-emerald-400 uppercase font-semibold">
                          {item.product.brand}
                        </span>
                        <span className="text-[10px] px-1.5 py-0.2 rounded bg-slate-800 text-slate-400">
                          {item.product.category}
                        </span>
                      </div>
                      <div className="font-semibold text-white text-xs sm:text-sm line-clamp-1">
                        {item.product.name}
                      </div>
                      <div className="text-[11px] text-slate-400 font-mono mt-0.5">
                        {itemProtein.toFixed(1)}g protein &bull; {item.product.calories_per_serving * item.servings} kcal &bull; ₹{item.product.price_per_gram_protein.toFixed(2)}/g
                      </div>
                    </div>

                    {/* Quantity controls */}
                    <div className="flex items-center gap-2">
                      <div className="flex items-center bg-slate-950 border border-slate-800 rounded-lg p-0.5">
                        <button
                          onClick={() => updateServings(idx, -0.5)}
                          className="p-1 text-slate-400 hover:text-white transition-colors"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-2 text-xs font-mono font-bold text-white">
                          {item.servings}x
                        </span>
                        <button
                          onClick={() => updateServings(idx, 0.5)}
                          className="p-1 text-slate-400 hover:text-white transition-colors"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="text-right w-16 font-mono font-bold text-xs text-white">
                        ₹{itemCost.toFixed(1)}
                      </div>

                      <button
                        onClick={() => removeItem(idx)}
                        className="p-1.5 text-slate-500 hover:text-rose-400 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Quick Add Recommendations */}
          <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800/80">
            <span className="text-xs font-semibold text-slate-400 block mb-2">
              Add More High-Value Sources to Your Stack:
            </span>
            <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
              {PROTEIN_SOURCES.slice(0, 8).map(p => (
                <button
                  key={p.id}
                  onClick={() => handleAddProduct(p)}
                  className="shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 hover:border-emerald-500 text-xs text-slate-200 transition-all font-medium"
                >
                  <Plus className="w-3 h-3 text-emerald-400" />
                  <span>{p.name.split(' ')[0]} {p.name.split(' ')[1]}</span>
                  <span className="text-[10px] text-emerald-400 font-mono">₹{p.price_per_gram_protein.toFixed(2)}/g</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
