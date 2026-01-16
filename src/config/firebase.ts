import * as admin from 'firebase-admin';
import dotenv from 'dotenv';

dotenv.config();

const initializeFirebase = () => {
  admin.initializeApp({
    projectId: process.env.FIREBASE_PROJECT_ID || 'demo-project',
  });

  console.log('Firebase Admin SDK initialized for emulator');
};

export const getFirestore = () => admin.firestore();
export { admin, initializeFirebase };
