import express from "express";
import UsuarioController from "../controllers/usuario.controller.js";

const usuarioController = new UsuarioController();
const router = express.Router();

/**
 * @swagger
 * /usuarios:
 *   get:
 *     summary: Obtener todos los usuarios
 *     description: Devuelve la lista de todos los usuarios registrados.
 *     tags:
 *       - Usuarios
 *     responses:
 *       200:
 *         description: Lista de usuarios obtenida correctamente
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   _id:
 *                     type: string
 *                     example: "665f1c2e8b7a9c0012345678"
 *                   nombreUsuario:
 *                     type: string
 *                     example: "doctorBruno"
 *                   rol:
 *                     type: string
 *                     enum: [paciente, medico]
 *                     example: "medico"
 *       500:
 *         description: Error interno del servidor
 */

/**
 * @swagger
 * /usuarios:
 *   post:
 *     summary: Crear un usuario
 *     description: Crea un nuevo usuario en el sistema.
 *     tags:
 *       - Usuarios
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - nombreUsuario
 *               - contrasenia
 *               - rol
 *             properties:
 *               nombreUsuario:
 *                 type: string
 *                 example: "doctorBruno"
 *               contrasenia:
 *                 type: string
 *                 example: "12345"
 *               rol:
 *                 type: string
 *                 enum: [paciente, medico]
 *                 example: "medico"
 *     responses:
 *       201:
 *         description: Usuario creado correctamente
 *       400:
 *         description: Datos inválidos
 */
router
    .route("/")
    .get((req, res, next) => usuarioController.getUsuarios(req, res, next))
    .post((req, res, next) => usuarioController.createUsuario(req, res, next));

/**
 * @swagger
 * /usuarios/{id}:
 *   get:
 *     summary: Obtener un usuario por ID
 *     description: Devuelve un usuario específico por su ID.
 *     tags:
 *       - Usuarios
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del usuario
 *     responses:
 *       200:
 *         description: Usuario obtenido correctamente
 *       404:
 *         description: Usuario no encontrado
 */

/**
 * @swagger
 * /usuarios/{id}:
 *   patch:
 *     summary: Actualizar un usuario
 *     description: Actualiza los datos de un usuario existente.
 *     tags:
 *       - Usuarios
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del usuario
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nombreUsuario:
 *                 type: string
 *                 example: "doctorBruno"
 *               contrasenia:
 *                 type: string
 *                 example: "nuevaContrasenia"
 *     responses:
 *       200:
 *         description: Usuario actualizado correctamente
 *       404:
 *         description: Usuario no encontrado
 */

/**
 * @swagger
 * /usuarios/{id}:
 *   delete:
 *     summary: Eliminar un usuario
 *     description: Elimina un usuario por su ID.
 *     tags:
 *       - Usuarios
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del usuario a eliminar
 *     responses:
 *       204:
 *         description: Usuario eliminado correctamente
 *       404:
 *         description: Usuario no encontrado
 */
router
    .route("/:id")
    .get((req, res, next) => usuarioController.getUsuarioById(req, res, next))
    .patch((req, res, next) => usuarioController.updateUsuario(req, res, next))
    .delete((req, res, next) => usuarioController.deleteUsuario(req, res, next));

/**
 * @swagger
 * /usuarios/login:
 *   post:
 *     summary: Iniciar sesión
 *     description: Autentica un usuario y devuelve un token JWT.
 *     tags:
 *       - Usuarios
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - nombreUsuario
 *               - contrasenia
 *             properties:
 *               nombreUsuario:
 *                 type: string
 *                 example: "doctorBruno"
 *               contrasenia:
 *                 type: string
 *                 example: "12345"
 *     responses:
 *       200:
 *         description: Login exitoso, devuelve token JWT
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 token:
 *                   type: string
 *                   example: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
 *       401:
 *         description: Credenciales inválidas
 */
router
    .route("/login")
    .post((req, res, next) => usuarioController.login(req, res, next));

export default router;