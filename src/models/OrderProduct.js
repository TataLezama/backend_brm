import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const OrderProduct = sequelize.define('orders_products', {
    id: { type: DataTypes.UUID, primaryKey: true, defaultValue: DataTypes.UUIDV4 },
    quantity: { type: DataTypes.INTEGER, defaultValue: 0 },
    price: { type: DataTypes.FLOAT, defaultValue: 0 },
});

export default OrderProduct;