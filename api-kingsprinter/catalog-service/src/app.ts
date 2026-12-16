
import express from 'express';
import cors from 'cors';

import materialRoutes from './routes/material.routes';
import impressoraRoutes from './routes/impressora.routes';

const app = express();

app.use(cors());
app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({
    servico: 'catalog-service',
    status: 'ok',
    timestamp: new Date().toISOString(),
  });
});

app.use(materialRoutes);
app.use(impressoraRoutes);

export default app;
