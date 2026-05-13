const express = require('express');
const config = require('./config');
const logger = require('./middleware/logger');
const errorHandler = require('./middleware/errorHandler');
const healthRouter = require('./routes/health');
const usersRouter = require('./routes/users');

const app = express();

app.use(express.json());
app.use(logger);

app.get('/', (req, res) => {
  res.json({ message: 'Hello, World!', app: config.appName });
});

app.use('/health', healthRouter);
app.use('/users', usersRouter);

app.use(errorHandler);

app.listen(config.port, () => {
  console.log(`[${config.env}] Server running on port ${config.port}`);
});
