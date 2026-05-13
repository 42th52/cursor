const express = require('express');
const config = require('./config');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'Hello, World!', app: config.appName });
});

app.listen(config.port, () => {
  console.log(`[${config.env}] Server running on port ${config.port}`);
});
