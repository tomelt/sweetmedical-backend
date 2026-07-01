import express from 'express';
import ObraSocialController from '../controllers/obraSocial.controller.js';

const obraSocialController = new ObraSocialController();
const router = express.Router();

/**
 * @swagger
 * /obras-sociales:
 *   post:
 *     summary: Crear una obra social
 *     description: Crea una nueva obra social.
 *     tags:
 *       - Obras Sociales
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - nombre
 *             properties:
 *               nombre:
 *                 type: string
 *                 example: "OSDE"
 *               planes:
 *                 type: array
 *                 items:
 *                   type: string
 *                 example: ["665f1c2e8b7a9c0012345678"]
 *     responses:
 *       201:
 *         description: Obra social creada correctamente
 *       400:
 *         description: Datos inválidos
 */

/**
 * @swagger
 * /obras-sociales:
 *   get:
 *     summary: Obtener todas las obras sociales
 *     description: Devuelve la lista de todas las obras sociales registradas.
 *     tags:
 *       - Obras Sociales
 *     responses:
 *       200:
 *         description: Lista de obras sociales obtenida correctamente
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
 *                   nombre:
 *                     type: string
 *                     example: "OSDE"
 *                   planes:
 *                     type: array
 *                     items:
 *                       type: string
 *                     example: ["665f1c2e8b7a9c0012345679"]
 *       500:
 *         description: Error interno del servidor
 */
router
    .route('/')
    .post((req, res, next) => obraSocialController.createObraSocial(req, res, next))
    .get((req, res, next) => obraSocialController.getObrasSociales(req, res, next));

export default router;