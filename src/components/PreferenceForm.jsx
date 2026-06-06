import React, { useState } from 'react';
import { 
  FaDollarSign, 
  FaUsers, 
  FaClock, 
  FaLeaf, 
  FaPlus, 
  FaTimes, 
  FaMagic, 
  FaShieldAlt 
} from 'react-icons/fa';

const QUICK_INGREDIENTS = ["Spinach", "Eggs", "Chicken", "Beans", "Rice", "Avocado", "Salmon", "Pasta", "Tofu", "Mushrooms"];

export default function PreferenceForm({ onGenerate, loading }) {
  const [budget, setBudget] = useState(40);
  const [peopleCount, setPeopleCount] = useState(2);
  const [dietType, setDietType] = useState('Vegetarian');
  const [ingredientInput, setIngredientInput] = useState('');
  const [ingredients, setIngredients] = useState(["Rice", "Spinach"]);
  const [cookingTime, setCookingTime] = useState(45);
  const [allergies, setAllergies] = useState([]);

  const handleAddIngredient = (e) => {
    e.preventDefault();
    const val = ingredientInput.trim();
    if (val && !ingredients.includes(val)) {
      setIngredients([...ingredients, val]);
      setIngredientInput('');
    }
  };

  const handleRemoveIngredient = (ing) => {
    setIngredients(ingredients.filter(i => i !== ing));
  };

  const toggleAllergy = (allergy) => {
    if (allergies.includes(allergy)) {
      setAllergies(allergies.filter(a => a !== allergy));
    } else {
      setAllergies([...allergies, allergy]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onGenerate({
      budget,
      peopleCount,
      dietType,
      availableIngredients: ingredients,
      cookingTime,
      allergies
    });
  };

  return (
    <form onSubmit={handleSubmit} className="glass-panel rounded-2xl p-6 md:p-8 flex flex-col gap-6 text-left border border-violet-500/10 ai-glow">
      <div>
        <h2 className="text-xl font-bold bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent flex items-center gap-2">
          <FaMagic className="text-violet-400 text-sm" /> Smart Preferences
        </h2>
        <p className="text-xs text-slate-400 mt-1">Configure your daily parameters to generate an optimized cooking dashboard.</p>
      </div>

      <hr className="border-slate-800" />

      {/* Diet Type selection */}
      <div className="flex flex-col gap-2">
        <label className="text-sm font-semibold text-slate-300">Dietary Preference</label>
        <div className="grid grid-cols-3 gap-2 bg-slate-900/60 p-1 rounded-xl border border-slate-800">
          {['Vegetarian', 'Vegan', 'Non-Vegetarian'].map((type) => {
            const isActive = dietType === type;
            return (
              <button
                key={type}
                type="button"
                onClick={() => setDietType(type)}
                className={`py-2 px-1 text-xs md:text-sm font-medium rounded-lg transition-all duration-200 cursor-pointer ${
                  isActive 
                    ? 'bg-violet-600/20 text-violet-300 border border-violet-500/30 shadow-[0_0_10px_rgba(139,92,246,0.15)]' 
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40 border border-transparent'
                }`}
              >
                {type === 'Vegetarian' && <span className="inline-block mr-1 text-emerald-400">🌱</span>}
                {type === 'Vegan' && <span className="inline-block mr-1 text-teal-400">🥗</span>}
                {type === 'Non-Vegetarian' && <span className="inline-block mr-1 text-rose-400">🍖</span>}
                {type.split('-')[0]}
              </button>
            );
          })}
        </div>
      </div>

      {/* Budget and Number of People Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Budget input */}
        <div className="flex flex-col gap-2">
          <div className="flex justify-between items-center">
            <label className="text-sm font-semibold text-slate-300 flex items-center gap-1">
              <FaDollarSign className="text-violet-400" /> Target Budget
            </label>
            <span className="text-sm font-bold text-violet-400">${budget}</span>
          </div>
          <input
            type="range"
            min="15"
            max="150"
            step="5"
            value={budget}
            onChange={(e) => setBudget(Number(e.target.value))}
            className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-violet-500"
          />
          <div className="flex justify-between text-[10px] text-slate-500">
            <span>$15 min</span>
            <span>$150 max</span>
          </div>
        </div>

        {/* Number of People */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold text-slate-300 flex items-center gap-1">
            <FaUsers className="text-violet-400" /> People Count
          </label>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setPeopleCount(Math.max(1, peopleCount - 1))}
              className="w-10 h-10 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 text-slate-300 flex items-center justify-center font-bold text-lg transition-colors cursor-pointer"
            >
              -
            </button>
            <div className="flex-1 h-10 bg-slate-900/60 rounded-xl border border-slate-800 flex items-center justify-center font-bold text-slate-200">
              {peopleCount} {peopleCount === 1 ? 'person' : 'people'}
            </div>
            <button
              type="button"
              onClick={() => setPeopleCount(peopleCount + 1)}
              className="w-10 h-10 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 text-slate-300 flex items-center justify-center font-bold text-lg transition-colors cursor-pointer"
            >
              +
            </button>
          </div>
        </div>
      </div>

      {/* Cooking Time Limit */}
      <div className="flex flex-col gap-2">
        <div className="flex justify-between items-center">
          <label className="text-sm font-semibold text-slate-300 flex items-center gap-1.5">
            <FaClock className="text-violet-400" /> Max Cooking Time
          </label>
          <span className="text-sm font-bold text-violet-400">{cookingTime} min</span>
        </div>
        <input
          type="range"
          min="15"
          max="120"
          step="5"
          value={cookingTime}
          onChange={(e) => setCookingTime(Number(e.target.value))}
          className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-violet-500"
        />
        <div className="flex justify-between text-[10px] text-slate-500">
          <span>15 min</span>
          <span>120 min</span>
        </div>
      </div>

      {/* Available Ingredients (Tag Input) */}
      <div className="flex flex-col gap-2">
        <label className="text-sm font-semibold text-slate-300">Available Ingredients</label>
        <div className="flex flex-wrap gap-1.5 p-2 bg-slate-900/60 rounded-xl border border-slate-800 min-h-[45px] items-center">
          {ingredients.map((ing) => (
            <span 
              key={ing}
              className="inline-flex items-center gap-1 px-2 py-1 text-xs bg-slate-800 text-slate-300 rounded-lg border border-slate-700"
            >
              {ing}
              <button 
                type="button" 
                onClick={() => handleRemoveIngredient(ing)}
                className="hover:text-rose-400 text-[10px] cursor-pointer"
              >
                <FaTimes />
              </button>
            </span>
          ))}
          {ingredients.length === 0 && (
            <span className="text-xs text-slate-500 italic pl-1">No ingredients added yet...</span>
          )}
        </div>

        {/* Input box */}
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Add e.g. Broccoli, Milk"
            value={ingredientInput}
            onChange={(e) => setIngredientInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAddIngredient(e)}
            className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-violet-500"
          />
          <button
            type="button"
            onClick={handleAddIngredient}
            className="px-3 py-2 bg-slate-800 border border-slate-700 hover:bg-slate-700 text-slate-300 rounded-xl text-sm transition-colors flex items-center justify-center cursor-pointer"
          >
            <FaPlus />
          </button>
        </div>

        {/* Quick add section */}
        <div className="flex flex-col gap-1.5 mt-1">
          <span className="text-[10px] text-slate-500">Quick Add:</span>
          <div className="flex flex-wrap gap-1">
            {QUICK_INGREDIENTS.filter(item => !ingredients.includes(item)).slice(0, 6).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setIngredients([...ingredients, item])}
                className="text-[10px] bg-slate-900 hover:bg-slate-800 border border-slate-800/80 hover:border-slate-700 text-slate-400 hover:text-slate-200 px-2 py-0.5 rounded-full transition-colors cursor-pointer"
              >
                + {item}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Allergies / Restrictions Checkbox Badges */}
      <div className="flex flex-col gap-2">
        <label className="text-sm font-semibold text-slate-300 flex items-center gap-1.5">
          <FaShieldAlt className="text-violet-400" /> Allergies & Exclusions
        </label>
        <div className="grid grid-cols-2 gap-2">
          {['Gluten', 'Dairy', 'Nuts', 'Seafood'].map((allergy) => {
            const hasAllergy = allergies.includes(allergy);
            return (
              <button
                key={allergy}
                type="button"
                onClick={() => toggleAllergy(allergy)}
                className={`py-2 px-3 text-xs text-left font-medium rounded-xl border transition-all duration-200 flex items-center justify-between cursor-pointer ${
                  hasAllergy
                    ? 'bg-rose-500/10 text-rose-300 border-rose-500/30'
                    : 'bg-slate-900/40 text-slate-400 border-slate-800 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                <span>{allergy}-Free</span>
                <span className={`w-1.5 h-1.5 rounded-full ${hasAllergy ? 'bg-rose-400 shadow-[0_0_6px_rgba(244,63,94,0.8)]' : 'bg-slate-700'}`} />
              </button>
            );
          })}
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full mt-2 py-3 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 disabled:from-slate-800 disabled:to-slate-800 disabled:text-slate-500 text-white font-bold rounded-xl shadow-lg hover:shadow-violet-900/30 active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer border border-violet-400/20"
      >
        {loading ? (
          <>
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            Generating plan...
          </>
        ) : (
          <>
            <FaMagic /> Generate Meal Plan
          </>
        )}
      </button>
    </form>
  );
}
