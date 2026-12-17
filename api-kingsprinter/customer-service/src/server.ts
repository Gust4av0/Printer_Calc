
import app from './app';
import { sequelize } from './config/database';

import './models/cliente.model';

const PORT = Number(process.env.PORT) || 3003;

async function iniciar() {
  try {
    await sequelize.authenticate();

    console.log('Conexão com customer_db estabelecida.');

    await sequelize.sync();

    console.log('Tabelas de clientes sincronizadas.');

    app.listen(PORT, '0.0.0.0', () => {
      console.log(`customer-service rodando na porta ${PORT}`);
    });
  } catch (erro) {
    console.error(
      'Falha ao conectar/sincronizar com o MySQL:',
      erro
    );

    process.exit(1);
  }
}

iniciar();
