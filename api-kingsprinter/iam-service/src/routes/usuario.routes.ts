import { Router } from 'express';
import {
  criarUsuarioController,
  listarUsuariosController,
} from '../controllers/usuario.controller';

const usuarioRoutes = Router();

usuarioRoutes.get('/usuarios', listarUsuariosController);
usuarioRoutes.post('/usuarios', criarUsuarioController);

export default usuarioRoutes;