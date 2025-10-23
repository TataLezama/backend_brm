import { Router } from 'express';
import { authMiddleware } from '../middlewares/auth.middleware.js';
import { getAllOrders, getOrderById, createOrder } from '../controllers/orders.controller.js';

const router = Router();

/**
 * @api {get} /orders Obtener todas las órdenes
 * @apiName GetAllOrders
 * @apiGroup Orders
 * @apiVersion 1.0.0
 * @apiPermission client
 * @apiDescription Devuelve todas las órdenes del usuario autenticado.  
 * Si el usuario es administrador, puede ver todas las órdenes existentes.
 *
 * @apiHeader {String} Authorization Token JWT del usuario autenticado.
 *
 * @apiSuccess {String} id ID de la orden.
 * @apiSuccess {Date} fecha Fecha en que se realizó la compra.
 * @apiSuccess {Number} total Total de la orden.
 * @apiSuccess {Object[]} products Lista de productos asociados a la orden.
 * @apiSuccess {UUID} products.id ID del producto.
 * @apiSuccess {String} products.nombre Nombre del producto.
 * @apiSuccess {Number} products.precioUnitario Precio del producto al momento de la compra.
 * @apiSuccess {Number} products.cantidad Cantidad comprada.
 *
 * @apiSuccessExample {json} Ejemplo de respuesta:
 * HTTP/1.1 200 OK
 * [
 *   {
 *     "id": "2b70f1c2-63fb-4ac9-b08d-2a05bb3a8c2a",
 *     "fecha": "2025-10-22T17:40:10.000Z",
 *     "total": 230.00,
 *     "products": [
 *       {
 *         "id": "a21b...",
 *         "nombre": "Mouse inalámbrico",
 *         "precioUnitario": 30,
 *         "cantidad": 2
 *       }
 *     ]
 *   }
 * ]
 */

/**
 * @api {get} /orders/:id Obtener detalle de una orden
 * @apiName GetOrderById
 * @apiGroup Orders
 * @apiVersion 1.0.0
 * @apiPermission client
 * @apiDescription Devuelve el detalle completo de una orden específica del usuario autenticado.
 *
 * @apiHeader {String} Authorization Token JWT del usuario autenticado.
 *
 * @apiParam {UUID} id ID de la orden.
 *
 * @apiSuccess {UUID} id ID de la orden.
 * @apiSuccess {Date} fecha Fecha de compra.
 * @apiSuccess {Number} total Total pagado.
 * @apiSuccess {Object[]} products Lista de productos comprados.
 * @apiSuccess {String} products.nombre Nombre del producto.
 * @apiSuccess {Number} products.precioUnitario Precio al momento de la compra.
 * @apiSuccess {Number} products.cantidad Cantidad comprada.
 *
 * @apiError (404) NotFound Orden no encontrada.
 *
 * @apiSuccessExample {json} Ejemplo de respuesta:
 * HTTP/1.1 200 OK
 * {
 *   "id": "8e5c4f1a-777c-4d0f-b5b0-9c3b4d1e1d8f",
 *   "fecha": "2025-10-21T20:15:00.000Z",
 *   "total": 180.00,
 *   "products": [
 *     { "nombre": "Monitor 24''", "precioUnitario": 150, "cantidad": 1 },
 *     { "nombre": "Mouse inalámbrico", "precioUnitario": 30, "cantidad": 1 }
 *   ]
 * }
 */

/**
 * @api {post} /orders Crear una nueva orden
 * @apiName CreateOrder
 * @apiGroup Orders
 * @apiVersion 1.0.0
 * @apiPermission client
 * @apiDescription Crea una nueva orden para el usuario autenticado.  
 * Cada orden puede incluir uno o varios productos con su cantidad correspondiente.
 *
 * @apiHeader {String} Authorization Token JWT del usuario autenticado.
 *
 * @apiBody {Object[]} productos Lista de productos a comprar.
 * @apiBody {UUID} productos.productId ID del producto.
 * @apiBody {Number} productos.cantidad Cantidad del producto.
 *
 * @apiSuccess {String} message Mensaje de confirmación.
 * @apiSuccess {Object} order Detalle de la orden creada.
 * @apiSuccess {UUID} order.id ID de la orden.
 * @apiSuccess {Number} order.total Total de la compra.
 * @apiSuccess {Object[]} order.productos Productos comprados.
 *
 * @apiSuccessExample {json} Ejemplo de respuesta:
 * HTTP/1.1 201 Created
 * {
 *   "message": "Orden creada con éxito",
 *   "order": {
 *     "id": "43a7d0a1-95de-4cf1-b6a3-0cbda7a5e4a3",
 *     "total": 230,
 *     "productos": [
 *       { "productId": "1a2b...", "cantidad": 2, "precio": 50 },
 *       { "productId": "3c4d...", "cantidad": 1, "precio": 130 }
 *     ]
 *   }
 * }
 *
 * @apiError (400) BadRequest No se enviaron productos válidos.
 * @apiError (500) ServerError Error interno al crear la orden.
 */

router.get('/', authMiddleware, getAllOrders);
router.get('/:id', authMiddleware, getOrderById);
router.post('/', authMiddleware, createOrder);

export default router;