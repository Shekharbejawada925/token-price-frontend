exports.getPrice = (req, res) => {
  const { token, network, timestamp } = req.body;

  if (!token || !network || !timestamp) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  res.json({
    price: 0.9998,
    source: 'mock' // This is just for testing response format
  });
};
