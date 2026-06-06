import React from 'react';
import { FaExchangeAlt, FaShieldAlt, FaInfoCircle } from 'react-icons/fa';

export default function SubstitutionsCard({ substitutions }) {
  const hasSubstitutions = substitutions && substitutions.length > 0;

  return (
    <div className="glass-panel rounded-2xl p-6 border border-violet-500/10 flex flex-col gap-5 text-left h-full">
      <div>
        <h2 className="text-xl font-bold bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent flex items-center gap-2">
          <FaExchangeAlt className="text-violet-400 text-sm" /> Smart Substitutions
        </h2>
        <p className="text-xs text-slate-400 mt-1">AI-suggested alternatives for dietary preferences and restrictions.</p>
      </div>

      <hr className="border-slate-800" />

      {hasSubstitutions ? (
        <div className="flex flex-col gap-3 overflow-y-auto max-h-[300px] pr-1">
          {substitutions.map((sub, index) => (
            <div 
              key={index}
              className="p-3.5 bg-slate-900/40 border border-slate-800/80 rounded-xl flex items-center justify-between gap-3 text-xs md:text-sm"
            >
              <div className="flex flex-col gap-1.5 flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-slate-400 line-through font-medium">{sub.original}</span>
                  <span className="text-slate-500">→</span>
                  <span className="text-emerald-400 font-bold bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-lg">
                    {sub.alternative}
                  </span>
                </div>
                <span className="text-[10px] text-violet-400 font-medium flex items-center gap-1">
                  <FaShieldAlt className="text-[9px]" /> {sub.reason}
                </span>
              </div>
              
              <div className="w-8 h-8 rounded-lg bg-violet-950/20 border border-violet-800/30 flex items-center justify-center text-violet-400 flex-shrink-0" title="Alternative applied">
                <FaInfoCircle className="text-sm" />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex-1 flex flex-col items-center justify-center text-center p-8 bg-slate-900/20 border border-dashed border-slate-800 rounded-xl min-h-[160px]">
          <div className="w-12 h-12 rounded-full bg-slate-900 flex items-center justify-center border border-slate-800 text-slate-500 mb-3">
            <FaShieldAlt className="text-lg" />
          </div>
          <h3 className="text-sm font-semibold text-slate-300">Allergy-Safe & Optimized</h3>
          <p className="text-xs text-slate-500 max-w-xs mt-1">
            No ingredients conflict with your allergies. Standard ingredients can be used safely!
          </p>
        </div>
      )}
    </div>
  );
}
