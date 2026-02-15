
export const OTC_PAIRS = [
  "USDTRY-OTCq", "CHFCCAD-OTCq", "NZDJPY-OTCq", "USDINR-OTCq",
  "USDPKR-OTCq", "BRLUSD-OTCq", "USDBDT-OTCq", "USDPHP-OTCq",
  "USDCOP-OTCq", "USDMXN-OTCq", "USDARS-OTCq", "USDIDR-OTCq",
  "EURUSD-OTCq", "GBPUSD-OTCq", "XAUUSD-OTCq", "NZDCAD-OTCq"
];

export const REAL_PAIRS = [
  "EUR/USD", "GBP/USD", "USD/JPY", "AUD/USD",
  "USD/CAD", "USD/CHF", "NZD/USD", "EUR/JPY",
  "GBP/JPY", "EUR/GBP", "AUD/JPY", "XAU/USD"
];

export const ANALYSIS_STEPS = [
  { id: 1, label: "Neural Link Establised", duration: 300 },
  { id: 2, label: "Scanning Oscillators...", duration: 500, hasValue: true, type: 'RSI' },
  { id: 3, label: "Calculating EMA Confluence...", duration: 400, hasValue: true, type: 'TREND' },
  { id: 4, label: "Divergence Check...", duration: 600, hasValue: true, type: 'MACD' },
  { id: 5, label: "Volatility Matrix...", duration: 400, hasValue: true, type: 'VOL' },
  { id: 6, label: "Final Confluence Mapping", duration: 300 },
];
