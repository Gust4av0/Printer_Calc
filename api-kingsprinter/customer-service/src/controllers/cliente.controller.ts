
import { Request, Response } from 'express';
import clienteService from '../services/cliente.service';

class ClienteController {
  async criar(req: Request, res: Response) {
    try {
      const usuario_id = Number(req.header('x-dev-user-id'));

      const cliente = await clienteService.criar(
        usuario_id,
        req.body
      );

      return res.status(201).json(cliente);
    } catch (erro) {
      return this.tratarErro(res, erro);
    }
  }

  async listar(req: Request, res: Response) {
    try {
      const usuario_id = Number(req.header('x-dev-user-id'));

      const clientes = await clienteService.listar(usuario_id);

      return res.status(200).json(clientes);
    } catch (erro) {
      return this.tratarErro(res, erro);
    }
  }

  async buscarPorId(req: Request, res: Response) {
    try {
      const usuario_id = Number(req.header('x-dev-user-id'));
      const id = Number(req.params.id);

      const cliente = await clienteService.buscarPorId(
        id,
        usuario_id
      );

      return res.status(200).json(cliente);
    } catch (erro) {
      return this.tratarErro(res, erro);
    }
  }

  async atualizar(req: Request, res: Response) {
    try {
      const usuario_id = Number(req.header('x-dev-user-id'));
      const id = Number(req.params.id);

      const cliente = await clienteService.atualizar(
        id,
        usuario_id,
        req.body
      );

      return res.status(200).json(cliente);
    } catch (erro) {
      return this.tratarErro(res, erro);
    }
  }

  async excluir(req: Request, res: Response) {
    try {
      const usuario_id = Number(req.header('x-dev-user-id'));
      const id = Number(req.params.id);

      const resultado = await clienteService.excluir(
        id,
        usuario_id
      );

      return res.status(200).json(resultado);
    } catch (erro) {
      return this.tratarErro(res, erro);
    }
  }

  private tratarErro(res: Response, erro: unknown) {
    const mensagem =
      erro instanceof Error
        ? erro.message
        : 'ERRO_INTERNO';

    const errosValidacao: Record<string, string> = {
      USUARIO_INVALIDO: 'Usuário inválido.',
      ID_INVALIDO: 'ID do cliente inválido.',
      NOME_OBRIGATORIO: 'O nome do cliente é obrigatório.',
      NOME_MUITO_LONGO: 'O nome deve ter no máximo 150 caracteres.',
      CLIENTE_NAO_ENCONTRADO: 'Cliente não encontrado.',
    };

    if (mensagem === 'CLIENTE_NAO_ENCONTRADO') {
      return res.status(404).json({
        erro: errosValidacao[mensagem],
      });
    }

    if (errosValidacao[mensagem]) {
      return res.status(400).json({
        erro: errosValidacao[mensagem],
      });
    }

    console.error('Erro no customer-service:', erro);

    return res.status(500).json({
      erro: 'Erro interno ao processar a solicitação.',
    });
  }
}

export default new ClienteController();
