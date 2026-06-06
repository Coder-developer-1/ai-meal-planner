import React, { useState, useEffect } from 'react';
import { FaShoppingCart, FaCheck, FaUndo } from 'react-icons/fa';

export default function GroceryListCard({ initialItems }) {
  const [items, setItems] = useState([]);

  // Sync state with prop updates (when meal plan is regenerated)
  useEffect(() => {
    if (initialItems) {
      setItems(initialItems.map(item => ({ ...item, checked: false })));
    }
  }, [initialItems]);

  const toggleCheck = (name) => {
    setItems(items.map(item => 
      item.name === name ? { ...item, checked: !item.checked } : item
    ));
  };

  const handleCheckAll = () => {
    setItems(items.map(item => ({ ...item, checked: true })));
  };

  const handleReset = () => {
    setItems(items.map(item => ({ ...item, checked: false })));
  };

  if (!items || items.length === 0) return null;

  // Group by category
  const categories = items.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = [];
    }
    acc[item.category].push(item);
    return acc;
  }, {});

  const checkedCount = items.filter(i => i.checked).length;
  const totalCount = items.length;
  const completionPercent = totalCount > 0 ? Math.round((checkedCount / totalCount) * 100) : 0;

  return (
    <div className="glass-panel rounded-2xl p-6 border border-violet-500/10 flex flex-col gap-5 text-left h-full">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-xl font-bold bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent flex items-center gap-2">
            <FaShoppingCart className="text-violet-400 text-sm" /> Grocery Checklist
          </h2>
          <p className="text-xs text-slate-400 mt-1">Smart shopping list categorized for efficiency.</p>
        </div>
        
        <div className="flex gap-2">
          <button 
            type="button"
            onClick={handleCheckAll}
            className="text-[10px] bg-slate-800/80 hover:bg-slate-700/80 text-slate-300 font-semibold px-2.5 py-1.5 rounded-lg border border-slate-700/60 cursor-pointer transition-colors"
          >
            Check All
          </button>
          <button 
            type="button"
            onClick={handleReset}
            className="text-[10px] bg-slate-800/80 hover:bg-slate-755 hover:text-slate-200 text-slate-400 px-2 py-1.5 rounded-lg border border-slate-700/60 cursor-pointer transition-colors flex items-center gap-1"
            title="Reset Checklist"
          >
            <FaUndo className="text-[8px]" /> Reset
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="flex flex-col gap-1.5">
        <div className="flex justify-between text-xs text-slate-400">
          <span>Items Acquired</span>
          <span className="font-semibold text-violet-400">{checkedCount} of {totalCount} ({completionPercent}%)</span>
        </div>
        <div className="w-full h-1 bg-slate-900 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-violet-500 to-indigo-500 transition-all duration-300"
            style={{ width: `${completionPercent}%` }}
          />
        </div>
      </div>

      <hr className="border-slate-800" />

      {/* Categorized list items */}
      <div className="flex flex-col gap-4 overflow-y-auto max-h-[360px] pr-1">
        {Object.entries(categories).map(([categoryName, catItems]) => (
          <div key={categoryName} className="flex flex-col gap-2">
            <h3 className="text-xs font-bold uppercase text-slate-500 tracking-wider">
              {categoryName}
            </h3>
            <div className="flex flex-col gap-1.5">
              {catItems.map((item) => (
                <div 
                  key={item.name}
                  onClick={() => toggleCheck(item.name)}
                  className={`flex items-center justify-between p-2.5 rounded-xl border cursor-pointer select-none transition-all duration-200 ${
                    item.checked 
                      ? 'bg-slate-900/20 border-slate-800/40 opacity-50' 
                      : 'bg-slate-900/60 border-slate-800/80 hover:border-slate-700/60'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {/* Checkbox custom styled */}
                    <div className={`w-5 h-5 rounded-md border flex items-center justify-center transition-all ${
                      item.checked 
                        ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.2)]' 
                        : 'border-slate-700 bg-slate-950'
                    }`}>
                      {item.checked && <FaCheck className="text-[10px]" />}
                    </div>
                    <span className={`text-xs md:text-sm transition-all ${
                      item.checked ? 'line-through text-slate-500' : 'text-slate-300'
                    }`}>
                      {item.name}
                    </span>
                  </div>
                  <span className="text-xs text-slate-400 font-semibold bg-slate-800/50 py-0.5 px-2 rounded-md border border-slate-800">
                    {item.quantity}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
