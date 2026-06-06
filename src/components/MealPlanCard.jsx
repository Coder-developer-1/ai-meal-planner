import React, { useState } from 'react';
import { 
  FaClock, 
  FaUtensils, 
  FaBreadSlice, 
  FaEgg, 
  FaLeaf, 
  FaPepperHot, 
  FaFish, 
  FaDrumstickBite, 
  FaChevronDown, 
  FaChevronUp, 
  FaCoffee 
} from 'react-icons/fa';

// Icon resolver based on string
const getMealIcon = (iconName) => {
  const iconProps = { className: "text-violet-400 text-xl" };
  switch (iconName) {
    case 'FaToast':
      return <FaBreadSlice {...iconProps} />;
    case 'FaBowl':
    case 'FaBowlFood':
    case 'FaRice':
      return <FaLeaf {...iconProps} />;
    case 'FaIceCream':
      return <FaCoffee {...iconProps} />;
    case 'FaSalad':
      return <FaLeaf {...iconProps} />;
    case 'FaWrap':
      return <FaUtensils {...iconProps} />;
    case 'FaPasta':
      return <FaUtensils {...iconProps} />;
    case 'FaPepper':
      return <FaPepperHot {...iconProps} />;
    case 'FaEgg':
      return <FaEgg {...iconProps} />;
    case 'FaFish':
      return <FaFish {...iconProps} />;
    case 'FaMeat':
      return <FaDrumstickBite {...iconProps} />;
    default:
      return <FaUtensils {...iconProps} />;
  }
};

export default function MealPlanCard({ meals }) {
  const [expandedMeal, setExpandedMeal] = useState(null);

  if (!meals) return null;

  const toggleExpand = (mealKey) => {
    if (expandedMeal === mealKey) {
      setExpandedMeal(null);
    } else {
      setExpandedMeal(mealKey);
    }
  };

  const mealTypes = [
    { key: 'breakfast', label: 'Breakfast', data: meals.breakfast },
    { key: 'lunch', label: 'Lunch', data: meals.lunch },
    { key: 'dinner', label: 'Dinner', data: meals.dinner }
  ];

  return (
    <div className="glass-panel rounded-2xl p-6 border border-violet-500/10 flex flex-col gap-6 text-left">
      <div>
        <h2 className="text-xl font-bold bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent flex items-center gap-2">
          <FaUtensils className="text-violet-400 text-sm" /> Today's Meal Plan
        </h2>
        <p className="text-xs text-slate-400 mt-1">Your personalized daily recipes. Click a meal to reveal cooking instructions.</p>
      </div>

      <hr className="border-slate-800" />

      <div className="flex flex-col gap-4">
        {mealTypes.map(({ key, label, data }) => {
          if (!data) return null;
          const isExpanded = expandedMeal === key;

          return (
            <div 
              key={key} 
              className={`glass-panel rounded-xl p-4 transition-all duration-300 border ${
                isExpanded 
                  ? 'border-violet-500/30 bg-violet-950/10 shadow-[0_4px_20px_rgba(139,92,246,0.1)]' 
                  : 'border-slate-800/80 bg-slate-900/20 hover:border-slate-700/80'
              }`}
            >
              <div 
                onClick={() => toggleExpand(key)}
                className="flex items-center justify-between cursor-pointer select-none"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-slate-800/80 flex items-center justify-center border border-slate-700/60">
                    {getMealIcon(data.icon)}
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-violet-400 tracking-wider">
                      {label}
                    </span>
                    <h3 className="text-base font-semibold text-slate-200 mt-0.5 leading-snug">
                      {data.name}
                    </h3>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1 text-xs text-slate-400 bg-slate-800/60 py-1 px-2.5 rounded-lg border border-slate-700/40">
                    <FaClock className="text-[10px] text-violet-400" /> {data.prepTime} min
                  </span>
                  <button className="text-slate-400 hover:text-slate-200">
                    {isExpanded ? <FaChevronUp className="text-xs" /> : <FaChevronDown className="text-xs" />}
                  </button>
                </div>
              </div>

              <p className="text-xs text-slate-400 mt-3 pl-1 leading-relaxed">
                {data.description}
              </p>

              {/* Ingredients Pills */}
              <div className="flex flex-wrap gap-1 mt-3 pl-1">
                {data.ingredients.map((ing, idx) => (
                  <span 
                    key={idx} 
                    className="text-[10px] bg-slate-800/40 border border-slate-800 text-slate-300 px-2 py-0.5 rounded-md"
                  >
                    {ing}
                  </span>
                ))}
              </div>

              {/* Collapsible Steps */}
              {isExpanded && (
                <div className="mt-4 pt-4 border-t border-slate-800/60 animate-fade-in">
                  <h4 className="text-xs font-bold uppercase text-slate-300 tracking-wider mb-2.5 pl-1">
                    Preparation Steps
                  </h4>
                  <ol className="flex flex-col gap-3 pl-1">
                    {data.instructions.map((step, idx) => (
                      <li key={idx} className="flex gap-3 text-xs leading-relaxed text-slate-400">
                        <span className="flex-shrink-0 w-5 h-5 rounded-full bg-violet-600/10 border border-violet-500/20 text-violet-400 font-bold flex items-center justify-center text-[10px]">
                          {idx + 1}
                        </span>
                        <span className="pt-0.5">{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
