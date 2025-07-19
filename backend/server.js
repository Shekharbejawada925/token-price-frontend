// Entry point for Node.js server
const express = require('express');
const bodyParser = require('body-parser');
const app = require('./app');
const PORT = process.env.PORT || 5000;

app.use(bodyParser.json());
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
