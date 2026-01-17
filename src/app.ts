import express, { Application, Request, Response } from 'express';
import { errorHandler } from './middleware';
import functions from './functions';
import cors from 'cors';
import morgan from 'morgan';
import { config } from './config';

const createApp = (): Application => {
  const app = express();

  app.use(express.json());
  app.use(cors());
  app.use(morgan('combined'));
  app.use(errorHandler);

  app.get('/', (_req: Request, res: Response) => {
    res.json({
      message: 'Bank Branches Firebase API',
      version: '1.0.0',
      environment: config.nodeEnv,
    });
  });

  app.use('/', functions);

  return app;
};

export default createApp;
