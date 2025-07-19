export default async function handler(req, res) {
    // Replace with your backend server URL
    const backendUrl = 'http://localhost:3000/api/price';
  
    const query = new URLSearchParams(req.query).toString();
    const fetchUrl = `${backendUrl}?${query}`;
  
    try {
      const response = await fetch(fetchUrl);
      const data = await response.json();
      res.status(response.status).json(data);
    } catch (error) {
      res.status(500).json({ error: 'Failed to proxy request' });
    }
  }
  