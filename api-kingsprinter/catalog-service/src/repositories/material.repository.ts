
import { Material } from '../models/material.model';

export async function criarMaterial(dados: {
  usuario_id: number;
  tipo: 'FILAMENTO' | 'RESINA' | 'CONSUMIVEL';
  nome: string;
  marca?: string | null;
  cor?: string | null;
  cor_svg?: string | null;

  quantidade_unidades?: number | null;
  volume_por_unidade?: number | null;
  unidade_medida?: 'G' | 'KG' | 'ML' | 'L' | 'UN' | null;

  quantidade_total_base?: number | null;
  unidade_base?: 'G' | 'ML' | null;

  total_pago?: number | null;
  validade?: Date | null;

  forma_calculo?: 'UNIDADE' | 'MENSAL' | null;
  custo_mensal?: number | null;
  custo_por_unidade?: number | null;
  quantidade_estoque?: number | null;
  aplicavel_em?: 'FDM' | 'RESINA' | 'UNIVERSAL' | null;
}) {
  return Material.create(dados);
}

export async function listarMateriais(usuario_id: number) {
  return Material.findAll({
    where: {
      usuario_id,
      ativo: true,
    },
    order: [['criado_em', 'DESC']],
  });
}

export async function buscarMaterialPorId(
  id: number,
  usuario_id: number
) {
  return Material.findOne({
    where: {
      id,
      usuario_id,
      ativo: true,
    },
  });
}

export async function atualizarMaterial(
  id: number,
  usuario_id: number,
  dados: Partial<Material>
) {
  const material = await buscarMaterialPorId(id, usuario_id);

  if (!material) {
    return null;
  }

  await material.update(dados);

  return material;
}

export async function excluirMaterial(
  id: number,
  usuario_id: number
) {
  const material = await buscarMaterialPorId(id, usuario_id);

  if (!material) {
    return null;
  }

  await material.update({ ativo: false });

  return material;
}
