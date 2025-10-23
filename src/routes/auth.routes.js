import { Router } from 'express';
import { register, login } from '../controllers/auth.controller.js';

const router = Router();

/**
 * @api {post} /auth/register Registrar un nuevo usuario
 * @apiName RegisterUser
 * @apiGroup Auth
 * @apiVersion 0.0.1
 * @apiDescription Permite registrar un nuevo usuario en el sistema.  
 * Por defecto, los usuarios se crean con rol <code>client</code>.
 *
 * @apiBody {String} name Nombre completo del usuario.
 * @apiBody {String} email Correo electrónico (único).
 * @apiBody {String} password Contraseña del usuario.
 * @apiBody {String="admin","client"} [role="client"] Rol del usuario (solo para pruebas o administradores).
 *
 * @apiSuccess {String} token Token JWT para autenticación.
 *
 * @apiSuccessExample {json} Ejemplo de respuesta:
 * HTTP/1.1 201 Created
 * {
 *   "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
 * }
 *
 * @apiError (400) UsuarioExiste El correo ya está registrado.
 * @apiError (500) ServerError Error interno al registrar el usuario.
 */

/**
 * @api {post} /auth/login Iniciar sesión
 * @apiName LoginUser
 * @apiGroup Auth
 * @apiVersion 0.0.1
 * @apiDescription Autentica al usuario y devuelve un token JWT válido por 24 horas.
 *
 * @apiBody {String} email Correo electrónico registrado.
 * @apiBody {String} password Contraseña del usuario.
 *
 * @apiSuccess {String} token Token JWT para autenticación.
 *
 * @apiSuccessExample {json} Ejemplo de respuesta:
 * HTTP/1.1 200 OK
 * {
 *   "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
 * }
 *
 * @apiError (401) CredencialesInvalidas Email o contraseña incorrectos.
 * @apiError (404) NotFound Usuario no existe.
 * @apiError (500) ServerError Error interno al registrar el usuario.
 */

router.post('/register', register);
router.post('/login', login);

export default router;