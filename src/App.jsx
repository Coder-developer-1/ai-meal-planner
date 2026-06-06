import React, { useState, useEffect } from 'react';
import PreferenceForm from './components/PreferenceForm';
import MealPlanCard from './components/MealPlanCard';
import GroceryListCard from './components/GroceryListCard';
import SubstitutionsCard from './components/SubstitutionsCard';
import BudgetAnalysisCard from './components/BudgetAnalysisCard';
import SmartInsightsCard from './components/SmartInsightsCard';
import { generateMealPlan } from './utils/mockGenerator';
import { FaMagic, FaUtensils, FaLeaf } from 'react-icons/fa';

export default function App() {
  const [mealPlan, setMealPlan] = useState(null);
  const [loading, setLoading] = useState(false);
  const [generationTrigger, setGenerationTrigger] = useState(0);

  // Generate initial meal plan on mount
  useEffect(() => {
    const defaultPrefs = {
      budget: 45,
      peopleCount: 2,
      dietType: 'Vegetarian',
      availableIngredients: ["Rice", "Spinach"],
      cookingTime: 45,
      allergies: ['Gluten']
    };
    const plan = generateMealPlan(defaultPrefs);
    setMealPlan(plan);
  }, []);

  const handleGenerate = (preferences) => {
    setLoading(true);
    // Simulate AI loading delay for premium UX
    setTimeout(() => {
      const plan = generateMealPlan(preferences);
      setMealPlan(plan);
      setLoading(false);
      // Trigger animations
      setGenerationTrigger(prev => prev + 1);
    }, 1200);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header section */}
      <header className="border-b border-slate-900 bg-slate-950/70 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-violet-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-violet-900/30">
              <FaUtensils className="text-white text-base" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-slate-100 tracking-tight text-lg">AuraMeal</span>
                <span className="bg-gradient-to-r from-violet-400 to-indigo-400 text-[10px] font-bold px-1.5 py-0.5 rounded-md text-violet-950 flex items-center gap-0.5 animate-pulse">
                  <FaMagic className="text-[8px]" /> AI
                </span>
              </div>
              <p className="text-[10px] text-slate-500 font-medium tracking-wide uppercase">Intelligent Culinary System</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden sm:inline-flex items-center gap-1.5 text-xs text-slate-400 bg-slate-900/80 px-3 py-1.5 rounded-xl border border-slate-800">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /> Core Engine Online
            </span>
          </div>
        </div>
      </header>

      {/* Main dashboard body */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
        {/* Intro Hero banner */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-violet-950/20 via-indigo-950/15 to-slate-950 border border-violet-500/10 p-6 sm:p-8 text-left">
          <div className="absolute right-0 top-0 w-96 h-96 bg-violet-600/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
          <div className="absolute left-1/3 bottom-0 w-64 h-64 bg-indigo-600/5 rounded-full blur-3xl pointer-events-none" />

          <h1 className="text-2xl sm:text-3.5xl font-extrabold text-slate-100 leading-tight tracking-tight max-w-2xl">
            Generate a personalized, <span className="bg-gradient-to-r from-violet-400 via-indigo-400 to-teal-400 bg-clip-text text-transparent">budget-optimized</span> daily cooking schedule.
          </h1>
          <p className="text-sm text-slate-400 mt-2 max-w-xl leading-relaxed">
            Our AI Culinary engine dynamically crafts delicious recipes, scales shopping lists based on headcounts, runs substitute analysis, and offers tips to minimize grocery waste.
          </p>
        </div>

        {/* Dashboard grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Preferences Column */}
          <div className="lg:col-span-4 flex flex-col gap-6 sticky top-24">
            <PreferenceForm onGenerate={handleGenerate} loading={loading} />
          </div>

          {/* Outputs Column */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            {loading ? (
              <div className="glass-panel rounded-2xl p-16 border border-violet-500/10 flex flex-col items-center justify-center min-h-[500px]">
                <div className="relative flex items-center justify-center w-24 h-24 mb-6">
                  {/* Glowing spinning ring */}
                  <div className="absolute inset-0 rounded-full border-4 border-violet-500/10 border-t-violet-500 animate-spin" />
                  <div className="absolute inset-2 rounded-full border-4 border-indigo-500/10 border-b-indigo-500 animate-spin [animation-duration:1.5s]" />
                  <FaMagic className="text-violet-400 text-3xl animate-pulse" />
                </div>
                <h3 className="text-lg font-bold text-slate-200">Re-compiling Culinary Matrices...</h3>
                <p className="text-xs text-slate-500 max-w-xs mt-2 text-center leading-relaxed">
                  Analyzing cost items, looking up ingredient substitutes, and optimizing recipes for your preparation thresholds.
                </p>
              </div>
            ) : mealPlan ? (
              <div key={generationTrigger} className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in">
                {/* Left dashboard sub-col: Meal Plan Card */}
                <div className="md:col-span-2 lg:col-span-1 flex flex-col gap-6">
                  <MealPlanCard meals={mealPlan.meals} />
                  <SmartInsightsCard insights={mealPlan.insights} />
                </div>

                {/* Right dashboard sub-col: Budget, Subs, Groceries */}
                <div className="flex flex-col gap-6">
                  <BudgetAnalysisCard data={mealPlan.budgetAnalysis} />
                  <SubstitutionsCard substitutions={mealPlan.substitutions} />
                  <GroceryListCard initialItems={mealPlan.groceryList} />
                </div>
              </div>
            ) : (
              <div className="glass-panel rounded-2xl p-16 border border-slate-800 flex flex-col items-center justify-center text-center min-h-[500px]">
                <div className="w-16 h-16 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-500 mb-4">
                  <FaUtensils className="text-2xl" />
                </div>
                <h3 className="text-lg font-semibold text-slate-300">Engine Dormant</h3>
                <p className="text-xs text-slate-500 max-w-xs mt-1.5 leading-relaxed">
                  Initialize settings on the left and trigger the generation sequence to load your dashboard layout.
                </p>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950/40 py-6 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>© 2026 AuraMeal AI Inc. Crafted with React & Tailwind CSS.</p>
          <div className="flex gap-4">
            <span className="hover:text-slate-400 cursor-pointer">Security Protocol</span>
            <span className="hover:text-slate-400 cursor-pointer">Privacy Terms</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
