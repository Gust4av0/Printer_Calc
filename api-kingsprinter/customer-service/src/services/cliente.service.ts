
import clienteRepository from '../repositories/cliente.repository';

interface DadosCliente {
  nome?: string;
  telefone?: string | null;
  email?: string | null;
  cidade?: string | null;
  instagram?: string | null;
  observacoes?: string | null;
}

class ClienteService {
  async criar(
    usuario_id: number,
    dados: DadosCliente
  ) {
    this.validarUsuario(usuario_id);

    const nome = this.validarNome(dados.nome);

    return clienteRepository.criar({
      usuario_id,
      nome,
      telefone: dados.telefone ?? null,
      email: dados.email ?? null,
      cidade: dados.cidade ?? null,
      instagram: dados.instagram ?? null,
      observacoes: dados.observacoes ?? null,
    });
  }

  async listar(usuario_id: number) {
    this.validarUsuario(usuario_id);

    return clienteRepository.listar(usuario_id);
  }

  async buscarPorId(id: number, usuario_id: number) {
    this.validarUsuario(usuario_id);
    this.validarId(id);

    const cliente = await clienteRepository.buscarPorId(
      id,
      usuario_id
    );

    if (!cliente) {
      throw new Error('CLIENTE_NAO_ENCONTRADO');
    }

    return cliente;
  }

  async atualizar(
    id: number,
    usuario_id: number,
    dados: DadosCliente
  ) {
    const cliente = await this.buscarPorId(id, usuario_id);

    const dadosAtualizados: DadosCliente = {};

    if (dados.nome !== undefined) {
      dadosAtualizados.nome = this.validarNome(dados.nome);
    }

    if (dados.telefone !== undefined) {
      dadosAtualizados.telefone = dados.telefone;
    }

    if (dados.email !== undefined) {
      dadosAtualizados.email = dados.email;
    }

    if (dados.cidade !== undefined) {
      dadosAtualizados.cidade = dados.cidade;
    }

    if (dados.instagram !== undefined) {
      dadosAtualizados.instagram = dados.instagram;
    }

    if (dados.observacoes !== undefined) {
      dadosAtualizados.observacoes = dados.observacoes;
    }

    return clienteRepository.atualizar(
      cliente,
      dadosAtualizados
    );
  }

  async excluir(id: number, usuario_id: number) {
    const cliente = await this.buscarPorId(id, usuario_id);

    await clienteRepository.excluir(cliente);

    return {
      mensagem: 'Cliente excluído com sucesso.',
    };
  }

  private validarUsuario(usuario_id: number) {
    if (
      !Number.isInteger(usuario_id) ||
      usuario_id <= 0
    ) {
      throw new Error('USUARIO_INVALIDO');
    }
  }

  private validarId(id: number) {
    if (!Number.isInteger(id) || id <= 0) {
      throw new Error('ID_INVALIDO');
    }
  }

  private validarNome(nome?: string): string {
    if (typeof nome !== 'string' || !nome.trim()) {
      throw new Error('NOME_OBRIGATORIO');
    }

    if (nome.trim().length > 150) {
      throw new Error('NOME_MUITO_LONGO');
    }

    return nome.trim();
  }
}

export default new ClienteService();
