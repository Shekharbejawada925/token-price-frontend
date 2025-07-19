import { useState } from 'react';

const networks = ['ethereum', 'polygon', 'arbitrum', 'base', 'optimism', 'avalanche'];

export default function Home() {
  const [token, setToken] = useState('ETH');
  const [network, setNetwork] = useState('ethereum');
  const [timestamp, setTimestamp] = useState(Math.floor(Date.now() / 1000));
  const [price, setPrice] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function fetchPrice() {
    setLoading(true);
    setError(null);
    setPrice(null);

    try {
      const res = await fetch(`/api/price?token=${token}&network=${network}&timestamp=${timestamp}`);
      const data = await res.json();

      if (res.ok) {
        setPrice(data.price);
      } else {
        setError(data.error || 'Failed to fetch price');
      }
    } catch (err) {
      setError('Network error');
    }

    setLoading(false);
  }

  return (
    <div style={{ padding: 20, fontFamily: 'Arial, sans-serif' }}>
      <h1>Historical Token Price Oracle</h1>

      <div style={{ marginBottom: 10 }}>
        <label>Token Symbol:</label>
        <input
          type="text"
          value={token}
          onChange={e => setToken(e.target.value.toUpperCase())}
          style={{ marginLeft: 10, textTransform: 'uppercase' }}
        />
      </div>

      <div style={{ marginBottom: 10 }}>
        <label>Network:</label>
        <select value={network} onChange={e => setNetwork(e.target.value)} style={{ marginLeft: 10 }}>
          {networks.map(net => (
            <option key={net} value={net}>
              {net}
            </option>
          ))}
        </select>
      </div>

      <div style={{ marginBottom: 10 }}>
        <label>Timestamp (Unix seconds):</label>
        <input
          type="number"
          value={timestamp}
          onChange={e => setTimestamp(Number(e.target.value))}
          style={{ marginLeft: 10 }}
        />
      </div>

      <button onClick={fetchPrice} disabled={loading} style={{ marginTop: 10 }}>
        {loading ? 'Fetching...' : 'Get Price'}
      </button>

      {price !== null && (
        <p style={{ marginTop: 20 }}>
          Price at <strong>{new Date(timestamp * 1000).toLocaleString()}</strong>: <strong>${price.toFixed(4)}</strong>
        </p>
      )}

      {error && <p style={{ marginTop: 20, color: 'red' }}>{error}</p>}
    </div>
  );
}
