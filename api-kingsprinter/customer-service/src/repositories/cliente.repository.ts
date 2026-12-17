
import ClienteModel from '../models/cliente.model';

type ClienteInstance = InstanceType<typeof ClienteModel>;

class ClienteRepository {
  async criar(dados: {
    usuario_id: number;
    nome: string;
    telefone?: string | null;
    email?: string | null;
    cidade?: string | null;
    instagram?: string | null;
    observacoes?: string | null;
  }) {
    return ClienteModel.create(dados);
  }

  async listar(usuario_id: number) {
    return ClienteModel.findAll({
      where: {
        usuario_id,
        ativo: true,
      },
      order: [['criado_em', 'DESC']],
    });
  }

  async buscarPorId(id: number, usuario_id: number) {
    return ClienteModel.findOne({
      where: {
        id,
        usuario_id,
        ativo: true,
      },
    });
  }

  async atualizar(
    cliente: ClienteInstance,
    dados: Partial<{
      nome: string;
      telefone: string | null;
      email: string | null;
      cidade: string | null;
      instagram: string | null;
      observacoes: string | null;
    }>
  ) {
    return cliente.update(dados);
  }

  async excluir(cliente: ClienteInstance) {
    return cliente.update({
      ativo: false,
    });
  }
}

export default new ClienteRepository();
