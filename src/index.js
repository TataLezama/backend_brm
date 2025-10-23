import dotenv from 'dotenv';
import app from './app.js';
import sequelize from './config/database.js';

/**
 * Activar para crear las tablas en la base de datos
 **/ 
import './models/index.js';
// import './models/User.js';
// import './models/Product.js';
// import './models/Order.js';
// import './models/OrderProduct.js';

dotenv.config();

const main = async () => {
  try {
    await sequelize.authenticate();
    console.log('Database has been connected successfully.');

    await sequelize.sync({ force: false });
    console.log('Database has been synced successfully.');

    app.listen(process.env.PORT || 3000, () => {
      console.log('Server is running on port', process.env.PORT || 3000);
    });
    
  } catch (error) {
    console.error('Error syncing database:', error);
  }
}

main();

