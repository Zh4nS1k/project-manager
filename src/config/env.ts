import 'dotenv/config';

const getEnv = (key: string, fallback?: string): string => {
  const v = process.env[key];
  if (v && v.length > 0) return v;
  if (fallback !== undefined) return fallback;
  throw new Error(`Env ${key} is not set`);
};

export const env = {
  port: Number(process.env.PORT ?? 4000),
  mongoUri: getEnv('MONGODB_URI'),
  nodeEnv: process.env.NODE_ENV ?? 'development'
};