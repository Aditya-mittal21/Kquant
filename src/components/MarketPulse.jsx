import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { Sparkles, TrendingDown, TrendingUp, Loader2 } from 'lucide-react';

const MarketPulse = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPrice, setCurrentPrice] = useState(0);
  const [priceChange, setPriceChange] = useState(0);
  const [percentChange, setPercentChange] = useState(0);
  const [referencePrice, setReferencePrice] = useState(0);

  useEffect(() => {
    const fetchRealData = async () => {
      try {
        // In dev: use Vite proxy. In production: use Netlify serverless function (no CORS issues)
        const url = import.meta.env.DEV
          ? '/api/finance/v8/finance/chart/^BSESN?range=1y&interval=1d'
          : '/api/market-data';

        const response = await fetch(url);
        if (!response.ok) throw new Error(`HTTP error ${response.status}`);
        const result = await response.json();

        if (!result?.chart?.result) throw new Error('Invalid data from API');

        const chartData = result.chart.result[0];
        const timestamps = chartData.timestamp;
        const prices = chartData.indicators.quote[0].close;

        const formattedData = [];
        for (let i = 0; i < timestamps.length; i++) {
          if (prices[i] !== null) {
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
      } catch (error) {
        console.error("Failed to fetch market data:", error);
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
