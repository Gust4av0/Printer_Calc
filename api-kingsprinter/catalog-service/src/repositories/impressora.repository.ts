
import { Impressora } from '../models/impressora.model';

export async function criarImpressora(dados: {
  usuario_id: number;
  nome: string;
  tecnologia: 'FDM' | 'RESINA' | 'PERSONALIZADA';
  tecnologia_personalizada?: string | null;
  consumo_watts: number;
  valor_pago: number;
  vida_util_tipo: '6_MESES' | '1_ANO' | '2_ANOS' | '3_ANOS' | '5_ANOS' | 'PERSONALIZADA';
  vida_util_meses: number;
}) {
  return Impressora.create(dados);
}

export async function listarImpressoras(usuario_id: number) {
  return Impressora.findAll({
    where: {
      usuario_id,
      ativo: true,
    },
    order: [['criado_em', 'DESC']],
  });
}

export async function buscarImpressoraPorId(
  id: number,
  usuario_id: number
) {
  return Impressora.findOne({
    where: {
      id,
      usuario_id,
      ativo: true,
    },
  });
}

export async function atualizarImpressora(
  id: number,
  usuario_id: number,
  dados: Partial<Impressora>
) {
  const impressora = await buscarImpressoraPorId(id, usuario_id);

  if (!impressora) {
    return null;
  }

  await impressora.update(dados);

  return impressora;
}

export async function excluirImpressora(
  id: number,
  usuario_id: number
) {
  const impressora = await buscarImpressoraPorId(id, usuario_id);

  if (!impressora) {
    return null;
  }

  await impressora.update({ ativo: false });

  return impressora;
}
