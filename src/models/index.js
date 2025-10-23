import User from './User.js';
import Order from './Order.js';
import Product from './Product.js';
import OrderProduct from './OrderProduct.js';

User.hasMany(Order, { foreignKey: 'userId', sourceKey: 'id' });
Order.belongsTo(User, { foreignKey: 'userId', targetKey: 'id' });

Order.belongsToMany(Product, {
  through: OrderProduct,
  foreignKey: 'orderId',
  otherKey: 'productId',
});

Product.belongsToMany(Order, {
  through: OrderProduct,
  foreignKey: 'productId',
  otherKey: 'orderId',
});

