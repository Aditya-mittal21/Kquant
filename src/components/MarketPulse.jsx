import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { Sparkles, TrendingDown, TrendingUp, Loader2 } from 'lucide-react';

const MarketPulse = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [currentPrice, setCurrentPrice] = useState(0);
  const [priceChange, setPriceChange] = useState(0);
  const [percentChange, setPercentChange] = useState(0);
  const [referencePrice, setReferencePrice] = useState(0);

  // Parse Stooq CSV into chart-compatible format
  const parseStooqCSV = (csv) => {
    const lines = csv.trim().split('\n');
    const headers = lines[0].split(',');
    const dateIdx = headers.findIndex(h => h.trim() === 'Date');
    const closeIdx = headers.findIndex(h => h.trim() === 'Close');
    if (dateIdx === -1 || closeIdx === -1) throw new Error('Bad CSV');
    const oneYearAgo = new Date();
    oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1);
    const rows = [];
    for (let i = 1; i < lines.length; i++) {
      const parts = lines[i].split(',');
      const dateStr = parts[dateIdx]?.trim();
      const closeStr = parts[closeIdx]?.trim();
      if (!dateStr || !closeStr || closeStr === 'null' || closeStr === 'N/D') continue;
      const date = new Date(dateStr);
      if (isNaN(date.getTime()) || date < oneYearAgo) continue;
      rows.push({ timestamp: Math.floor(date.getTime() / 1000), close: parseFloat(closeStr) });
    }
    rows.sort((a, b) => a.timestamp - b.timestamp);
    return {
      chart: { result: [{ timestamp: rows.map(r => r.timestamp), indicators: { quote: [{ close: rows.map(r => r.close) }] } }], error: null }
    };
  };

  useEffect(() => {
    const fetchRealData = async () => {
      try {
        let result = null;

        if (import.meta.env.DEV) {
          // Dev: try Yahoo Finance via Vite proxy, fall back to Stooq via Vite proxy
          try {
            const res = await fetch('/api/finance/v8/finance/chart/^BSESN?range=1y&interval=1d');
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            const json = await res.json();
            if (!json?.chart?.result) throw new Error('Bad Yahoo response');
            result = json;
          } catch {
            // Stooq fallback for dev
            const stooqRes = await fetch('/api/stooq/q/d/l/?s=%5Ebsesn&i=d');
            if (!stooqRes.ok) throw new Error('Stooq also failed');
            const csv = await stooqRes.text();
            result = parseStooqCSV(csv);
          }
        } else {
          // Production: use Netlify serverless function (handles Stooq + Yahoo server-side)
          const res = await fetch('/api/market-data');
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          result = await res.json();
          if (!result?.chart?.result) throw new Error('Invalid API response');
        }

        const chartData = result.chart.result[0];
        const timestamps = chartData.timestamp;
        const prices = chartData.indicators.quote[0].close;

        const formattedData = [];
        for (let i = 0; i < timestamps.length; i++) {
          if (prices[i] !== null && prices[i] !== undefined) {
            const date = new Date(timestamps[i] * 1000);
            formattedData.push({
              date: date.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' }),
              price: Math.round(prices[i])
            });
          }
        }

        setData(formattedData);
        if (formattedData.length > 0) {
          const latestPrice = formattedData[formattedData.length - 1].price;
          const oldestPrice = formattedData[0].price;
          setCurrentPrice(latestPrice);
          setReferencePrice(oldestPrice);
          setPriceChange(latestPrice - oldestPrice);
          setPercentChange(((latestPrice - oldestPrice) / oldestPrice) * 100);
        }
        setLoading(false);
      } catch (err) {
        console.error('Failed to fetch market data:', err);
        setError(true);
        setLoading(false);
      }
    };

    fetchRealData();
  }, []);

  const isPositive = priceChange >= 0;

  return (
    <section style={{ padding: '4rem 2rem', maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}>
      
      {/* Title Badge */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        style={{ marginBottom: '3rem', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
      >
        <Sparkles size={32} />
        <span className="brutal-badge" style={{ 
          fontSize: '2rem', 
          backgroundColor: '#4ade80', 
          padding: '0.5rem 1.5rem',
          transform: 'rotate(-1deg)'
        }}>
          REALTIME MARKET PULSE
        </span>
        <Sparkles size={32} />
      </motion.div>

      {/* Chart Box */}
      <motion.div 
        className="brutal-box"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        style={{ padding: '2rem 1rem 1rem', background: '#ffffff' }}
      >
        {loading ? (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '400px' }}>
            <Loader2 size={48} className="lucide-spin" style={{ animation: 'spin 2s linear infinite', marginBottom: '1rem' }} />
            <p style={{ fontFamily: 'var(--font-heading)', fontWeight: 'bold' }}>FETCHING LIVE TICKER DATA...</p>
          </div>
        ) : error ? (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '400px', gap: '1rem' }}>
            <span style={{ fontSize: '3rem' }}>📡</span>
            <p style={{ fontFamily: 'var(--font-heading)', fontWeight: 'bold', fontSize: '1.2rem' }}>MARKET DATA UNAVAILABLE</p>
            <p style={{ color: '#6b7280', fontFamily: 'Inter, sans-serif', maxWidth: '320px' }}>Live data could not be fetched right now. Please try refreshing the page.</p>
            <button
              onClick={() => { setError(false); setLoading(true); window.location.reload(); }}
              style={{ fontFamily: 'var(--font-heading)', fontWeight: 'bold', padding: '0.5rem 1.5rem', background: '#ffd800', border: '3px solid #000', boxShadow: '3px 3px 0 #000', cursor: 'pointer', fontSize: '0.9rem' }}
            >
              RETRY
            </button>
          </div>
        ) : (
          <>
            <div style={{ marginBottom: '2rem' }}>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', textTransform: 'none' }}>BSE Sensex (^BSESN)</h3>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}>
                <span style={{ fontSize: '1.8rem', fontWeight: 'bold' }}>₹{currentPrice.toLocaleString('en-IN')}</span>
                <span className="brutal-badge" style={{ 
                  backgroundColor: isPositive ? '#10b981' : '#ef4444', 
                  color: 'white',
                  boxShadow: '2px 2px 0px #000',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.25rem'
                }}>
                  {isPositive ? <TrendingUp size={16} /> : <TrendingDown size={16} />} 
                  {isPositive ? '+' : ''}{percentChange.toFixed(2)}% ({isPositive ? '+' : ''}{priceChange.toLocaleString('en-IN')})
                </span>
              </div>
              <div style={{ marginTop: '1rem' }}>
                <span className="brutal-badge" style={{ backgroundColor: '#fde047', boxShadow: '2px 2px 0px #000' }}>1 Year Chart</span>
              </div>
            </div>

            <div style={{ width: '100%', height: 400 }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data} margin={{ top: 10, right: 0, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={isPositive ? "#86efac" : "#fca5a5"} stopOpacity={0.8}/>
                      <stop offset="95%" stopColor={isPositive ? "#86efac" : "#fca5a5"} stopOpacity={0.1}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="date" hide={false} tick={{fontSize: 12, fontFamily: 'Inter'}} axisLine={{ stroke: '#000', strokeWidth: 2 }} tickLine={false} minTickGap={30} />
                  <YAxis hide={true} domain={['dataMin - 1000', 'dataMax + 1000']} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#fff', 
                      border: '4px solid #000',
                      borderRadius: '8px',
                      boxShadow: '4px 4px 0px #000',
                      fontFamily: 'Space Grotesk',
                      fontWeight: '700'
                    }}
                    formatter={(value) => [`₹${value.toLocaleString('en-IN')}`, "Sensex"]}
                  />
                  <ReferenceLine y={referencePrice} stroke="#6b7280" strokeDasharray="5 5" strokeWidth={2} />
                  <Area 
                    type="monotone" 
                    dataKey="price" 
                    stroke="#000000" 
                    strokeWidth={3}
                    fillOpacity={1} 
                    fill="url(#colorPrice)" 
                    activeDot={{ r: 8, stroke: '#000', strokeWidth: 3, fill: '#ffd800' }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </>
        )}
      </motion.div>
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
};

export default MarketPulse;
