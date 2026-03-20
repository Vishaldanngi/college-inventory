import express from 'express';
import dotenv from 'dotenv';
import { pool } from './db';

import bodyParser from 'body-parser';
import cors from 'cors';

import authRoutes from './routes/authRoutes';
import itemRoutes from './routes/itemRoutes';

dotenv.config();
console.log(
  'DB_PASSWORD type:',
  typeof process.env.DB_PASSWORD
);


const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());
pool.query('SELECT NOW()')
  .then(() => console.log('✅ Database test query success'))
  .catch(err => console.error('❌ Database error', err));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/items', itemRoutes);

app.get('/', (req, res) => res.send('Inventory API is running'));

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
