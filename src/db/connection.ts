import mongoose from 'mongoose';
import { env } from '../config/env.js';

export const connectDB = async (): Promise<typeof mongoose> => {
  if (mongoose.connection.readyState === 1) return mongoose;
  mongoose.set('strictQuery', true);
  return mongoose.connect(env.mongoUri, { autoIndex: true });
};

export const disconnectDB = async (): Promise<void> => {
  if (mongoose.connection.readyState !== 0) await mongoose.disconnect();
};
