// Main frontend page
import { useState } from 'react';

export default function Home() {
  const [token, setToken] = useState('');
  const [timestamp, setTimestamp] = useState('');
  const [network, setNetwork] = useState('ethereum');
  const [result, setResult] = useState<any>(null);

  const handleSubmit = async () => {
    const res = await fetch('http://localhost:5000/price', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token, network, timestamp }),
    });
    const data = await res.json();
    setResult(data);
  };

  return (
    <div className="p-6 max-w-md mx-auto">
      <input placeholder="Token Address" onChange={e => setToken(e.target.value)} className="border p-2 w-full mb-2" />
      <input placeholder="Timestamp" onChange={e => setTimestamp(e.target.value)} className="border p-2 w-full mb-2" />
      <select onChange={e => setNetwork(e.target.value)} className="border p-2 w-full mb-2">
        <option value="ethereum">Ethereum</option>
        <option value="polygon">Polygon</option>
      </select>
      <button onClick={handleSubmit} className="bg-blue-500 text-white px-4 py-2 rounded">Get Price</button>

      {result && (
        <div className="mt-4 p-2 border">
          <p><strong>Price:</strong> {result.price}</p>
          <p><strong>Source:</strong> {result.source}</p>
        </div>
      )}
    </div>
  );
}
