
import React, { useEffect, useState } from 'react';
import { LightningIcon } from './Icons';

interface PriceData {
  pair: string;
  price: number;
  change: number;
}

interface PriceTickerProps {
  activePairs: string[];
}

const PriceTicker: React.FC<PriceTickerProps> = ({ activePairs }) => {
  const [prices, setPrices] = useState<PriceData[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const pairsToWatch = activePairs.length > 0 ? activePairs : ['EURUSD-OTCq', 'GBPUSD-OTCq', 'BRLUSD-OTCq', 'XAUUSD-OTCq'];
    
    const initialPrices = pairsToWatch.map(pair => ({
      pair,
      price: 1.0000 + (Math.random() * 0.5),
      change: (Math.random() - 0.5) * 0.15
    }));
    setPrices(initialPrices);

    const priceInterval = setInterval(() => {
      setPrices(prev => prev.map(p => ({
        ...p,
        price: p.price + (Math.random() - 0.5) * 0.0001,
        change: p.change + (Math.random() - 0.5) * 0.005
      })));
    }, 2000);

    const cycleInterval = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % pairsToWatch.length);
    }, 4000);

    return () => {
      clearInterval(priceInterval);
      clearInterval(cycleInterval);
    };
  }, [activePairs]);

  if (prices.length === 0) return null;

  const current = prices[currentIndex];
  const isPositive = current.change >= 0;

  return (
    <div className="w-full bg-boss-bg/90 backdrop-blur-md border-b border-boss-accent/20 h-10 flex items-center overflow-hidden relative z-50">
      <div className="absolute left-0 top-0 bottom-0 px-3 bg-boss-accent/10 border-r border-boss-accent/20 flex items-center z-10">
        <LightningIcon className="w-3 h-3 text-boss-accent animate-pulse mr-2" />
        <span className="text-[9px] font-black uppercase tracking-widest text-boss-accent">BOSS FEED</span>
      </div>
      
      <div className="flex-1 flex items-center justify-center">
        <div key={current.pair} className="flex items-center space-x-4 animate-in fade-in slide-in-from-right-4 duration-500">
          <span className="text-[10px] font-black text-white tracking-tighter uppercase font-mono">{current.pair}</span>
          <span className="text-[11px] font-mono font-black text-boss-accent">
            {current.price.toFixed(5)}
          </span>
          <span className={`text-[8px] font-black px-1.5 py-0.5 rounded-full ${isPositive ? 'bg-boss-success/20 text-boss-success' : 'bg-boss-danger/20 text-boss-danger'}`}>
            {isPositive ? '▲' : '▼'} {Math.abs(current.change).toFixed(3)}%
          </span>
        </div>
      </div>

      <div className="absolute right-0 top-0 bottom-0 px-3 flex items-center pointer-events-none">
        <div className="flex space-x-1">
          {prices.slice(0, 4).map((_, i) => (
            <div 
              key={i} 
              className={`w-1 h-1 rounded-full transition-all duration-300 ${i === (currentIndex % 4) ? 'bg-boss-accent w-3' : 'bg-slate-700'}`} 
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default PriceTicker;
