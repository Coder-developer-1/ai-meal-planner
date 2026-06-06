import React from 'react';
import { FaChartBar, FaCheckCircle, FaExclamationCircle } from 'react-icons/fa';

export default function BudgetAnalysisCard({ data }) {
  if (!data) return null;

  const {
    targetBudget,
    estimatedCost,
    remainingBudget,
    isOverBudget,
    percent
  } = data;

  const getStatusBadge = () => {
    if (remainingBudget > 0) {
      return (
        <span className="inline-flex items-center gap-1.5 py-1 px-3 rounded-full text-xs font-semibold bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.15)]">
          <FaCheckCircle className="text-[10px]" /> Within Budget
        </span>
      );
    } else if (remainingBudget === 0) {
      return (
        <span className="inline-flex items-center gap-1.5 py-1 px-3 rounded-full text-xs font-semibold bg-amber-500/10 border border-amber-500/30 text-amber-400 shadow-[0_0_12px_rgba(245,158,11,0.15)]">
          <FaCheckCircle className="text-[10px]" /> At Budget
        </span>
      );
    } else {
      return (
        <span className="inline-flex items-center gap-1.5 py-1 px-3 rounded-full text-xs font-semibold bg-rose-500/10 border border-rose-500/30 text-rose-400 shadow-[0_0_12px_rgba(244,63,94,0.15)]">
          <FaExclamationCircle className="text-[10px]" /> Over Budget
        </span>
      );
    }
  };

  const getProgressColor = () => {
    if (isOverBudget) {
      return "from-rose-500 to-red-600";
    }
    if (percent >= 85) {
      return "from-amber-400 to-amber-500";
    }
    return "from-emerald-400 to-teal-500";
  };

  return (
    <div className="glass-panel rounded-2xl p-6 border border-violet-500/10 flex flex-col gap-5 text-left h-full">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-xl font-bold bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent flex items-center gap-2">
            <FaChartBar className="text-violet-400 text-sm" /> Budget Breakdown
          </h2>
          <p className="text-xs text-slate-400 mt-1">Real-time shopping estimation compared to limit.</p>
        </div>
        <div>
          {getStatusBadge()}
        </div>
      </div>

      <hr className="border-slate-800" />

      {/* Numerical grid */}
      <div className="grid grid-cols-3 gap-2 bg-slate-900/40 border border-slate-800/80 p-3.5 rounded-xl">
        <div className="flex flex-col gap-0.5 text-center">
          <span className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">Target</span>
          <span className="text-lg font-bold text-slate-200">${targetBudget.toFixed(2)}</span>
        </div>
        <div className="flex flex-col gap-0.5 text-center border-x border-slate-800">
          <span className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">Estimated</span>
          <span className="text-lg font-bold text-slate-200">${estimatedCost.toFixed(2)}</span>
        </div>
        <div className="flex flex-col gap-0.5 text-center">
          <span className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">Difference</span>
          <span className={`text-lg font-bold ${isOverBudget ? 'text-rose-400' : 'text-emerald-400'}`}>
            {isOverBudget ? '-' : '+'}${Math.abs(remainingBudget).toFixed(2)}
          </span>
        </div>
      </div>

      {/* Progress slider bar */}
      <div className="flex flex-col gap-2">
        <div className="flex justify-between text-xs text-slate-400">
          <span>Budget Capacity Utilization</span>
          <span className={`font-semibold ${isOverBudget ? 'text-rose-400' : 'text-emerald-400'}`}>
            {percent}%
          </span>
        </div>
        <div className="w-full h-3.5 bg-slate-900 rounded-full p-0.5 border border-slate-800 overflow-hidden">
          <div 
            className={`h-full rounded-full bg-gradient-to-r ${getProgressColor()} transition-all duration-500`}
            style={{ width: `${Math.min(percent, 100)}%` }}
          />
        </div>
        
        {isOverBudget && (
          <p className="text-[10px] text-rose-400 leading-relaxed pl-1 mt-1 font-medium flex items-center gap-1">
            <FaExclamationCircle /> You are exceeding your target budget by ${Math.abs(remainingBudget).toFixed(2)}. Look at Smart Insights below for potential savings!
          </p>
        )}
      </div>
    </div>
  );
}
