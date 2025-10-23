import { Router } from 'express';
import { authMiddleware } from '../middlewares/auth.middleware.js';
import { getOrderProductsHistory } from '../controllers/orders.controller.js';

const router = Router();

/**
 * @api {get} /history Obtener historial de productos comprados
 * @apiName GetOrderProductsHistory
 * @apiGroup Orders
 * @apiVersion 0.0.1
 * @apiPermission client | admin
 * @apiDescription Devuelve un historial de todos los productos comprados por el usuario autenticado,  
 * incluyendo fecha de compra, cantidad y precio unitario.
 *
 * @apiHeader {String} Authorization Token JWT del usuario autenticado.
 *
 * @apiSuccess {Object[]} historial Lista de productos comprados.
 * @apiSuccess {UUID} historial.orderId ID de la orden donde se realizó la compra.
 * @apiSuccess {Date} historial.purchaseDate Fecha en que se realizó la compra.
 * @apiSuccess {UUID} historial.productId ID del producto comprado.
 * @apiSuccess {String} historial.name Nombre del producto.
 * @apiSuccess {Number} historial.quantity Cantidad adquirida.
 * @apiSuccess {Number} historial.price Precio unitario del producto.
 *
 * @apiSuccessExample {json} Ejemplo de respuesta:
 * HTTP/1.1 200 OK
 * [
 *   {
 *     "orderId": "b0e7a...",
 *     "purchaseDate": "2025-10-22T16:21:10.000Z",
 *     "productId": "f2a1b...",
 *     "name": "Monitor 24''",
 *     "quantity": 1,
 *     "price": 150
 *   },
 *   {
 *     "orderId": "b0e7a...",
 *     "purchaseDate": "2025-10-22T16:21:10.000Z",
 *     "productId": "a9c33...",
 *     "name": "Teclado mecánico",
 *     "quantity": 2,
 *     "price": 50
 *   }
 * ]
 *
 * @apiError (401) Unauthorized Token no proporcionado o inválido | Usuario no encontrado.
 * @apiError (500) ServerError Error interno al obtener el historial de productos comprados.
 */

router.get('/', authMiddleware, getOrderProductsHistory);

export default router;