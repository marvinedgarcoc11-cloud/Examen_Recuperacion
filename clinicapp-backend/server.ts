import dotenv from 'dotenv';
dotenv.config();

import app from './app';
import sequelize from './src/infrastructure/database/connection';
import './src/infrastructure/models/Doctor';
import './src/infrastructure/models/Cita';

const PORT = process.env.PORT || 3000;

async function main() {
  try {
    await sequelize.authenticate();
    console.log('✅ Conexión a PostgreSQL establecida');
    await sequelize.sync({ alter: true });
    console.log('✅ Tablas sincronizadas');
    app.listen(PORT, () => {
      console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('❌ Error al iniciar:', error);
  }
}

main();