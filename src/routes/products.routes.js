import { Router } from 'express';
import { adminMiddleware, authMiddleware } from '../middlewares/auth.middleware.js';
import { getAllProducts, getProductById, createProduct, updateProduct, deleteProduct } from '../controllers/products.controller.js';

const router = Router();

/**
 * @api {get} /products Obtener todos los productos
 * @apiName GetAllProducts
 * @apiGroup Products
 * @apiVersion 0.0.1
 * @apiPermission admin | client
 * @apiDescription Devuelve la lista completa de productos disponibles en el inventario.
 *
 * @apiHeader {String} Authorization Token JWT del usuario autenticado.
 *
 * @apiSuccess {UUID} id ID del producto.
 * @apiSuccess {String} batchNumber Número de lote.
 * @apiSuccess {String} name Nombre del producto.
 * @apiSuccess {Number} price Precio actual.
 * @apiSuccess {Number} stock Cantidad disponible.
 * @apiSuccess {Date} dateAd Date de ingreso al inventario.
 * @apiSuccess {Date}  createdAt Fecha de creación.
 * @apiSuccess {Date}  updatedAt Fecha de actualización.
 *
 * @apiSuccessExample {json} Ejemplo de respuesta:
 * HTTP/1.1 200 OK
 * [
 *   {
 *     "id": "7a812a52-0f32-4b91-a7f4-314ebcbcc0b9",
 *     "batchNumber": "A123",
 *     "name": "Monitor 24''",
 *     "price": 150.00,
 *     "stock": 10,
 *     "dateAd": "2025-10-20T14:00:00.000Z",
 *     "createdAt": "2025-10-22T15:45:00.000Z",
 *     "updatedAt": "2025-10-22T15:45:00.000Z"
 *   }
 * ]
 * @apiError (401) Unauthorized Token no proporcionado o inválido | Usuario no encontrado.
 * @apiError (500) ServerError Error al obtener todos los productos.
 */

/**
 * 
 * @api {get} /products/:id Obtener detalle de un producto
 * @apiName GetProductById
 * @apiGroup Products
 * @apiVersion 0.0.1
 * @apiPermission admin | client
 * @apiDescription Devuelve el detalle completo de un producto específico del inventario.
 *
 * @apiHeader {String} Authorization Token JWT del usuario autenticado.
 *
 * @apiParam {UUID} id ID del producto.
 *
 * @apiSuccess {UUID} id ID del producto.
 * @apiSuccess {String} batchNumber Número de lote.
 * @apiSuccess {String} name Nombre del producto.
 * @apiSuccess {Number} price Precio actual.
 * @apiSuccess {Number} stock Cantidad disponible.
 * @apiSuccess {Date} dateAd Date de ingreso al inventario.
 * @apiSuccess {Date}  createdAt Fecha de creación.
 * @apiSuccess {Date}  updatedAt Fecha de actualización.
 *
 * @apiSuccessExample {json} Ejemplo de respuesta:
 * HTTP/1.1 200 OK
 * {
 *   "id": "7a812a52-0f32-4b91-a7f4-314ebcbcc0b9",
 *   "batchNumber": "A123",
 *   "name": "Monitor 24''",
 *   "price": 150.00,
 *   "stock": 10,
 *   "dateAd": "2025-10-20T14:00:00.000Z",
 *   "createdAt": "2025-10-22T15:45:00.000Z",
 *   "updatedAt": "2025-10-22T15:45:00.000Z"
 * }
 *
 * @apiError (401) Unauthorized Token no proporcionado o inválido | Usuario no encontrado.
 * @apiError (404) NotFound Producto no existe.
 * @apiError (500) ServerError Error al obtener el producto.
 */

/**
 * @api {post} /products Crear un nuevo producto
 * @apiName CreateProduct
 * @apiGroup Products
 * @apiVersion 0.0.1
 * @apiPermission admin
 * @apiDescription Crea un nuevo producto en el inventario (solo para administradores).
 *
 * @apiHeader {String} Authorization Token JWT del administrador.
 *
 * @apiBody {String} name Nombre del producto.
 * @apiBody {String} batchNumber Número de lote.
 * @apiBody {Number} price Precio del producto.
 * @apiBody {Number} stock Cantidad inicial disponible.
 *
 * @apiSuccess {Object} Datos del producto creado.
 *
 * @apiSuccessExample {json} Ejemplo de respuesta:
 * HTTP/1.1 201 Created
 * {
 *   "id": "d9434a01-0a73-46b2-9e3e-9233b6a1b9d7",
 *   "dateAd": "2025-10-22T15:45:00.000Z",
 *   "name": "Teclado mecánico",
 *   "price": 80,
 *   "stock": 15,
 *   "batchNumber": "A123",
 *   "createdAt": "2025-10-22T15:45:00.000Z",
 *   "updatedAt": "2025-10-22T15:45:00.000Z"
 * }
 * 
 * @apiError (400) BadRequest El batchNumber ya está registrado.
 * @apiError (401) Unauthorized Token no proporcionado o inválido | Usuario no encontrado.
 * @apiError (403) Forbidden Acceso solo para administradores.
 * @apiError (500) ServerError Error interno al crear el producto.
 */

/**
 * @api {put} /products/:id Actualizar producto
 * @apiName UpdateProduct
 * @apiGroup Products
 * @apiVersion 0.0.1
 * @apiPermission admin
 * @apiDescription Actualiza los datos de un producto existente.
 *
 * @apiHeader {String} Authorization Token JWT del administrador.
 *
 * @apiParam {UUID} id ID del producto.
 * @apiBody {String} [name] Nombre del producto.
 * @apiBody {String} [batchNumber] Número de lote.
 * @apiBody {Number} [price] Precio actualizado.
 * @apiBody {Number} [stock] Cantidad disponible.
 *
 * @apiSuccess {Object} product Datos actualizados del producto.
 * 
 * @apiSuccessExample {json} Ejemplo de respuesta:
 * HTTP/1.1 200 OK
 * [
 *   1,
 *   [
 *      {
 *        "dateAd": "2025-10-22T15:45:00.000Z",
 *        "name": "Teclado mecánico",
 *        "price": 80,
 *        "stock": 15,
 *        "batchNumber": "A123",
 *        "createdAt": "2025-10-22T15:45:00.000Z",
 *        "updatedAt": "2025-10-22T15:45:00.000Z"
 *       }
 *   ]
 * ]
 *
 * @apiError (400) BadRequest El batchNumber ya está registrado.
 * @apiError (401) Unauthorized Token no proporcionado o inválido | Usuario no encontrado.
 * @apiError (403) Forbidden Acceso solo para administradores.
 * @apiError (404) NotFound Producto no existe.
 * @apiError (500) ServerError Error interno al actualizar el producto.
 */

/**
 * @api {delete} /products/:id Eliminar producto
 * @apiName DeleteProduct
 * @apiGroup Products
 * @apiVersion 0.0.1
 * @apiPermission admin
 * @apiDescription Elimina un producto del inventario de forma permanente.
 *
 * @apiHeader {String} Authorization Token JWT del administrador.
 *
 * @apiParam {UUID} id ID del producto a eliminar.
 *
 * @apiSuccess {Number} 1 Confirmación de eliminación.
 * 
 * @apiSuccessExample {json} Ejemplo de respuesta:
 * HTTP/1.1 200 OK
 * 1
 *
 * @apiError (401) Unauthorized Token no proporcionado o inválido | Usuario no encontrado.
 * @apiError (403) Forbidden Acceso solo para administradores.
 * @apiError (404) NotFound El producto no existe.
 * @apiError (500) ServerError Error interno al eliminar el producto.
 */

router.get('/', authMiddleware, getAllProducts);
router.get('/:id', authMiddleware, getProductById);
router.post('/', authMiddleware, adminMiddleware, createProduct);
router.put('/:id', authMiddleware, adminMiddleware, updateProduct);
router.delete('/:id', authMiddleware, adminMiddleware, deleteProduct);

export default router;