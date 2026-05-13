const express = require('express');
const config = require('./config');
const healthRouter = require('./routes/health');
const usersRouter = require('./routes/users');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'Hello, World!', app: config.appName });
});

app.use('/health', healthRouter);
app.use('/users', usersRouter);

app.listen(config.port, () => {
  console.log(`[${config.env}] Server running on port ${config.port}`);
});
