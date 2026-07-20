// ===================== MOCK DATA (mirrors Kite screenshots) =====================

const WATCHLIST = [
  { sym: "SBIN",       tag: "",       chg: 13.10, pct: 1.27, ltp: 1044.30, up: true },
  { sym: "RELIANCE",   tag: "EVENT",  chg: 30.60, pct: 2.36, ltp: 1327.20, up: true },
  { sym: "TMPV",       tag: "",       chg: 3.80,  pct: 1.15, ltp: 335.60,  up: true },
  { sym: "JSWSTEEL",   tag: "EVENT",  chg: 16.30, pct: 1.33, ltp: 1237.30, up: true },
  { sym: "ICICIBANK",  tag: "EVENT",  chg: 26.10, pct: 1.84, ltp: 1444.30, up: true },
  { sym: "NIFTY BANK", tag: "INDEX",  chg: 939.15,pct: 1.63, ltp: 58521.40,up: true },
];

const GAINERS = [
  { sym: "ECLERX",    exch: "NSE", ltp: 1979.80, pct: 12.51 },
  { sym: "AIIL",      exch: "NSE", ltp: 571.00,  pct: 9.88  },
  { sym: "FEDERALBNK",exch: "NSE", ltp: 349.00,  pct: 6.86  },
  { sym: "KALYANKJIL",exch: "NSE", ltp: 574.40,  pct: 5.09  },
  { sym: "AFCONS",    exch: "NSE", ltp: 299.75,  pct: 5.03  },
  { sym: "TECHM",     exch: "NSE", ltp: 1572.90, pct: 4.14  },
  { sym: "BHARATFORG",exch: "NSE", ltp: 2190.50, pct: 4.08  },
  { sym: "AEGISLOG",  exch: "NSE", ltp: 1349.10, pct: 3.98  },
];

const LOSERS = [
  { sym: "CEATLTD",  exch: "NSE", ltp: 3549.90, pct: -7.30 },
  { sym: "WELCORP",  exch: "NSE", ltp: 1581.50, pct: -6.09 },
  { sym: "KIRLOSENG",exch: "NSE", ltp: 2255.70, pct: -5.86 },
  { sym: "EMMVEE",   exch: "NSE", ltp: 345.05,  pct: -5.56 },
  { sym: "VIJAYA",   exch: "NSE", ltp: 1341.30, pct: -5.04 },
  { sym: "HFCL",     exch: "NSE", ltp: 213.17,  pct: -5.00 },
  { sym: "GALLANTT", exch: "NSE", ltp: 651.70,  pct: -4.99 },
  { sym: "CPPLUS",   exch: "NSE", ltp: 3614.40, pct: -4.88 },
];

const EARNINGS_CAL = [
  { name: "JSW Steel Ltd.", tag: "JSWSTEEL", date: "Fri, 17 Jul" },
  { name: "Reliance Industries Ltd.", tag: "RELIANCE", date: "Fri, 17 Jul" },
  { name: "PIL ITALICA Lifestyle Ltd.", tag: "PILITA", date: "Fri, 17 Jul" },
  { name: "The Federal Bank Ltd.", tag: "FEDERALBNK", date: "Fri, 17 Jul" },
  { name: "Amal Ltd.", tag: "AMAL", date: "Fri, 17 Jul" },
  { name: "Mantra Capital Ltd.", tag: "MANTRA", date: "Fri, 17 Jul" },
  { name: "Havells India Ltd.", tag: "HAVELLS", date: "Fri, 17 Jul" },
  { name: "Lake Shore Realty Ltd.", tag: "LAKESHORE", date: "Fri, 17 Jul" },
  { name: "Jayaswal Neco Industries Ltd.", tag: "JAYNECOIND", date: "Fri, 17 Jul" },
  { name: "Poonawalla Fincorp Ltd.", tag: "POONAWALLA", date: "Fri, 17 Jul" },
];

const ECON_CAL = [
  { date: "Mon, 20 Jul", dot: "red",  event: "Core Sector", prev: 0.47, actual: "-" },
  { date: "Mon, 20 Jul", dot: "blue", event: "FDI Net Inflows", prev: 6.58, actual: "-" },
  { date: "Mon, 20 Jul", dot: "blue", event: "Broad Money Supply (M3)", prev: 12.95, actual: "-" },
  { date: "Mon, 20 Jul", dot: "blue", event: "Current Account Balance", prev: -1.29, actual: "-" },
  { date: "Mon, 20 Jul", dot: "blue", event: "Corporate Bond Issuance", prev: -32.64, actual: "-" },
];

const IPO_LIVE = [
  { name: "Caliber Mining and Logistics", tag: "CMLL", date: "Fri, 17 Jul - Tue, 21 Jul", live: true },
  { name: "Sotefin Bharat", tag: "SOTEFIN", date: "Thu, 16 Jul - Mon, 20 Jul", highlight: true },
  { name: "Dignity Education Vision Interna...", tag: "", date: "Mon, 13 Jul - Fri, 24 Jul" },
];

const IPO_UPCOMING = [
  { name: "Gulf Lloyds (India)", tag: "GULF", date: "Mon, 20 Jul - Wed, 22 Jul" },
  { name: "NSE", tag: "NSE", date: "To be announced" },
  { name: "Reliance Jio", tag: "JIO", date: "To be announced" },
  { name: "Acko", tag: "ACKO", date: "To be announced" },
  { name: "OYO", tag: "OYO", date: "To be announced" },
  { name: "Parle Products", tag: "PARLE", date: "To be announced" },
  { name: "MakeMyTrip", tag: "MAKEMYTRIP", date: "To be announced" },
  { name: "BOAT", tag: "BOAT", date: "To be announced" },
];

const IPO_BIDS = [
  { sym: "CMLL", name: "Caliber Mining And Logistics", date: "17ᵗʰ — 21ˢᵗ Jul", price: "402 - 424", min: "14840", qty: "35 Qty.", status: "apply" },
  { sym: "SOTEFIN", name: "Sotefin Bharat Limited", sme: true, date: "16ᵗʰ — 20ᵗʰ Jul", price: "178 - 187", min: "224400", qty: "1200 Qty.", status: "apply" },
  { sym: "KNACK", name: "Knack Packaging", date: "1ˢᵗ — 3ʳᵈ Jul", price: "161 - 170", min: "14960", qty: "88 Qty.", status: "closed" },
  { sym: "KUSUMGAR", name: "Kusumgar", date: "8ᵗʰ — 10ᵗʰ Jul", price: "398 - 419", min: "14665", qty: "35 Qty.", status: "closed" },
  { sym: "LASERPOWER", name: "Laser Power & Infra", date: "9ᵗʰ — 13ᵗʰ Jul", price: "203 - 214", min: "14980", qty: "70 Qty.", status: "closed" },
  { sym: "ALPINETEX", name: "Alpine Texworld", date: "14ᵗʰ — 16ᵗʰ Jul", price: "100 - 105", min: "14910", qty: "142 Qty.", status: "closed" },
];

const SCREENER = [
  { sym: "360ONE",    ltp: 1113.70,  pct: 3.00,  cap: "43,975"  },
  { sym: "3MINDIA",   ltp: 34870.00, pct: -1.62, cap: "39,929"  },
  { sym: "AADHARHFC", ltp: 517.25,   pct: 0.45,  cap: "22,521"  },
  { sym: "AARTIIND",  ltp: 493.95,   pct: -2.14, cap: "18,300"  },
  { sym: "AAVAS",     ltp: 1481.40,  pct: -1.29, cap: "11,900"  },
  { sym: "ABB",       ltp: 7506.00,  pct: -2.11, cap: "1,62,481"},
  { sym: "ABBOTINDIA",ltp: 28055.00, pct: 0.66,  cap: "59,222"  },
  { sym: "ACC",       ltp: 1377.70,  pct: 0.32,  cap: "25,789"  },
];

const FUNDS_ROWS = [
  { label: "Available margin", value: "0.00", highlight: true },
  { label: "Used margin", value: "0.00" },
  { label: "Available cash", value: "0.00" },
  { label: "Opening balance", value: "0.00" },
  { label: "Payin", value: "0.00" },
  { label: "Payout", value: "0.00" },
  { label: "SPAN", value: "0.00" },
  { label: "Delivery margin", value: "0.00" },
];

const SYMBOL_MAP = {
  "NIFTY BANK": "^NSEBANK",
  "TMPV": null,
};

function resolveTicker(sym) {
  if (Object.prototype.hasOwnProperty.call(SYMBOL_MAP, sym)) return SYMBOL_MAP[sym];
  return sym + ".NS";
}

const MARKET_OVERVIEW = {
  labels: ["Oct 25","","","Jan 26","","","Apr 26","","","Jul 26"],
  data: [230,238,232,245,248,240,252,258,250,246,255,262,258,265,260,254,248,225,210,222,228,224,230,226,232,236,232,238]
};