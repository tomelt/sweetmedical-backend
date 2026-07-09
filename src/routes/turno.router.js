import express from "express";
import TurnoController from "../controllers/turno.controller.js";

const turnoController = new TurnoController();
const router = express.Router();

/**
 * @swagger
 * /turnos/disponibles:
 *   get:
 *     summary: Obtener turnos disponibles
 *     description: Devuelve los turnos disponibles filtrados por médico, práctica, sede y rango de fechas.
 *     tags:
 *       - Turnos
 *     parameters:
 *       - in: query
 *         name: userId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del usuario que consulta
 *       - in: query
 *         name: medico
 *         required: false
 *         schema:
 *           type: string
 *         description: ID del médico
 *       - in: query
 *         name: practica
 *         required: false
 *         schema:
 *           type: string
 *         description: ID de la práctica
 *       - in: query
 *         name: sede
 *         required: false
 *         schema:
 *           type: string
 *         description: ID de la sede
 *       - in: query
 *         name: fechaDesde
 *         required: false
 *         schema:
 *           type: string
 *           format: date
 *         description: Fecha de inicio del rango (YYYY-MM-DD)
 *       - in: query
 *         name: fechaHasta
 *         required: false
 *         schema:
 *           type: string
 *           format: date
 *         description: Fecha de fin del rango (YYYY-MM-DD)
 *     responses:
 *       200:
 *         description: Lista de turnos disponibles obtenida correctamente
 *       400:
 *         description: Filtros inválidos
 */
router
  .route("/disponibles")
  .get((req, res, next) => turnoController.getTurnosDisponibles(req, res, next));

/**
 * @swagger
 * /turnos:
 *   post:
 *     summary: Reservar un turno
 *     description: Crea una reserva de turno para un paciente.
 *     tags:
 *       - Turnos
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - userId
 *               - medico
 *               - fechaHora
 *               - sede
 *               - practica
 *             properties:
 *               userId:
 *                 type: string
 *                 example: "665f1c2e8b7a9c0012345678"
 *               medico:
 *                 type: string
 *                 example: "665f1c2e8b7a9c0012345679"
 *               fechaHora:
 *                 type: string
 *                 format: date-time
 *                 example: "2026-07-10T10:00:00.000Z"
 *               sede:
 *                 type: string
 *                 example: "665f1c2e8b7a9c001234567a"
 *               practica:
 *                 type: string
 *                 example: "665f1c2e8b7a9c001234567b"
 *     responses:
 *       201:
 *         description: Turno reservado correctamente
 *       400:
 *         description: Datos de reserva inválidos
 *       409:
 *         description: Turno no disponible
 */
router
  .route("/")
  .post((req, res, next) => turnoController.createTurno(req, res, next));

/**
 * @swagger
 * /turnos/{id}:
 *   get:
 *     summary: Obtener un turno por ID
 *     description: Devuelve un turno específico por su ID.
 *     tags:
 *       - Turnos
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del turno
 *     responses:
 *       200:
 *         description: Turno obtenido correctamente
 *       404:
 *         description: Turno no encontrado
 */

/**
 * @swagger
 * /turnos/{id}:
 *   patch:
 *     summary: Actualizar estado de un turno
 *     description: Actualiza el estado de un turno (confirmar, cancelar, realizar).
 *     tags:
 *       - Turnos
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del turno
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - estado
 *               - motivo
 *               - usuarioId
 *             properties:
 *               estado:
 *                 type: string
 *                 enum: [DISPONIBLE, RESERVADO, CONFIRMADO, CANCELADO, REALIZADO]
 *                 example: "CONFIRMADO"
 *               motivo:
 *                 type: string
 *                 example: "Confirmación del paciente"
 *               usuarioId:
 *                 type: string
 *                 example: "665f1c2e8b7a9c0012345678"
 *     responses:
 *       200:
 *         description: Estado del turno actualizado correctamente
 *       400:
 *         description: Datos inválidos
 *       404:
 *         description: Turno no encontrado
 */
router
  .route("/:id")
  .get((req, res, next) => turnoController.getTurnoById(req, res, next))
  .patch((req, res, next) => turnoController.updateTurno(req, res, next));

export default router;