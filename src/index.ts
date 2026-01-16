import createApp from './app';
import { config } from './config';
import { initializeFirebase } from './config/firebase';

initializeFirebase();

const app = createApp();

app.listen(config.port, () => {
  console.log(`Server running on port ${config.port}`);
  console.log(`Environment: ${config.nodeEnv}`);
  console.log(`API URL: http://localhost:${config.port}`);
  console.log(`Emulator UI: http://localhost:4000`);
});

export default app;
