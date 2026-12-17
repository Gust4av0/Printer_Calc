
import express from 'express';
import cors from 'cors';

import clienteRoutes from './routes/cliente.routes';

const app = express();

app.use(cors());
app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({
    servico: 'customer-service',
    status: 'ok',
    timestamp: new Date().toISOString(),
  });
});

app.use(clienteRoutes);

export default app;
