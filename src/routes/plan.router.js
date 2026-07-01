import express from 'express';
import PlanController from '../controllers/plan.controller.js';

const planController = new PlanController();
const router = express.Router();

/**
 * @swagger
 * /planes:
 *   get:
 *     summary: Obtener todos los planes
 *     description: Devuelve la lista de todos los planes registrados.
 *     tags:
 *       - Planes
 *     responses:
 *       200:
 *         description: Lista de planes obtenida correctamente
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
 *                     example: "Plan Oro"
 *                   obraSocial:
 *                     type: string
 *                     example: "665f1c2e8b7a9c0012345679"
 *                   coberturas:
 *                     type: array
 *                     items:
 *                       type: object
 *                       properties:
 *                         practica:
 *                           type: string
 *                           example: "665f1c2e8b7a9c001234567a"
 *                         nivelCobertura:
 *                           type: string
 *                           enum: [TOTAL, PARCIAL, NO_CUBIERTA]
 *                           example: "TOTAL"
 *                         porcentajeCobertura:
 *                           type: number
 *                           example: 100
 *       500:
 *         description: Error interno del servidor
 */

/**
 * @swagger
 * /planes:
 *   post:
 *     summary: Crear un plan
 *     description: Crea un nuevo plan asociado a una obra social.
 *     tags:
 *       - Planes
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - nombre
 *               - obraSocial
 *             properties:
 *               nombre:
 *                 type: string
 *                 example: "Plan Oro"
 *               obraSocial:
 *                 type: string
 *                 example: "665f1c2e8b7a9c0012345679"
 *               coberturas:
 *                 type: array
 *                 items:
 *                   type: object
 *                   required:
 *                     - practica
 *                     - nivelCobertura
 *                     - porcentajeCobertura
 *                   properties:
 *                     practica:
 *                       type: string
 *                       example: "665f1c2e8b7a9c001234567a"
 *                     nivelCobertura:
 *                       type: string
 *                       enum: [TOTAL, PARCIAL, NO_CUBIERTA]
 *                       example: "TOTAL"
 *                     porcentajeCobertura:
 *                       type: number
 *                       minimum: 0
 *                       maximum: 100
 *                       example: 100
 *     responses:
 *       201:
 *         description: Plan creado correctamente
 *       400:
 *         description: Datos inválidos
 */
router
    .route('/')
    .get((req, res, next) => planController.getPlanes(req, res, next))
    .post((req, res, next) => planController.createPlan(req, res, next));

/**
 * @swagger
 * /planes/{id}:
 *   get:
 *     summary: Obtener un plan por ID
 *     description: Devuelve un plan específico por su ID.
 *     tags:
 *       - Planes
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del plan
 *     responses:
 *       200:
 *         description: Plan obtenido correctamente
 *       404:
 *         description: Plan no encontrado
 */

/**
 * @swagger
 * /planes/{id}:
 *   delete:
 *     summary: Eliminar un plan
 *     description: Elimina un plan por su ID.
 *     tags:
 *       - Planes
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del plan a eliminar
 *     responses:
 *       204:
 *         description: Plan eliminado correctamente
 *       404:
 *         description: Plan no encontrado
 */
router
    .route('/:id')
    .get((req, res, next) => planController.getPlanById(req, res, next))
    .delete((req, res, next) => planController.deletePlan(req, res, next));

export default router;