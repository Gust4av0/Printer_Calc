
import {
  CreationOptional,
  DataTypes,
  InferAttributes,
  InferCreationAttributes,
  Model,
} from 'sequelize';

import { sequelize } from '../config/database';

export type TipoMaterial = 'FILAMENTO' | 'RESINA' | 'CONSUMIVEL';

export type FormaCalculoConsumivel = 'UNIDADE' | 'MENSAL';

export type UnidadeMedida = 'G' | 'KG' | 'ML' | 'L' | 'UN';

export type UnidadeBase = 'G' | 'ML';

export type AplicavelEm = 'FDM' | 'RESINA' | 'UNIVERSAL';

export class Material extends Model<
  InferAttributes<Material>,
  InferCreationAttributes<Material>
> {
  declare id: CreationOptional<number>;
  declare usuario_id: number;

  declare tipo: TipoMaterial;
  declare nome: string;
  declare marca: string | null;
  declare cor: string | null;
  declare cor_svg: string | null;

  // Dados de compra para filamentos e resinas
  declare quantidade_unidades: number | null;
  declare volume_por_unidade: number | null;
  declare unidade_medida: UnidadeMedida | null;

  // Dados normalizados para os cálculos
  declare quantidade_total_base: number | null;
  declare unidade_base: UnidadeBase | null;

  declare total_pago: number | null;
  declare validade: Date | null;

  // Dados específicos de consumíveis
  declare forma_calculo: FormaCalculoConsumivel | null;
  declare custo_mensal: number | null;
  declare custo_por_unidade: number | null;
  declare quantidade_estoque: number | null;
  declare aplicavel_em: AplicavelEm | null;

  declare ativo: CreationOptional<boolean>;
  declare criado_em: CreationOptional<Date>;
  declare atualizado_em: CreationOptional<Date>;
}

Material.init(
  {
    id: {
      type: DataTypes.INTEGER.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },

    usuario_id: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
    },

    tipo: {
      type: DataTypes.ENUM('FILAMENTO', 'RESINA', 'CONSUMIVEL'),
      allowNull: false,
    },

    nome: {
      type: DataTypes.STRING(150),
      allowNull: false,
    },

    marca: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },

    cor: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },

    cor_svg: {
      type: DataTypes.TEXT,
      allowNull: true,
    },

    quantidade_unidades: {
      type: DataTypes.DECIMAL(12, 3),
      allowNull: true,
    },

    volume_por_unidade: {
      type: DataTypes.DECIMAL(12, 3),
      allowNull: true,
    },

    unidade_medida: {
      type: DataTypes.ENUM('G', 'KG', 'ML', 'L', 'UN'),
      allowNull: true,
    },

    quantidade_total_base: {
      type: DataTypes.DECIMAL(14, 3),
      allowNull: true,
    },

    unidade_base: {
      type: DataTypes.ENUM('G', 'ML'),
      allowNull: true,
    },

    total_pago: {
      type: DataTypes.DECIMAL(12, 2),
      allowNull: true,
    },

    validade: {
      type: DataTypes.DATEONLY,
      allowNull: true,
    },

    forma_calculo: {
      type: DataTypes.ENUM('UNIDADE', 'MENSAL'),
      allowNull: true,
    },

    custo_mensal: {
      type: DataTypes.DECIMAL(12, 2),
      allowNull: true,
    },

    custo_por_unidade: {
      type: DataTypes.DECIMAL(12, 4),
      allowNull: true,
    },

    quantidade_estoque: {
      type: DataTypes.DECIMAL(12, 3),
      allowNull: true,
    },

    aplicavel_em: {
      type: DataTypes.ENUM('FDM', 'RESINA', 'UNIVERSAL'),
      allowNull: true,
    },

    ativo: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    },

    criado_em: DataTypes.DATE,
    atualizado_em: DataTypes.DATE,
  },
  {
    sequelize,
    tableName: 'materiais',
    timestamps: true,
    createdAt: 'criado_em',
    updatedAt: 'atualizado_em',
    indexes: [
      {
        fields: ['usuario_id'],
      },
      {
        fields: ['usuario_id', 'tipo'],
      },
    ],
  }
);
