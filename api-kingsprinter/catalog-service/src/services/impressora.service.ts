
import {
  criarImpressora,
  listarImpressoras,
  buscarImpressoraPorId,
  atualizarImpressora,
  excluirImpressora,
} from '../repositories/impressora.repository';

interface ImpressoraEntrada {
  usuario_id: number;
  nome: string;
  tecnologia: 'FDM' | 'RESINA' | 'PERSONALIZADA';
  tecnologia_personalizada?: string | null;
  consumo_watts: number;
  valor_pago: number;
  vida_util_tipo:
    | '6_MESES'
    | '1_ANO'
    | '2_ANOS'
    | '3_ANOS'
    | '5_ANOS'
    | 'PERSONALIZADA';
  vida_util_meses: number;
}

function validarImpressora(dados: ImpressoraEntrada) {
  if (!Number.isInteger(dados.usuario_id) || dados.usuario_id <= 0) {
    throw new Error('USUARIO_INVALIDO');
  }

  if (!dados.nome || !dados.nome.trim()) {
    throw new Error('NOME_OBRIGATORIO');
  }

  if (!['FDM', 'RESINA', 'PERSONALIZADA'].includes(dados.tecnologia)) {
    throw new Error('TECNOLOGIA_INVALIDA');
  }

  if (
    dados.tecnologia === 'PERSONALIZADA' &&
    (!dados.tecnologia_personalizada ||
      !dados.tecnologia_personalizada.trim())
  ) {
    throw new Error('TECNOLOGIA_PERSONALIZADA_OBRIGATORIA');
  }

  if (!Number.isFinite(dados.consumo_watts) || dados.consumo_watts <= 0) {
    throw new Error('CONSUMO_INVALIDO');
  }

  if (!Number.isFinite(dados.valor_pago) || dados.valor_pago < 0) {
    throw new Error('VALOR_PAGO_INVALIDO');
  }

  const vidasUteis: Record<string, number> = {
    '6_MESES': 6,
    '1_ANO': 12,
    '2_ANOS': 24,
    '3_ANOS': 36,
    '5_ANOS': 60,
  };

  if (dados.vida_util_tipo === 'PERSONALIZADA') {
    if (
      !Number.isInteger(dados.vida_util_meses) ||
      dados.vida_util_meses <= 0
    ) {
      throw new Error('VIDA_UTIL_INVALIDA');
    }
  } else {
    const mesesEsperados = vidasUteis[dados.vida_util_tipo];

    if (!mesesEsperados || dados.vida_util_meses !== mesesEsperados) {
      throw new Error('VIDA_UTIL_INVALIDA');
    }
  }
}

export async function cadastrarImpressora(dados: ImpressoraEntrada) {
  validarImpressora(dados);

  return criarImpressora({
    ...dados,
    nome: dados.nome.trim(),
    tecnologia_personalizada:
      dados.tecnologia_personalizada?.trim() || null,
  });
}

export async function obterImpressoras(usuario_id: number) {
  return listarImpressoras(usuario_id);
}

export async function obterImpressoraPorId(
  id: number,
  usuario_id: number
) {
  return buscarImpressoraPorId(id, usuario_id);
}

export async function editarImpressora(
  id: number,
  usuario_id: number,
  dados: Partial<ImpressoraEntrada>
) {
  const impressora = await buscarImpressoraPorId(id, usuario_id);

  if (!impressora) {
    return null;
  }

  const dadosAtualizados = {
    ...impressora.toJSON(),
    ...dados,
    usuario_id,
  } as ImpressoraEntrada;

  validarImpressora(dadosAtualizados);

  return atualizarImpressora(id, usuario_id, {
    ...dados,
    nome: dados.nome?.trim(),
    tecnologia_personalizada:
      dados.tecnologia_personalizada?.trim() || null,
  });
}

export async function removerImpressora(
  id: number,
  usuario_id: number
) {
  return excluirImpressora(id, usuario_id);
}
