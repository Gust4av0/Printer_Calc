
import {
  CreationOptional,
  DataTypes,
  InferAttributes,
  InferCreationAttributes,
  Model,
} from 'sequelize';

import { sequelize } from '../config/database';

export type TecnologiaImpressora =
  | 'FDM'
  | 'RESINA'
  | 'PERSONALIZADA';

export type VidaUtilTipo =
  | '6_MESES'
  | '1_ANO'
  | '2_ANOS'
  | '3_ANOS'
  | '5_ANOS'
  | 'PERSONALIZADA';

export class Impressora extends Model<
  InferAttributes<Impressora>,
  InferCreationAttributes<Impressora>
> {
  declare id: CreationOptional<number>;
  declare usuario_id: number;

  declare nome: string;
  declare tecnologia: TecnologiaImpressora;
  declare tecnologia_personalizada: string | null;

  declare consumo_watts: number;
  declare valor_pago: number;

  declare vida_util_tipo: VidaUtilTipo;
  declare vida_util_meses: number;

  declare ativo: CreationOptional<boolean>;
  declare criado_em: CreationOptional<Date>;
  declare atualizado_em: CreationOptional<Date>;
}

Impressora.init(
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

    nome: {
      type: DataTypes.STRING(150),
      allowNull: false,
    },

    tecnologia: {
      type: DataTypes.ENUM('FDM', 'RESINA', 'PERSONALIZADA'),
      allowNull: false,
    },

    tecnologia_personalizada: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },

    consumo_watts: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },

    valor_pago: {
      type: DataTypes.DECIMAL(12, 2),
      allowNull: false,
    },

    vida_util_tipo: {
      type: DataTypes.ENUM(
        '6_MESES',
        '1_ANO',
        '2_ANOS',
        '3_ANOS',
        '5_ANOS',
        'PERSONALIZADA'
      ),
      allowNull: false,
    },

    vida_util_meses: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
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
    tableName: 'impressoras',
    timestamps: true,
    createdAt: 'criado_em',
    updatedAt: 'atualizado_em',
    indexes: [
      {
        fields: ['usuario_id'],
      },
    ],
  }
);
