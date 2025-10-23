import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Product = sequelize.define('products', {
    id: { type: DataTypes.UUID, primaryKey: true, defaultValue: DataTypes.UUIDV4 },
    batchNumber: { type: DataTypes.STRING, allowNull: false, unique: true },
    name: { type: DataTypes.STRING, allowNull: false },
    price: { type: DataTypes.FLOAT, defaultValue: 0 },
    stock: { type: DataTypes.INTEGER, defaultValue: 0 },
    dateAd: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
});

export default Product;