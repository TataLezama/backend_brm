import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Order = sequelize.define('orders', {
    id: { type: DataTypes.UUID, primaryKey: true, defaultValue: DataTypes.UUIDV4 },
    userId: { type: DataTypes.UUID, allowNull: false },
    purchaseDate: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
    total: { type: DataTypes.FLOAT, defaultValue: 0 },
    status: { type: DataTypes.ENUM('pending', 'delivered', 'canceled'), defaultValue: 'pending' },
});

export default Order
