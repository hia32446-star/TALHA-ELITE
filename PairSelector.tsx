
import React, { useState } from 'react';
import { CheckIcon, TrashIcon, ChartIcon, LightningIcon } from './Icons';

interface PairSelectorProps {
  pairs: string[];
  selectedPairs: string[];
  onTogglePair: (pair: string) => void;
  onSelectAll: () => void;
  onClearAll: () => void;
  minConfidence: number;
  setMinConfidence: (val: number) => void;
}

const PairSelector: React.FC<PairSelectorProps> = ({ 
  pairs, 
  selectedPairs, 
  onTogglePair, 
  onSelectAll, 
  onClearAll,
  minConfidence,
  setMinConfidence
}) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredPairs = pairs.filter(p => 
    p.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="glass-panel rounded-2xl p-4 mx-4 mb-24 border border-slate-700/50 shadow-lg">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <div className="p-1.5 bg-emerald-500/20 rounded-lg">
            <ChartIcon className="w-5 h-5 text-emerald-400" />
          </div>
          <h2 className="text-sm font-bold text-slate-300 tracking-wider uppercase">Trading Pairs</h2>
        </div>
        <span className="text-xs font-mono bg-slate-800 px-2 py-1 rounded text-slate-400 border border-slate-700">
          {pairs.length} pairs
        </span>
      </div>

      {/* Threshold & Search Controls */}
      <div className="space-y-4 mb-5">
        <div className="bg-slate-900/40 p-3 rounded-xl border border-slate-700/50">
            <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-2">
                    <LightningIcon className="w-3.5 h-3.5 text-indigo-400" />
                    <label className="text-[10px] font-black uppercase text-indigo-300 tracking-widest">Min Confidence</label>
                </div>
                <span className="text-xs font-black text-white font-mono">{minConfidence}%</span>
            </div>
            <input 
                type="range" 
                min="70" 
                max="99" 
                step="1"
                value={minConfidence}
                onChange={(e) => setMinConfidence(parseInt(e.target.value))}
                className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-500"
            />
        </div>

        <div className="relative">
            <input 
                type="text" 
                placeholder="Search pair name..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-slate-800/50 border border-slate-700 rounded-xl py-2.5 px-4 text-xs font-semibold text-slate-200 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/20 transition-all placeholder:text-slate-600"
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-slate-600"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
            </div>
        </div>
      </div>

      <div className="flex space-x-3 mb-4">
        <button 
          onClick={onSelectAll}
          className="flex-1 flex items-center justify-center space-x-2 py-2 px-4 rounded-lg bg-indigo-600/10 border border-indigo-500/20 hover:bg-indigo-600/20 active:scale-95 transition-all text-indigo-300 text-[11px] font-bold uppercase tracking-tighter"
        >
          <CheckIcon className="w-4 h-4" />
          <span>All</span>
        </button>
        <button 
          onClick={onClearAll}
          className="flex-1 flex items-center justify-center space-x-2 py-2 px-4 rounded-lg bg-red-500/5 border border-red-500/20 hover:bg-red-500/10 active:scale-95 transition-all text-red-400 text-[11px] font-bold uppercase tracking-tighter"
        >
          <TrashIcon className="w-4 h-4" />
          <span>Clear</span>
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3 max-h-[260px] overflow-y-auto pr-1">
        {filteredPairs.length > 0 ? filteredPairs.map((pair) => {
          const isSelected = selectedPairs.includes(pair);
          return (
            <button
              key={pair}
              onClick={() => onTogglePair(pair)}
              className={`py-3 px-2 rounded-lg text-[10px] font-black tracking-wide transition-all duration-200 border relative overflow-hidden uppercase ${
                isSelected 
                  ? 'bg-gradient-to-br from-indigo-600 to-blue-600 border-indigo-400 text-white shadow-lg shadow-indigo-500/20 scale-[1.02]' 
                  : 'bg-slate-800/50 border-slate-700 text-slate-500 hover:border-slate-600 hover:text-slate-300'
              }`}
            >
              {pair}
              {isSelected && (
                  <div className="absolute top-0 right-0 w-2 h-2 bg-white/20 rounded-bl-lg animate-pulse" />
              )}
            </button>
          );
        }) : (
            <div className="col-span-2 py-8 text-center">
                <p className="text-xs text-slate-600 font-bold uppercase italic tracking-widest">No matching pairs</p>
            </div>
        )}
      </div>
    </div>
  );
};

export default PairSelector;
