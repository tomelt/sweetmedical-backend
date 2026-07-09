import express from "express";
import EspecialidadController from "../controllers/especialidad.controller.js";
import PracticaController from "../controllers/practica.controller.js";

const especialidadController = new EspecialidadController();
const practicaController = new PracticaController();
const router = express.Router();

/**
 * @swagger
 * /servicios/especialidades:
 *   post:
 *     summary: Crear una especialidad
 *     description: Crea una nueva especialidad médica.
 *     tags:
 *       - Especialidades
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - _id
 *             properties:
 *               _id:
 *                 type: string
 *                 example: "665f1c2e8b7a9c0012345678"
 *     responses:
 *       201:
 *         description: Especialidad creada correctamente
 *       400:
 *         description: Datos inválidos
 */

/**
 * @swagger
 * /servicios/especialidades:
 *   get:
 *     summary: Obtener todas las especialidades
 *     description: Devuelve la lista de todas las especialidades registradas.
 *     tags:
 *       - Especialidades
 *     responses:
 *       200:
 *         description: Lista de especialidades obtenida correctamente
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
 *                     example: "Cardiología"
 *                   practicas:
 *                     type: array
 *                     items:
 *                       type: string
 *                     example: ["665f1c2e8b7a9c0012345679"]
 *       500:
 *         description: Error interno del servidor
 */
router
    .route("/especialidades")
    .post((req, res, next) => especialidadController.createEspecialidad(req, res, next))
    .get((req, res, next) => especialidadController.getEspecialidades(req, res, next));

/**
 * @swagger
 * /servicios/especialidades/{id}:
 *   get:
 *     summary: Obtener una especialidad por ID
 *     description: Devuelve una especialidad específica por su ID.
 *     tags:
 *       - Especialidades
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID de la especialidad
 *     responses:
 *       200:
 *         description: Especialidad obtenida correctamente
 *       404:
 *         description: Especialidad no encontrada
 */

/**
 * @swagger
 * /servicios/especialidades/{id}:
 *   post:
 *     summary: Agregar una práctica a una especialidad
 *     description: Asocia una práctica existente a una especialidad.
 *     tags:
 *       - Especialidades
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID de la especialidad
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - practicaId
 *             properties:
 *               practicaId:
 *                 type: string
 *                 example: "665f1c2e8b7a9c0012345679"
 *     responses:
 *       201:
 *         description: Práctica agregada correctamente
 *       404:
 *         description: Especialidad no encontrada
 */
router
    .route("/especialidades/:id")
    .get((req, res, next) => especialidadController.getEspecialidad(req, res, next))
    .post((req, res, next) => especialidadController.postNuevaPractica(req, res, next));

/**
 * @swagger
 * /servicios/practicas:
 *   post:
 *     summary: Crear una práctica
 *     description: Crea una nueva práctica médica.
 *     tags:
 *       - Prácticas
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - nombre
 *               - codigo
 *             properties:
 *               nombre:
 *                 type: string
 *                 example: "Electrocardiograma"
 *               codigo:
 *                 type: number
 *                 example: 101
 *     responses:
 *       201:
 *         description: Práctica creada correctamente
 *       400:
 *         description: Datos inválidos
 */

/**
 * @swagger
 * /servicios/practicas:
 *   get:
 *     summary: Obtener todas las prácticas
 *     description: Devuelve la lista de todas las prácticas registradas.
 *     tags:
 *       - Prácticas
 *     responses:
 *       200:
 *         description: Lista de prácticas obtenida correctamente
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
 *                     example: "Electrocardiograma"
 *                   codigo:
 *                     type: number
 *                     example: 101
 *       500:
 *         description: Error interno del servidor
 */
router
    .route("/practicas")
    .post((req, res, next) => practicaController.createPractica(req, res, next))
    .get((req, res, next) => practicaController.getPracticas(req, res, next));

/**
 * @swagger
 * /servicios/practicas/{id}:
 *   get:
 *     summary: Obtener una práctica por ID
 *     description: Devuelve una práctica específica por su ID.
 *     tags:
 *       - Prácticas
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID de la práctica
 *     responses:
 *       200:
 *         description: Práctica obtenida correctamente
 *       404:
 *         description: Práctica no encontrada
 */
router
    .route("/practicas/:id")
    .get((req, res, next) => practicaController.getPractica(req, res, next));

export default router;