import React from 'react';
import { FaLightbulb, FaMagic } from 'react-icons/fa';

export default function SmartInsightsCard({ insights }) {
  if (!insights || insights.length === 0) return null;

  return (
    <div className="glass-panel rounded-2xl p-6 border border-violet-500/10 flex flex-col gap-5 text-left h-full">
      <div>
        <h2 className="text-xl font-bold bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent flex items-center gap-2">
          <FaLightbulb className="text-violet-400 text-sm" /> AI Smart Insights
        </h2>
        <p className="text-xs text-slate-400 mt-1">Recommendations to optimize budget, prep time, and nutrition.</p>
      </div>

      <hr className="border-slate-800" />

      <div className="flex flex-col gap-3">
        {insights.map((insight, index) => {
          // Highlight first element differently if budget warning or match exists
          const isHighlight = index === 0;
          return (
            <div 
              key={index}
              className={`p-3.5 rounded-xl border flex items-start gap-3 text-xs leading-relaxed transition-all ${
                isHighlight 
                  ? 'bg-violet-950/20 border-violet-500/20 text-slate-200' 
                  : 'bg-slate-900/40 border-slate-800/80 text-slate-400 hover:border-slate-800'
              }`}
            >
              <div className={`mt-0.5 w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0 ${
                isHighlight 
                  ? 'bg-violet-600/20 text-violet-400' 
                  : 'bg-slate-850 text-amber-400'
              }`}>
                {isHighlight ? <FaMagic className="text-[10px]" /> : <FaLightbulb className="text-[10px]" />}
              </div>
              <p className="flex-1">{insight}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
