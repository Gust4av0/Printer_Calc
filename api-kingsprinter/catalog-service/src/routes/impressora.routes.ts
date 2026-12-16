
import { Router } from 'express';

import {
  criarImpressoraController,
  listarImpressorasController,
  buscarImpressoraController,
  atualizarImpressoraController,
  excluirImpressoraController,
} from '../controllers/impressora.controller';

const impressoraRoutes = Router();

impressoraRoutes.post('/impressoras', criarImpressoraController);
impressoraRoutes.get('/impressoras', listarImpressorasController);
impressoraRoutes.get('/impressoras/:id', buscarImpressoraController);
impressoraRoutes.put('/impressoras/:id', atualizarImpressoraController);
impressoraRoutes.delete('/impressoras/:id', excluirImpressoraController);

export default impressoraRoutes;
