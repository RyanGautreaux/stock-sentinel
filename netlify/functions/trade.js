exports.handler = async (event) => {
  const h = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Content-Type': 'application/json'
  };
  if (event.httpMethod === 'OPTIONS') return { statusCode: 200, headers: h, body: '' };
  if (event.httpMethod !== 'POST') return { statusCode: 405, headers: h, body: '{"error":"Method not allowed"}' };

  try {
    const body = JSON.parse(event.body);
    const { action, apiKey, apiSecret } = body;
    const base = 'https://paper-api.alpaca.markets';
    const auth = { 'APCA-API-KEY-ID': apiKey, 'APCA-API-SECRET-KEY': apiSecret };

    if (action === 'get_account') {
      const r = await fetch(`${base}/v2/account`, { headers: auth });
      return { statusCode: r.status, headers: h, body: JSON.stringify(await r.json()) };
    }
    if (action === 'get_positions') {
      const r = await fetch(`${base}/v2/positions`, { headers: auth });
      return { statusCode: r.status, headers: h, body: JSON.stringify(await r.json()) };
    }
    if (action === 'get_orders') {
      const r = await fetch(`${base}/v2/orders?status=all&limit=50&direction=desc`, { headers: auth });
      return { statusCode: r.status, headers: h, body: JSON.stringify(await r.json()) };
    }
    if (action === 'check_asset') {
      const sym = body.symbol;
      if (!sym || !/^[A-Z]{1,5}$/.test(sym)) return { statusCode: 200, headers: h, body: JSON.stringify({ tradable: false }) };
      try {
        const r = await fetch(`${base}/v2/assets/${sym}`, { headers: auth });
        if (!r.ok) return { statusCode: 200, headers: h, body: JSON.stringify({ tradable: false }) };
        const a = await r.json();
        return { statusCode: 200, headers: h, body: JSON.stringify({ tradable: a.tradable && a.status === 'active', symbol: a.symbol, name: a.name }) };
      } catch { return { statusCode: 200, headers: h, body: JSON.stringify({ tradable: false }) }; }
    }
    if (action === 'place_order') {
      const { symbol, qty, side, type, time_in_force } = body;
      if (!symbol || !/^[A-Z]{1,5}$/.test(symbol)) return { statusCode: 400, headers: h, body: '{"error":"Invalid ticker"}' };
      const q = parseInt(qty);
      if (!q || q < 1 || q > 100) return { statusCode: 400, headers: h, body: '{"error":"Qty must be 1-100 whole shares"}' };
      if (!['buy','sell'].includes(side)) return { statusCode: 400, headers: h, body: '{"error":"Side must be buy or sell"}' };
      // Server-side sell check
      if (side === 'sell') {
        const pr = await fetch(`${base}/v2/positions/${symbol}`, { headers: auth });
        if (!pr.ok) return { statusCode: 400, headers: h, body: JSON.stringify({ error: `Cannot sell ${symbol} — no position` }) };
        const pos = await pr.json();
        if (Math.floor(parseFloat(pos.qty)) < q) return { statusCode: 400, headers: h, body: JSON.stringify({ error: `Only own ${Math.floor(parseFloat(pos.qty))} of ${symbol}` }) };
      }
      const r = await fetch(`${base}/v2/orders`, {
        method: 'POST', headers: { ...auth, 'Content-Type': 'application/json' },
        body: JSON.stringify({ symbol, qty: String(q), side, type: type || 'market', time_in_force: time_in_force || 'day' })
      });
      return { statusCode: r.status, headers: h, body: JSON.stringify(await r.json()) };
    }
    return { statusCode: 400, headers: h, body: JSON.stringify({ error: `Unknown action: ${action}` }) };
  } catch (e) {
    return { statusCode: 500, headers: h, body: JSON.stringify({ error: e.message }) };
  }
};
