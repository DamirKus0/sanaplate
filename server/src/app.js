import { resolve } from 'node:path';
import express from 'express';
import logger from './middleware/logger.js';
import notFound from './middleware/notFound.js';
import errorHandler from './middleware/errorHandler.js';
import foodRoutes from './routes/foodRoutes.js';
import entryRoutes from './routes/entryRoutes.js';

const app = express();

app.use(logger);
app.use(express.json());
app.use(express.static(resolve(import.meta.dirname, '../../client')));

app.use('/api/foods', foodRoutes);
app.use('/api/entries', entryRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
