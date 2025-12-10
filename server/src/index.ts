// server/src/index.ts
import express from 'express';
import cors from 'cors';
import { connectDB } from './db';
import authRoutes from './routes/auth';

const app = express();
connectDB();

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);

app.listen(process.env.PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${process.env.PORT}`);
});

// server/src/index.ts
import heroesRoutes from './routes/heroes';

// ... après app.use(cors())
app.use('/api/heroes', heroesRoutes);
