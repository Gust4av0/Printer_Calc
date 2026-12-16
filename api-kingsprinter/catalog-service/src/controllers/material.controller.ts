
import { Request, Response } from 'express';

import {
  cadastrarMaterial,
  obterMateriais,
  obterMaterialPorId,
  editarMaterial,
  removerMaterial,
} from '../services/material.service';

// Temporário: até integrarmos a autenticação do IAM.
// Não liberar este mecanismo em produção.
function obterUsuarioId(req: Request): number {
  const usuarioId = Number(req.header('x-dev-user-id'));

  if (!Number.isInteger(usuarioId) || usuarioId <= 0) {
    throw new Error('USUARIO_INVALIDO');
  }

  return usuarioId;
}

function responderErro(res: Response, erro: unknown) {
  const mensagem = erro instanceof Error ? erro.message : '';

  const errosValidacao: Record<string, string> = {
    USUARIO_INVALIDO: 'Usuário inválido.',
    NOME_OBRIGATORIO: 'O nome do material é obrigatório.',
    TIPO_INVALIDO: 'Tipo de material inválido.',
    DADOS_COMPRA_INVALIDOS: 'Confira os dados da compra.',
    DADOS_COMPRA_CONSUMIVEL_INVALIDOS:
      'Confira a quantidade e o valor pago do consumível.',
    UNIDADE_FILAMENTO_INVALIDA: 'Filamento deve utilizar G ou KG.',
    UNIDADE_RESINA_INVALIDA: 'Resina deve utilizar ML ou L.',
    FORMA_CALCULO_OBRIGATORIA: 'Informe a forma de cálculo.',
    FORMA_CALCULO_INVALIDA: 'Forma de cálculo inválida.',
    CUSTO_UNIDADE_INVALIDO: 'Informe um custo por unidade válido.',
    CUSTO_MENSAL_INVALIDO: 'Informe um custo mensal válido.',
    APLICACAO_INVALIDA: 'Aplicação do consumível inválida.',
    ESTOQUE_INVALIDO:
      'A quantidade em estoque não pode ser negativa.',
  };

  if (errosValidacao[mensagem]) {
    return res.status(400).json({
      erro: errosValidacao[mensagem],
    });
  }

  console.error(erro);

  return res.status(500).json({
    erro: 'Erro interno ao processar material.',
  });
}

export async function criarMaterialController(
  req: Request,
  res: Response
) {
  try {
    const usuario_id = obterUsuarioId(req);

    const material = await cadastrarMaterial({
      ...req.body,
      usuario_id,
    });

    return res.status(201).json(material);
  } catch (erro) {
    return responderErro(res, erro);
  }
}

export async function listarMateriaisController(
  req: Request,
  res: Response
) {
  try {
    const usuario_id = obterUsuarioId(req);

    const materiais = await obterMateriais(usuario_id);

    return res.status(200).json(materiais);
  } catch (erro) {
    return responderErro(res, erro);
  }
}

export async function buscarMaterialController(
  req: Request,
  res: Response
) {
  try {
    const usuario_id = obterUsuarioId(req);
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        erro: 'ID inválido.',
      });
    }

    const material = await obterMaterialPorId(id, usuario_id);

    if (!material) {
      return res.status(404).json({
        erro: 'Material não encontrado.',
      });
    }

    return res.status(200).json(material);
  } catch (erro) {
    return responderErro(res, erro);
  }
}

export async function atualizarMaterialController(
  req: Request,
  res: Response
) {
  try {
    const usuario_id = obterUsuarioId(req);
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        erro: 'ID inválido.',
      });
    }

    const material = await editarMaterial(id, usuario_id, req.body);

    if (!material) {
      return res.status(404).json({
        erro: 'Material não encontrado.',
      });
    }

    return res.status(200).json(material);
  } catch (erro) {
    return responderErro(res, erro);
  }
}

export async function excluirMaterialController(
  req: Request,
  res: Response
) {
  try {
    const usuario_id = obterUsuarioId(req);
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        erro: 'ID inválido.',
      });
    }

    const material = await removerMaterial(id, usuario_id);

    if (!material) {
      return res.status(404).json({
        erro: 'Material não encontrado.',
      });
    }

    return res.status(200).json({
      mensagem: 'Material desativado com sucesso.',
    });
  } catch (erro) {
    return responderErro(res, erro);
  }
}
