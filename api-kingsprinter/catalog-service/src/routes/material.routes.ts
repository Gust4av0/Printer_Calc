
import { Router } from 'express';

import {
  criarMaterialController,
  listarMateriaisController,
  buscarMaterialController,
  atualizarMaterialController,
  excluirMaterialController,
} from '../controllers/material.controller';

const materialRoutes = Router();

materialRoutes.post('/materiais', criarMaterialController);

materialRoutes.get('/materiais', listarMateriaisController);

materialRoutes.get('/materiais/:id', buscarMaterialController);

materialRoutes.put('/materiais/:id', atualizarMaterialController);

materialRoutes.delete('/materiais/:id', excluirMaterialController);

export default materialRoutes;
