import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import { errorHandler } from './middleware';
import functions from './functions';
import { config } from './config';

const createApp = (): Application => {
  const app = express();

  app.use(express.json());

  // Root endpoint
  app.get('/', (req: Request, res: Response) => {
    res.json({
      message: 'Bank Branches Firebase API',
      version: '1.0.0',
      environment: config.nodeEnv,
    });
  });

  app.use('/', functions);

  app.use(errorHandler);

  return app;
};

export default createApp;
