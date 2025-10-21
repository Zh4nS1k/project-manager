import express from 'express';
import cors from 'cors';
import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from '@apollo/server/express4';
import { typeDefs } from './graphql/schema.js';
import { resolvers } from './graphql/resolvers/index.js';
import { connectDB } from './db/connection.js';
import { env } from './config/env.js';
import { errorMiddleware } from './health.js';

export const buildApp = async () => {
  await connectDB();
  const server = new ApolloServer({ typeDefs, resolvers });
  await server.start();

  const app = express();
  app.use(cors());
  app.use(express.json());

  app.get('/health', (_req, res) => res.json({ ok: true }));

  app.use('/graphql', expressMiddleware(server));
  app.use(errorMiddleware);

  const httpServer = app.listen(env.port, () => console.log(`API on :${env.port}`));
  return { app, httpServer };
};
