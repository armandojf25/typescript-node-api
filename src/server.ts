import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { createConnection } from 'typeorm';
import routes from './routes';

const PORT = process.env.PORT || 3000;

async function main() {
  await createConnection({
    type: 'postgres',
    url: process.env.DATABASE_URL || 'postgres://localhost/ts_api',
    entities: [__dirname + '/entity/*.{ts,js}'],
    synchronize: true,
    logging: process.env.NODE_ENV !== 'production',
  });

  const app = express();
  app.use(cors());
  app.use(express.json());
  app.use('/api', routes);
  app.get('/health', (_, res) => res.json({ status: 'ok' }));

  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

main().catch(console.error);
