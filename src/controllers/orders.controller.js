import { getUserById } from './users.controller.js';

import Order from '../models/Order.js';
import OrderProduct from '../models/OrderProduct.js';
import Product from '../models/Product.js';
import User from '../models/User.js';

const getAllOrders = async (req, res) => {
  try {

    let orders;
    const { userId } = req.body;

    const user = await getUserById(userId);

    if (!user)
        return res.status(404).json({ error: 'Usuario no encontrado' });

    if ( user.role === 'admin' ){
        orders = await Order.findAll({
          attributes: {  exclude: ['userId'] },
          include: [
            {
              model: Product,
              as: 'products',
              through: {
                attributes: ['quantity', 'price'],
              },
            },
            {
              model: User,
              attributes: ['id', 'name', 'email'],
            },
          ],
        });

    } else {
        orders = await Order.findAll({ 
          where: { userId: user.id },
          attributes: {  exclude: ['userId'] },
          include: [
            {
              model: Product,
              as: 'products',
              attributes: ['id', 'name', 'batchNumber'],
              through: {
                attributes: ['quantity', 'price'],
              },
            },
          ],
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
    let order;
    const { id } = req.params;
    const { userId } = req.body;

    const user = await getUserById(userId);

    if (!user)
        return res.status(404).json({ error: 'Usuario no encontrado' });

    if ( user.role === 'admin' ){
       order = await Order.findByPk(id, {
          attributes: {  exclude: ['userId'] },
          include: [
            {
              model: Product,
              as: 'products',
              through: {
                attributes: ['quantity', 'price'],
              },
            },
            {
              model: User,
              attributes: ['id', 'name', 'email'],
            },
          ],
        });
    } else {
      order = await Order.findByPk(id, {
        include: [{
          model: Product,
          as: 'products',
          through: {
            model: OrderProduct,
            attributes: ['quantity', 'price'],
          },
          attributes: ['name', 'batchNumber'],
        }],
      });
    }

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
    let productsInsert = [];
    let total = 0;
    const { userId, products } = req.body;

    if ( !userId ){
      return res.status(400).json({ error: 'Falta el campo userId' });
    } else {
      const user = await getUserById(userId);

      if (!user)
          return res.status(404).json({ error: 'Usuario no existe' });
    }

    if ( !products || products.length === 0 )
        return res.status(400).json({ error: 'Falta el campo products' });

    for ( const product of products ) {
      if ( !product.quantity )
            return res.status(400).json({ error: 'Falta el campo quantity en algunos productos' });
          
      if ( !product.id ){
        return res.status(400).json({ error: 'Falta el campo Id en algunos productos' });
      } else {
        const productDB = await Product.findByPk(product.id);
        if ( !productDB )
            return res.status(404).json({ error: 'El producto no existe' });

        productsInsert.push({
          id: productDB.id,
          quantity: product.quantity,
          price: productDB.price,
        });
        total += product.quantity * productDB.price;
      }

    }

    const order = await Order.create({
        userId,
        purchaseDate: new Date(),
        total,
    });

    const orderProducts = await OrderProduct.bulkCreate(productsInsert.map(product => ({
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
        return res.status(404).json({ error: 'Usuario no existe' });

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