// Fetches BSE Sensex data from Stooq (no auth needed, reliable)
async function fetchFromStooq() {
  const response = await fetch('https://stooq.com/q/d/l/?s=%5Ebsesn&i=d', {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      'Referer': 'https://stooq.com',
      'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
    },
  });

  if (!response.ok) throw new Error(`Stooq returned ${response.status}`);
  const csv = await response.text();

  const lines = csv.trim().split('\n');
  if (lines.length < 2) throw new Error('No data from Stooq');

  const headers = lines[0].split(',');
  const dateIdx = headers.findIndex(h => h.trim() === 'Date');
  const closeIdx = headers.findIndex(h => h.trim() === 'Close');
  if (dateIdx === -1 || closeIdx === -1) throw new Error('Unexpected Stooq CSV format: ' + lines[0]);

  const oneYearAgo = new Date();
  oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1);

  const rows = [];
  for (let i = 1; i < lines.length; i++) {
    const parts = lines[i].split(',');
    if (parts.length <= Math.max(dateIdx, closeIdx)) continue;
    const dateStr = parts[dateIdx].trim();
    const closeStr = parts[closeIdx].trim();
    if (!dateStr || !closeStr || closeStr === 'null' || closeStr === 'N/D') continue;

    const date = new Date(dateStr);
    if (isNaN(date.getTime()) || date < oneYearAgo) continue;

    rows.push({ timestamp: Math.floor(date.getTime() / 1000), close: parseFloat(closeStr) });
  }

  if (rows.length === 0) throw new Error('No valid data from Stooq after filtering');
  rows.sort((a, b) => a.timestamp - b.timestamp);

  return {
    chart: {
      result: [{
        timestamp: rows.map(r => r.timestamp),
        indicators: { quote: [{ close: rows.map(r => r.close) }] },
      }],
      error: null,
    },
  };
}

// Fetches from Yahoo Finance using the crumb/cookie auth flow
async function fetchFromYahoo() {
  // Step 1: Get cookies from Yahoo Finance
  const initRes = await fetch('https://finance.yahoo.com/', {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
    },
  });

  const setCookieHeader = initRes.headers.get('set-cookie') || '';
  const cookieStr = setCookieHeader.split(',').map(c => c.split(';')[0].trim()).join('; ');

  // Step 2: Get crumb token
  const crumbRes = await fetch('https://query1.finance.yahoo.com/v1/test/getcrumb', {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      'Cookie': cookieStr,
      'Accept': 'text/plain',
    },
  });

  const crumb = (await crumbRes.text()).trim();
  if (!crumb || crumb === 'Unauthorized' || crumb.startsWith('{')) {
    throw new Error('Could not obtain Yahoo Finance crumb');
  }

  // Step 3: Fetch chart data with crumb
  const yahooUrl = `https://query1.finance.yahoo.com/v8/finance/chart/%5EBSESN?range=1y&interval=1d&crumb=${encodeURIComponent(crumb)}`;
  const dataRes = await fetch(yahooUrl, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      'Accept': 'application/json',
      'Cookie': cookieStr,
    },
  });

  if (!dataRes.ok) throw new Error(`Yahoo Finance returned HTTP ${dataRes.status}`);
  const json = await dataRes.json();
  if (!json?.chart?.result) throw new Error('Invalid response structure from Yahoo Finance');
  return json;
}

export default async (request) => {
  let data = null;
  const errors = {};

  // Try Stooq first (no auth required, more reliable from server)
  try {
    data = await fetchFromStooq();
  } catch (e) {
    errors.stooq = e.message;
    console.error('[market-data] Stooq failed:', e.message);

    // Fall back to Yahoo Finance with crumb auth
    try {
      data = await fetchFromYahoo();
    } catch (e2) {
      errors.yahoo = e2.message;
      console.error('[market-data] Yahoo Finance failed:', e2.message);

      return new Response(JSON.stringify({ error: 'All data sources failed', details: errors }), {
        status: 500,
        headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
      });
    }
  }

  return new Response(JSON.stringify(data), {
    status: 200,
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
      'Cache-Control': 'public, max-age=300',
    },
  });
};

export const config = { path: '/api/market-data' };
