import { Router } from 'express';
import { adminMiddleware, authMiddleware } from '../middlewares/auth.middleware.js';
import { getAllProducts, createProduct, updateProduct, deleteProduct } from '../controllers/products.controller.js';

const router = Router();

/**
 * @api {get} /products Obtener todos los productos
 * @apiName GetAllProducts
 * @apiGroup Products
 * @apiVersion 1.0.0
 * @apiPermission client
 * @apiDescription Devuelve la lista completa de productos disponibles en el inventario.
 *
 * @apiHeader {String} Authorization Token JWT del usuario autenticado.
 *
 * @apiSuccess {UUID} id ID del producto.
 * @apiSuccess {String} nombre Nombre del producto.
 * @apiSuccess {String} lote Número de lote.
 * @apiSuccess {Number} precio Precio actual.
 * @apiSuccess {Number} cantidad Cantidad disponible.
 * @apiSuccess {Date} fechaIngreso Fecha de ingreso al inventario.
 *
 * @apiSuccessExample {json} Ejemplo de respuesta:
 * HTTP/1.1 200 OK
 * [
 *   {
 *     "id": "7a812a52-0f32-4b91-a7f4-314ebcbcc0b9",
 *     "nombre": "Monitor 24''",
 *     "lote": "A123",
 *     "precio": 150.00,
 *     "cantidad": 10,
 *     "fechaIngreso": "2025-10-20T14:00:00.000Z"
 *   }
 * ]
 */

/**
 * @api {post} /products Crear un nuevo producto
 * @apiName CreateProduct
 * @apiGroup Products
 * @apiVersion 1.0.0
 * @apiPermission admin
 * @apiDescription Crea un nuevo producto en el inventario (solo para administradores).
 *
 * @apiHeader {String} Authorization Token JWT del administrador.
 *
 * @apiBody {String} nombre Nombre del producto.
 * @apiBody {String} lote Número de lote.
 * @apiBody {Number} precio Precio del producto.
 * @apiBody {Number} cantidad Cantidad inicial disponible.
 * @apiBody {Date} [fechaIngreso] Fecha de ingreso (por defecto, actual).
 *
 * @apiSuccess {String} message Mensaje de confirmación.
 * @apiSuccess {Object} product Datos del producto creado.
 *
 * @apiSuccessExample {json} Ejemplo de respuesta:
 * HTTP/1.1 201 Created
 * {
 *   "message": "Producto creado correctamente",
 *   "product": {
 *     "id": "d9434a01-0a73-46b2-9e3e-9233b6a1b9d7",
 *     "nombre": "Teclado mecánico",
 *     "precio": 80,
 *     "cantidad": 15,
 *     "fechaIngreso": "2025-10-22T15:45:00.000Z"
 *   }
 * }
 */

/**
 * @api {put} /products/:id Actualizar producto
 * @apiName UpdateProduct
 * @apiGroup Products
 * @apiVersion 1.0.0
 * @apiPermission admin
 * @apiDescription Actualiza los datos de un producto existente.
 *
 * @apiHeader {String} Authorization Token JWT del administrador.
 *
 * @apiParam {UUID} id ID del producto.
 * @apiBody {String} [nombre] Nombre del producto.
 * @apiBody {Number} [precio] Precio actualizado.
 * @apiBody {Number} [cantidad] Cantidad disponible.
 *
 * @apiSuccess {String} message Mensaje de confirmación.
 * @apiSuccess {Object} product Datos actualizados del producto.
 *
 * @apiError (404) NotFound Producto no encontrado.
 */

/**
 * @api {delete} /products/:id Eliminar producto
 * @apiName DeleteProduct
 * @apiGroup Products
 * @apiVersion 1.0.0
 * @apiPermission admin
 * @apiDescription Elimina un producto del inventario de forma permanente.
 *
 * @apiHeader {String} Authorization Token JWT del administrador.
 *
 * @apiParam {UUID} id ID del producto a eliminar.
 *
 * @apiSuccess {String} message Confirmación de eliminación.
 *
 * @apiError (404) NotFound Producto no encontrado.
 */

router.get('/', authMiddleware, getAllProducts);
router.post('/', authMiddleware, adminMiddleware, createProduct);
router.put('/:id', authMiddleware, adminMiddleware, updateProduct);
router.delete('/:id', authMiddleware, adminMiddleware, deleteProduct);

export default router;