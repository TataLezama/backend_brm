import { Router } from 'express';
import { authMiddleware } from '../middlewares/auth.middleware.js';
import { getOrderProductsHistory } from '../controllers/orders.controller.js';

const router = Router();

/**
 * @api {get} /history Obtener historial de productos comprados
 * @apiName GetOrderProductsHistory
 * @apiGroup Orders
 * @apiVersion 1.0.0
 * @apiPermission client
 * @apiDescription Devuelve un historial de todos los productos comprados por el usuario autenticado,  
 * incluyendo fecha de compra, cantidad, precio unitario y subtotal.
 *
 * @apiHeader {String} Authorization Token JWT del usuario autenticado.
 *
 * @apiSuccess {String} message Mensaje descriptivo.
 * @apiSuccess {Number} totalProductos Cantidad total de productos comprados.
 * @apiSuccess {Object[]} historial Lista de productos comprados.
 * @apiSuccess {UUID} historial.orderId ID de la orden donde se realizó la compra.
 * @apiSuccess {Date} historial.fecha Fecha en que se realizó la compra.
 * @apiSuccess {UUID} historial.productoId ID del producto comprado.
 * @apiSuccess {String} historial.nombre Nombre del producto.
 * @apiSuccess {Number} historial.cantidad Cantidad adquirida.
 * @apiSuccess {Number} historial.precioUnitario Precio unitario del producto.
 * @apiSuccess {Number} historial.subtotal Subtotal calculado (cantidad × precioUnitario).
 *
 * @apiSuccessExample {json} Ejemplo de respuesta:
 * HTTP/1.1 200 OK
 * {
 *   "message": "Historial de productos comprados",
 *   "totalProductos": 4,
 *   "historial": [
 *     {
 *       "orderId": "b0e7a...",
 *       "fecha": "2025-10-22T16:21:10.000Z",
 *       "productoId": "f2a1b...",
 *       "nombre": "Monitor 24''",
 *       "cantidad": 1,
 *       "precioUnitario": 150,
 *       "subtotal": 150
 *     },
 *     {
 *       "orderId": "b0e7a...",
 *       "fecha": "2025-10-22T16:21:10.000Z",
 *       "productoId": "a9c33...",
 *       "nombre": "Teclado mecánico",
 *       "cantidad": 2,
 *       "precioUnitario": 50,
 *       "subtotal": 100
 *     }
 *   ]
 * }
 *
 * @apiError (401) Unauthorized Token no proporcionado o inválido.
 * @apiError (500) ServerError Error interno al obtener el historial de productos.
 */

router.get('/', authMiddleware, getOrderProductsHistory);

export default router;