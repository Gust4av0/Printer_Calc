import { Usuario } from '../models/usuario.model';

export async function buscarUsuarioPorEmail(email: string): Promise<Usuario | null> {
  return Usuario.findOne({ where: { email } });
}

export async function criarRegistroUsuario(
  nome: string,
  email: string,
  senhaHash: string
): Promise<number> {
  const usuario = await Usuario.create({
    nome,
    email,
    senha_hash: senhaHash,
  });

  return usuario.id;
}

export async function listarTodosUsuarios() {
  return Usuario.findAll({
    attributes: ['id', 'nome', 'email', 'criado_em'],
    order: [['id', 'DESC']],
  });
}