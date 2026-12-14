import bcrypt from 'bcryptjs';
import {
  buscarUsuarioPorEmail,
  criarRegistroUsuario,
  listarTodosUsuarios,
} from '../repositories/usuario.repository';

interface CriarUsuarioEntrada {
  nome: string;
  email: string;
  senha: string;
}

export async function cadastrarUsuario({ nome, email, senha }: CriarUsuarioEntrada) {
  const usuarioExistente = await buscarUsuarioPorEmail(email);

  if (usuarioExistente) {
    throw new Error('EMAIL_JA_CADASTRADO');
  }

  const senhaHash = await bcrypt.hash(senha, 10);
  const id = await criarRegistroUsuario(nome, email, senhaHash);

  return { id, nome, email };
}

export async function listarUsuarios() {
  return listarTodosUsuarios();
}