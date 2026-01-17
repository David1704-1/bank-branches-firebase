import dotenv from 'dotenv';

dotenv.config();

export const config = {
  port: process.env.PORT || 3000,
  nodeEnv: process.env.NODE_ENV || 'development',
  maxAllowedLimit: process.env.MAX_ALLOWED_LIMIT || 100,
  firebase: {
    projectId: process.env.FIREBASE_PROJECT_ID || 'demo-project',
    emulator: {
      firestore: process.env.FIRESTORE_EMULATOR_HOST || 'localhost:8080',
      auth: process.env.FIREBASE_AUTH_EMULATOR_HOST || 'localhost:9099',
      storage: process.env.FIREBASE_STORAGE_EMULATOR_HOST || 'localhost:9199',
    },
  },
};
