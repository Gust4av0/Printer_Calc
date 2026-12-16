
import { Request, Response } from 'express';

import {
  cadastrarImpressora,
  obterImpressoras,
  obterImpressoraPorId,
  editarImpressora,
  removerImpressora,
} from '../services/impressora.service';

// Identificação temporária para desenvolvimento.
// Será substituída pela autenticação JWT do IAM.
function obterUsuarioId(req: Request): number {
  const usuarioId = Number(req.header('x-dev-user-id'));

  if (!Number.isInteger(usuarioId) || usuarioId <= 0) {
    throw new Error('USUARIO_INVALIDO');
  }

  return usuarioId;
}

function responderErro(res: Response, erro: unknown) {
  const codigo = erro instanceof Error ? erro.message : 'ERRO_INTERNO';

  const mensagens: Record<string, string> = {
    USUARIO_INVALIDO: 'Usuário inválido.',
    NOME_OBRIGATORIO: 'O nome da impressora é obrigatório.',
    TECNOLOGIA_INVALIDA: 'Tecnologia de impressão inválida.',
    TECNOLOGIA_PERSONALIZADA_OBRIGATORIA:
      'Informe a tecnologia personalizada.',
    CONSUMO_INVALIDO: 'O consumo em watts deve ser maior que zero.',
    VALOR_PAGO_INVALIDO: 'O valor pago não pode ser negativo.',
    VIDA_UTIL_INVALIDA: 'A vida útil informada é inválida.',
  };

  const status = mensagens[codigo] ? 400 : 500;

  return res.status(status).json({
    erro: mensagens[codigo] || 'Erro interno do servidor.',
  });
}

export async function criarImpressoraController(
  req: Request,
  res: Response
) {
  try {
    const usuario_id = obterUsuarioId(req);

    const impressora = await cadastrarImpressora({
      ...req.body,
      usuario_id,
    });

    return res.status(201).json(impressora);
  } catch (erro) {
    return responderErro(res, erro);
  }
}

export async function listarImpressorasController(
  req: Request,
  res: Response
) {
  try {
    const usuario_id = obterUsuarioId(req);
    const impressoras = await obterImpressoras(usuario_id);

    return res.json(impressoras);
  } catch (erro) {
    return responderErro(res, erro);
  }
}

export async function buscarImpressoraController(
  req: Request,
  res: Response
) {
  try {
    const usuario_id = obterUsuarioId(req);
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        erro: 'ID da impressora inválido.',
      });
    }

    const impressora = await obterImpressoraPorId(id, usuario_id);

    if (!impressora) {
      return res.status(404).json({
        erro: 'Impressora não encontrada.',
      });
    }

    return res.json(impressora);
  } catch (erro) {
    return responderErro(res, erro);
  }
}

export async function atualizarImpressoraController(
  req: Request,
  res: Response
) {
  try {
    const usuario_id = obterUsuarioId(req);
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        erro: 'ID da impressora inválido.',
      });
    }

    const impressora = await editarImpressora(
      id,
      usuario_id,
      req.body
    );

    if (!impressora) {
      return res.status(404).json({
        erro: 'Impressora não encontrada.',
      });
    }

    return res.json(impressora);
  } catch (erro) {
    return responderErro(res, erro);
  }
}

export async function excluirImpressoraController(
  req: Request,
  res: Response
) {
  try {
    const usuario_id = obterUsuarioId(req);
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        erro: 'ID da impressora inválido.',
      });
    }

    const impressora = await removerImpressora(id, usuario_id);

    if (!impressora) {
      return res.status(404).json({
        erro: 'Impressora não encontrada.',
      });
    }

    return res.json({
      mensagem: 'Impressora removida com sucesso.',
    });
  } catch (erro) {
    return responderErro(res, erro);
  }
}
