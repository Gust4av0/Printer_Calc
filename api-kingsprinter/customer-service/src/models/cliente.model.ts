
import {
  DataTypes,
  Model,
  Optional,
} from 'sequelize';

import { sequelize } from '../config/database';

interface ClienteAttributes {
  id: number;
  usuario_id: number;
  nome: string;
  telefone?: string | null;
  email?: string | null;
  cidade?: string | null;
  instagram?: string | null;
  observacoes?: string | null;
  ativo: boolean;
  criado_em?: Date;
  atualizado_em?: Date;
}

type ClienteCreationAttributes = Optional<
  ClienteAttributes,
  | 'id'
  | 'telefone'
  | 'email'
  | 'cidade'
  | 'instagram'
  | 'observacoes'
  | 'ativo'
  | 'criado_em'
  | 'atualizado_em'
>;

class Cliente extends Model<ClienteAttributes, ClienteCreationAttributes> {
  declare id: number;
  declare usuario_id: number;
  declare nome: string;
  declare telefone: string | null;
  declare email: string | null;
  declare cidade: string | null;
  declare instagram: string | null;
  declare observacoes: string | null;
  declare ativo: boolean;
  declare criado_em: Date;
  declare atualizado_em: Date;
}

Cliente.init(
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
    telefone: {
      type: DataTypes.STRING(20),
      allowNull: true,
    },
    email: {
      type: DataTypes.STRING(150),
      allowNull: true,
    },
    cidade: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
    instagram: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
    observacoes: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    ativo: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    },
    criado_em: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
    atualizado_em: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    sequelize,
    tableName: 'clientes',
    timestamps: true,
    createdAt: 'criado_em',
    updatedAt: 'atualizado_em',
  }
);

export default Cliente;
