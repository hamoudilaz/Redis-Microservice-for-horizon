// src/config.ts
import { Connection } from '@solana/web3.js';
import { createClient } from 'redis';
import pino from 'pino';
import dotenv from 'dotenv';
dotenv.config();

// --- Logger ---
export const logger = pino({
  level: process.env.LOG_LEVEL || 'info',
  ...(process.env.NODE_ENV !== 'production' && {
    transport: {
      target: 'pino-pretty',
      options: { colorize: true, translateTime: 'SYS:HH:MM:ss', ignore: 'pid,hostname' },
    },
  }),
});

// --- Redis ---
const redisUrl = process.env.REDIS_URL;
if (!redisUrl) {
  logger.fatal('REDIS_URL is not defined');
  process.exit(1);
}
export const redisClient = createClient({ url: redisUrl });
redisClient.on('error', (err) => logger.error({ err }, 'Redis Client Error'));

// --- Solana ---
const rpcUrl = process.env.RPC_URL;
if (!rpcUrl) {
  logger.fatal('RPC_URL is not defined');
  process.exit(1);
}
export const connection = new Connection(rpcUrl, {
  wsEndpoint: process.env.WSS_URL,
  commitment: 'confirmed',
});

// --- Connect Clients ---
export async function connectServices() {
  try {
    await redisClient.connect();
    logger.info('Redis client connected');
  } catch (err) {
    logger.fatal({ err }, 'Failed to connect to Redis');
    process.exit(1);
  }
}
