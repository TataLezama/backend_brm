import { Router } from 'express';
import { authMiddleware } from '../middlewares/auth.middleware.js';
import { getAllOrders, getOrderById, createOrder } from '../controllers/orders.controller.js';

const router = Router();

/**
 * @api {get} /orders Obtener todas las órdenes
 * @apiName GetAllOrders
 * @apiGroup Orders
 * @apiVersion 0.0.1
 * @apiPermission client | admin
 * @apiDescription Devuelve todas las órdenes del usuario autenticado.  
 * Si el usuario es administrador, puede ver todas las órdenes existentes.
 *
 * @apiHeader {String} Authorization Token JWT del usuario autenticado.
 *
 * @apiSuccess {UUID} id ID de la orden.
 * @apiSuccess {Date} purchaseDate Fecha en que se realizó la compra.
 * @apiSuccess {Number} total Total de la orden.
 * @apiSuccess {String} status Estado de la orden (pendiente, entregado, cancelado).
 * @apiSuccess {Object[]} products Lista de productos asociados a la orden.  
 * @apiSuccess {UUID} products.id ID del producto.
 * @apiSuccess {String} products.name Nombre del producto.
 * @apiSuccess {String} products.batchNumber Número de lote del producto.
 * @apiSuccess {Object[]} products.orders_products Información de cantidad y precio de cada producto.
 * @apiSuccess {Number} products.orders_products.quantity Cantidad comprada.
 * @apiSuccess {Number} products.orders_products.price Precio del producto al momento de la compra.
 *
 * @apiSuccessExample {json} Ejemplo de respuesta:
 * HTTP/1.1 200 OK
 * [
 *   {
 *     "id": "2b70f1c2-63fb-4ac9-b08d-2a05bb3a8c2a",
 *     "purchaseDate": "2025-10-22T17:40:10.000Z",
 *     "status": "pending",
 *     "products": [
 *       { 
 *         "id": "a21b...",
 *         "name": "Mouse inalámbrico",
 *         "batchNumber": "A123",
 *         "orders_products": [
 *           {
 *             "quantity": 2,
 *             "price": 50
 *           }
 *         ]
 *       },
 *   }
 * ]
 * 
 * @apiError (401) Unauthorized Token no proporcionado o inválido | Usuario no encontrado.
 * @apiError (500) ServerError Error interno al crear la orden.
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
 * @apiSuccess {Date} purchaseDate Fecha de compra.
 * @apiSuccess {Number} total Total pagado (cantidad × precioUnitario).
 * @apiSuccess {String} status Estado de la orden (pendiente, entregado, cancelado).
 * @apiSuccess {Object[]} products Lista de productos comprados.
 * @apiSuccess {String} products.name Nombre del producto.
 * @apiSuccess {String} products.batchNumber Número de lote del producto.
 * @apiSuccess {Object[]} products.orders_products Información de cantidad y precio de cada producto.
 * @apiSuccess {Number} products.orders_products.quantity Cantidad comprada.
 * @apiSuccess {Number} products.orders_products.price Precio al momento de la compra.
 *
 * @apiSuccessExample {json} Ejemplo de respuesta:
 * HTTP/1.1 200 OK
 * {
 *   "id": "8e5c4f1a-777c-4d0f-b5b0-9c3b4d1e1d8f",
 *   "purchaseDate": "2025-10-21T20:15:00.000Z",
 *   "status": "pending",
 *   "total": 180,
 *   "products": [
 *     {
 *       "name": "Monitor 24''",
 *       "batchNumber": "A123",
 *       "orders_products": [
 *         {
 *           "quantity": 1,
 *           "price": 150
 *         }
 *       ]
 *     },
 *     {
 *       "name": "Mouse inalámbrico",
 *       "batchNumber": "A123",
 *       "orders_products": [
 *         {
 *           "quantity": 1,
 *           "price": 30
 *         }
 *       ]
 *     }
 * }
 * @apiError (401) Unauthorized Token no proporcionado o inválido | Usuario no encontrado.
 * @apiError (403) Forbidden Acceso denegado.
 * @apiError (404) NotFound Orden no fue encontrada.
 * @apiError (500) ServerError Error interno al crear la orden.
 */

/**
 * @api {post} /orders Crear una nueva orden
 * @apiName CreateOrder
 * @apiGroup Orders
 * @apiVersion 0.0.1
 * @apiPermission client | admin
 * @apiDescription Crea una nueva orden para el usuario autenticado.  
 * Cada orden puede incluir uno o varios productos con su cantidad correspondiente.
 *
 * @apiHeader {String} Authorization Token JWT del usuario autenticado.
 *
 * @apiBody {Object[]} Datos de la compra.
 * @apiBody {UUID} userId ID del usuario.
 * @apiBody {Object[]} products Lista de productos a comprar.
 * @apiBody {UUID} products.productId ID del producto.
 * @apiBody {Number} products.quantity Cantidad del producto.
 *
 * @apiSuccess {Object} order Detalle de la orden creada.
 * @apiSuccess {UUID} order.id ID de la orden.
 * @apiSuccess {Number} order.total Total de la compra.
 * @apiSuccess {Object[]} order.productos Productos comprados.
 *
 * @apiSuccessExample {json} Ejemplo de respuesta:
 * HTTP/1.1 201 Created
 * {
 *   "order": {
 *     "id": "43a7d0a1-95de-4cf1-b6a3-0cbda7a5e4a3",
 *     "status": "pending",
 *     "purchaseDate": "2025-10-22T17:40:10.000Z",
 *     "total": 230,
 *     "updatedAt": "2025-10-22T17:40:10.000Z",
 *     "createdAt": "2025-10-22T17:40:10.000Z",
 *   },
 *   "orderProducts": [
 *     { 
 *      "id": "2b70f1c2-63fb-4ac9-b08d-2a05bb3a8c2a",
 *      "quantity": 2,
 *      "price": 50,
 *      "createdAt": "2025-10-22T17:40:10.000Z",
 *      "updatedAt": "2025-10-22T17:40:10.000Z"
 *     },
 *     { 
 *      "id": "a21b...",
 *      "quantity": 1,
 *      "price": 130,
 *      "createdAt": "2025-10-22T17:40:10.000Z",
 *      "updatedAt": "2025-10-22T17:40:10.000Z"
 *     }
 *   ]
 * }
 *
 * @apiError (400) BadRequest Falta el campo userId | falta el campo products | falta el campo quantity en algunos productos | falta el campo Id en algunos productos.
 * @apiError (401) Unauthorized Token no proporcionado o inválido | Usuario no encontrado.
 * @apiError (404) NotFound El usuario no existe | El producto no existe.
 * @apiError (500) ServerError Error interno al crear la orden.
 */

router.get('/', authMiddleware, getAllOrders);
router.get('/:id', authMiddleware, getOrderById);
router.post('/', authMiddleware, createOrder);

export default router;