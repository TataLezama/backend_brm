import { getUserById } from './users.controller.js';

import Order from '../models/Order.js';
import OrderProduct from '../models/OrderProduct.js';
import Product from '../models/Product.js';

const getAllOrders = async (req, res) => {
  try {

    let orders;
    const { userId } = req.body;

    const user = await getUserById(userId);

    if (!user)
        return res.status(404).json({ error: 'Usuario no encontrado' });

    if ( user.role === 'admin' ){
        orders = await Order.findAll({
            include: [{
                model: Product,
                as: 'products',
                through: {
                  model: OrderProduct,
                  attributes: ['quantity', 'price'],
                },
                attributes: ['name'],
            }],
        });
    } else {
        orders = await Order.findAll({ 
          where: { userId: user.id },
          include: [{
            model: Product,
            as: 'products',
            through: {
              model: OrderProduct,
              attributes: ['quantity', 'price'],
            },
            attributes: ['name'],
          }],
        });
    }

    res.status(200).json(orders);

  } catch (error) {
    console.log(error);
    res.status(500).json({ error: 'Error al obtener todos los pedidos' });
  }
};

const getOrderById = async (req, res) => {
  try {
    const { userId } = req.body;

    const user = await getUserById(userId);

    if (!user)
        return res.status(404).json({ error: 'Usuario no encontrado' });

    const order = await Order.findByPk(req.params.id, {
      include: [{
        model: Product,
        as: 'products',
        through: {
          model: OrderProduct,
          attributes: ['quantity', 'price'],
        },
        attributes: ['name'],
      }],
    });

    if ( !order )
        return res.status(404).json({ error: 'Orden no fue encontrada' });

    if ( order.userId !== userId && user.role === 'client' )
        return res.status(403).json({ error: 'Acceso denegado' });

    res.status(200).json(order);

  } catch (error) {
    console.log(error);
    res.status(500).json({ error: 'Error al obtener la orden' });
  }
};

const createOrder = async (req, res) => {
  try {
    const { userId, purchaseDate, total, products } = req.body;

    const order = await Order.create({
        userId,
        purchaseDate: purchaseDate || new Date(),
        total,
    });

    const orderProducts = await OrderProduct.bulkCreate(products.map(product => ({
        orderId: order.id,
        productId: product.id,
        quantity: product.quantity,
        price: product.price,
    })));

    res.status(201).json({ order, orderProducts });

  } catch (error) {
    console.log(error);
    res.status(500).json({ error: 'Error al crear el pedido' });
  }
};

const getOrderProductsHistory = async (req, res) => {
  try {

    const { userId } = req.body;

    const user = await getUserById(userId);

    if (!user)
        return res.status(404).json({ error: 'Usuario no encontrado' });

    const orders = await Order.findAll({
      where: { userId: user.id },
      include: [{
        model: Product,
        as: 'products',
        through: {
          model: OrderProduct,
          attributes: ['quantity', 'price'],
        },
        attributes: ['id', 'name'],
      }],
      order: [['purchaseDate', 'DESC']],
    });

    if ( !orders )
        return res.status(404).json({ error: 'No hay pedidos para mostrar' });

    const products = orders.flatMap((order) =>
      order.products.map((product) => ({
        orderId: order.id,
        purchaseDate: order.purchaseDate,
        productoId: product.id,
        name: product.name,
        quantity: product.orders_products.quantity,
        price: product.orders_products.price,
      }))
    );

    res.status(200).json(products);

  } catch (error) {
    console.log(error);
    res.status(500).json({ error: 'Error al obtener el historial de productos comprados' });
  }
};

export { getAllOrders, getOrderById, createOrder, getOrderProductsHistory };