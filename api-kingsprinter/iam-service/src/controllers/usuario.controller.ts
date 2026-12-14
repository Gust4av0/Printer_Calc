import { Request, Response } from 'express';
import { cadastrarUsuario, listarUsuarios } from '../services/usuario.service';

export async function criarUsuarioController(req: Request, res: Response) {
  const { nome, email, senha } = req.body;

  if (!nome || !email || !senha) {
    return res.status(400).json({ erro: 'nome, email e senha são obrigatórios.' });
  }

  try {
    const usuario = await cadastrarUsuario({ nome, email, senha });
    return res.status(201).json(usuario);
  } catch (erro) {
    if (erro instanceof Error && erro.message === 'EMAIL_JA_CADASTRADO') {
      return res.status(409).json({ erro: 'E-mail já cadastrado.' });
    }

    console.error(erro);
    return res.status(500).json({ erro: 'Erro interno ao criar usuário.' });
  }
}

export async function listarUsuariosController(_req: Request, res: Response) {
  try {
    const usuarios = await listarUsuarios();
    return res.status(200).json(usuarios);
  } catch (erro) {
    console.error(erro);
    return res.status(500).json({ erro: 'Erro interno ao listar usuários.' });
  }
}