
import {
  criarMaterial,
  listarMateriais,
  buscarMaterialPorId,
  atualizarMaterial,
  excluirMaterial,
} from '../repositories/material.repository';

import { Material } from '../models/material.model';

type TipoMaterial = 'FILAMENTO' | 'RESINA' | 'CONSUMIVEL';

type UnidadeMedida = 'G' | 'KG' | 'ML' | 'L' | 'UN';

type UnidadeBase = 'G' | 'ML';

type FormaCalculo = 'UNIDADE' | 'MENSAL';

interface MaterialEntrada {
  usuario_id: number;
  tipo: TipoMaterial;
  nome: string;
  marca?: string | null;
  cor?: string | null;
  cor_svg?: string | null;

  quantidade_unidades?: number | null;
  volume_por_unidade?: number | null;
  unidade_medida?: UnidadeMedida | null;

  total_pago?: number | null;
  validade?: Date | null;

  forma_calculo?: FormaCalculo | null;
  custo_mensal?: number | null;
  custo_por_unidade?: number | null;
  quantidade_estoque?: number | null;
  aplicavel_em?: 'FDM' | 'RESINA' | 'UNIVERSAL' | null;
}

type MaterialPersistencia = {
  tipo: TipoMaterial;
  nome: string;
  marca: string | null;
  cor: string | null;
  cor_svg: string | null;

  quantidade_unidades: number | null;
  volume_por_unidade: number | null;
  unidade_medida: UnidadeMedida | null;

  quantidade_total_base: number | null;
  unidade_base: UnidadeBase | null;

  total_pago: number | null;
  validade: Date | null;

  forma_calculo: FormaCalculo | null;
  custo_mensal: number | null;
  custo_por_unidade: number | null;
  quantidade_estoque: number | null;
  aplicavel_em: 'FDM' | 'RESINA' | 'UNIVERSAL' | null;
};

function numeroValido(valor: unknown): number | null {
  if (valor === null || valor === undefined || valor === '') {
    return null;
  }

  const numero = Number(valor);

  return Number.isFinite(numero) ? numero : null;
}

function normalizarNumeros(dados: MaterialEntrada): MaterialEntrada {
  return {
    ...dados,
    quantidade_unidades: numeroValido(dados.quantidade_unidades),
    volume_por_unidade: numeroValido(dados.volume_por_unidade),
    total_pago: numeroValido(dados.total_pago),
    custo_mensal: numeroValido(dados.custo_mensal),
    custo_por_unidade: numeroValido(dados.custo_por_unidade),
    quantidade_estoque: numeroValido(dados.quantidade_estoque),
  };
}

function validarMaterial(dados: MaterialEntrada) {
  if (
    !Number.isInteger(dados.usuario_id) ||
    dados.usuario_id <= 0
  ) {
    throw new Error('USUARIO_INVALIDO');
  }

  if (
    typeof dados.nome !== 'string' ||
    !dados.nome.trim()
  ) {
    throw new Error('NOME_OBRIGATORIO');
  }

  if (
    !['FILAMENTO', 'RESINA', 'CONSUMIVEL'].includes(dados.tipo)
  ) {
    throw new Error('TIPO_INVALIDO');
  }

  if (
    dados.quantidade_estoque !== null &&
    dados.quantidade_estoque !== undefined &&
    dados.quantidade_estoque < 0
  ) {
    throw new Error('ESTOQUE_INVALIDO');
  }

  if (dados.tipo === 'FILAMENTO' || dados.tipo === 'RESINA') {
    if (
      dados.quantidade_unidades === null ||
      dados.quantidade_unidades === undefined ||
      dados.quantidade_unidades <= 0 ||
      dados.volume_por_unidade === null ||
      dados.volume_por_unidade === undefined ||
      dados.volume_por_unidade <= 0 ||
      dados.total_pago === null ||
      dados.total_pago === undefined ||
      dados.total_pago < 0 ||
      !dados.unidade_medida
    ) {
      throw new Error('DADOS_COMPRA_INVALIDOS');
    }

    if (
      dados.tipo === 'FILAMENTO' &&
      !['G', 'KG'].includes(dados.unidade_medida)
    ) {
      throw new Error('UNIDADE_FILAMENTO_INVALIDA');
    }

    if (
      dados.tipo === 'RESINA' &&
      !['ML', 'L'].includes(dados.unidade_medida)
    ) {
      throw new Error('UNIDADE_RESINA_INVALIDA');
    }
  }

  if (dados.tipo === 'CONSUMIVEL') {
    if (!dados.forma_calculo) {
      throw new Error('FORMA_CALCULO_OBRIGATORIA');
    }

    if (!['UNIDADE', 'MENSAL'].includes(dados.forma_calculo)) {
      throw new Error('FORMA_CALCULO_INVALIDA');
    }

    if (dados.forma_calculo === 'UNIDADE') {
      if (
        dados.quantidade_unidades === null ||
        dados.quantidade_unidades === undefined ||
        dados.quantidade_unidades <= 0 ||
        dados.total_pago === null ||
        dados.total_pago === undefined ||
        dados.total_pago < 0
      ) {
        throw new Error('DADOS_COMPRA_CONSUMIVEL_INVALIDOS');
      }
    }

    if (dados.forma_calculo === 'MENSAL') {
      if (
        dados.custo_mensal === null ||
        dados.custo_mensal === undefined ||
        dados.custo_mensal < 0
      ) {
        throw new Error('CUSTO_MENSAL_INVALIDO');
      }
    }

    if (
      dados.aplicavel_em &&
      !['FDM', 'RESINA', 'UNIVERSAL'].includes(dados.aplicavel_em)
    ) {
      throw new Error('APLICACAO_INVALIDA');
    }
  }
}

function calcularQuantidadeBase(dados: MaterialEntrada): {
  quantidade: number;
  unidade: UnidadeBase;
} {
  const quantidadeTotal =
    Number(dados.quantidade_unidades) *
    Number(dados.volume_por_unidade);

  if (dados.tipo === 'FILAMENTO') {
    const quantidadeGramas =
      dados.unidade_medida === 'KG'
        ? quantidadeTotal * 1000
        : quantidadeTotal;

    return {
      quantidade: Number(quantidadeGramas.toFixed(3)),
      unidade: 'G',
    };
  }

  if (dados.tipo === 'RESINA') {
    const quantidadeMl =
      dados.unidade_medida === 'L'
        ? quantidadeTotal * 1000
        : quantidadeTotal;

    return {
      quantidade: Number(quantidadeMl.toFixed(3)),
      unidade: 'ML',
    };
  }

  throw new Error('TIPO_MATERIAL_INVALIDO');
}

function prepararDados(dados: MaterialEntrada): MaterialPersistencia {
  const resultado: MaterialPersistencia = {
    tipo: dados.tipo,
    nome: dados.nome.trim(),
    marca: dados.marca ?? null,
    cor: dados.cor ?? null,
    cor_svg: dados.cor_svg ?? null,

    quantidade_unidades: dados.quantidade_unidades ?? null,
    volume_por_unidade: dados.volume_por_unidade ?? null,
    unidade_medida: dados.unidade_medida ?? null,

    quantidade_total_base: null,
    unidade_base: null,

    total_pago: dados.total_pago ?? null,
    validade: dados.validade ?? null,

    forma_calculo: dados.forma_calculo ?? null,
    custo_mensal: null,
    custo_por_unidade: null,
    quantidade_estoque: dados.quantidade_estoque ?? null,
    aplicavel_em: dados.aplicavel_em ?? null,
  };

  if (dados.tipo === 'FILAMENTO' || dados.tipo === 'RESINA') {
    const base = calcularQuantidadeBase(dados);

    resultado.quantidade_total_base = base.quantidade;
    resultado.unidade_base = base.unidade;

    resultado.custo_por_unidade = Number(
      (Number(dados.total_pago) / base.quantidade).toFixed(4)
    );
  }

  if (dados.tipo === 'CONSUMIVEL') {
    if (dados.forma_calculo === 'UNIDADE') {
      resultado.custo_por_unidade = Number(
        (
          Number(dados.total_pago) /
          Number(dados.quantidade_unidades)
        ).toFixed(4)
      );
    }

    if (dados.forma_calculo === 'MENSAL') {
      resultado.custo_mensal = dados.custo_mensal ?? null;
    }
  }

  return resultado;
}

function prepararDadosParaValidacao(
  dadosAtuais: Record<string, unknown>,
  dadosNovos: Partial<MaterialEntrada>,
  usuario_id: number
): MaterialEntrada {
  return normalizarNumeros({
    ...dadosAtuais,
    ...dadosNovos,
    usuario_id,
  } as MaterialEntrada);
}

export async function cadastrarMaterial(dados: MaterialEntrada) {
  const dadosNormalizados = normalizarNumeros(dados);

  validarMaterial(dadosNormalizados);

  const dadosPreparados = prepararDados(dadosNormalizados);

  return criarMaterial({
    ...dadosPreparados,
    usuario_id: dados.usuario_id,
  });
}

export async function obterMateriais(usuario_id: number) {
  return listarMateriais(usuario_id);
}

export async function obterMaterialPorId(
  id: number,
  usuario_id: number
) {
  return buscarMaterialPorId(id, usuario_id);
}

export async function editarMaterial(
  id: number,
  usuario_id: number,
  dados: Partial<MaterialEntrada>
) {
  const material = await buscarMaterialPorId(id, usuario_id);

  if (!material) {
    return null;
  }

  const dadosAtuais = material.toJSON() as unknown as Record<string, unknown>;

  const dadosAtualizados = prepararDadosParaValidacao(
    dadosAtuais,
    dados,
    usuario_id
  );

  validarMaterial(dadosAtualizados);

  const dadosPreparados = prepararDados(dadosAtualizados);

  return atualizarMaterial(
    id,
    usuario_id,
    dadosPreparados as Partial<Material>
  );
}

export async function removerMaterial(
  id: number,
  usuario_id: number
) {
  return excluirMaterial(id, usuario_id);
}
