
import { Router } from 'express';
import clienteController from '../controllers/cliente.controller';

const router = Router();

router.post('/clientes', (req, res) =>
  clienteController.criar(req, res)
);

router.get('/clientes', (req, res) =>
  clienteController.listar(req, res)
);

router.get('/clientes/:id', (req, res) =>
  clienteController.buscarPorId(req, res)
);

router.put('/clientes/:id', (req, res) =>
  clienteController.atualizar(req, res)
);

router.delete('/clientes/:id', (req, res) =>
  clienteController.excluir(req, res)
);

export default router;
