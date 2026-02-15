
export const calculateRSI = (prices: number[], periods: number = 14): number => {
  if (prices.length < periods + 1) return 50;
  let gains = 0;
  let losses = 0;
  for (let i = 0; i < periods; i++) {
    const diff = prices[prices.length - 1 - i] - prices[prices.length - 2 - i];
    if (diff >= 0) gains += diff;
    else losses -= diff;
  }
  if (losses === 0) return 100;
  const rs = gains / losses;
  return 100 - 100 / (1 + rs);
};

export const calculateMACD = (prices: number[]) => {
  const ema12 = calculateEMA(prices, 12);
  const ema26 = calculateEMA(prices, 26);
  const macdLine = ema12 - ema26;
  const signalLine = macdLine * 0.92; 
  return {
    macd: macdLine,
    signal: signalLine,
    histogram: macdLine - signalLine
  };
};

const calculateEMA = (prices: number[], periods: number): number => {
  const k = 2 / (periods + 1);
  let ema = prices[0];
  for (let i = 1; i < prices.length; i++) {
    ema = prices[i] * k + ema * (1 - k);
  }
  return ema;
};

export const calculateBollingerBands = (prices: number[], periods: number = 20, stdDev: number = 2) => {
  const slice = prices.slice(-periods);
  const mean = slice.reduce((a, b) => a + b, 0) / periods;
  const variance = slice.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / periods;
  const sd = Math.sqrt(variance);
  return {
    upper: mean + stdDev * sd,
    middle: mean,
    lower: mean - stdDev * sd
  };
};

export const calculateADX = (prices: number[], periods: number = 14): number => {
  let trendStrength = 0;
  for (let i = 1; i < Math.min(prices.length, periods); i++) {
    trendStrength += Math.abs(prices[prices.length - i] - prices[prices.length - i - 1]);
  }
  const avgMove = trendStrength / periods;
  const currentPrice = prices[prices.length - 1];
  return Math.min((avgMove / (currentPrice * 0.0008)) * 12, 100); 
};

export const calculateFibonacciLevels = (prices: number[], periods: number = 50) => {
  const slice = prices.slice(-periods);
  const high = Math.max(...slice);
  const low = Math.min(...slice);
  const diff = high - low;
  return {
    high,
    low,
    level618: high - (diff * 0.618),
    level382: high - (diff * 0.382),
    level500: high - (diff * 0.5)
  };
};

export const calculateWilliamsR = (prices: number[], periods: number = 14): number => {
  const slice = prices.slice(-periods);
  const high = Math.max(...slice);
  const low = Math.min(...slice);
  const current = prices[prices.length - 1];
  return ((high - current) / (high - low || 0.0001)) * -100;
};
