require('dotenv').config();

const mongoose = require('mongoose');
const app = require('./src/app');

const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  // Fail fast in production; avoids running a “half-configured” server.
  // eslint-disable-next-line no-console
  console.error('Missing required env var: MONGODB_URI');
  process.exit(1);
}

async function start() {
  try {
    await mongoose.connect(MONGODB_URI, {
      autoIndex: process.env.NODE_ENV !== 'production'
    });

    // eslint-disable-next-line no-console
    console.log('MongoDB connected');

    const server = app.listen(PORT, () => {
      // eslint-disable-next-line no-console
      console.log(`Server listening on port ${PORT}`);
    });

    // Graceful shutdown
    const shutdown = async (signal) => {
      // eslint-disable-next-line no-console
      console.log(`${signal} received. Shutting down...`);
      server.close(async () => {
        await mongoose.connection.close(false);
        process.exit(0);
      });
    };

    process.on('SIGTERM', () => shutdown('SIGTERM'));
    process.on('SIGINT', () => shutdown('SIGINT'));
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error('Failed to start server:', err);
    process.exit(1);
  }
}

start();
