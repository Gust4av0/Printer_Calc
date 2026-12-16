
import app from './app';
import { sequelize } from './config/database';

import './models/material.model';
import './models/impressora.model';

const PORT = Number(process.env.PORT) || 3002;

async function iniciar() {
  try {
    await sequelize.authenticate();

    console.log('Conexão com catalog_db estabelecida.');

    await sequelize.sync();

    console.log('Tabelas do catálogo sincronizadas.');

    app.listen(PORT, '0.0.0.0', () => {
      console.log(`catalog-service rodando na porta ${PORT}`);
    });
  } catch (erro) {
    console.error('Falha ao conectar/sincronizar com o MySQL:', erro);
    process.exit(1);
  }
}

iniciar();
