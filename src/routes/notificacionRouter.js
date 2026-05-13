import express from "express";
import { NotificacionController } from "../controllers/notificacion.controller.js";

const notificacionController = new NotificacionController();

const router = express.Router();

/**
 * @swagger
 * /usuarios/{usuarioId}/notificaciones:
 *   get:
 *     summary: Obtener notificaciones de un usuario
 *     description: Devuelve las notificaciones de un usuario. Puede filtrarse por estado de lectura usando query param.
 *     tags:
 *       - Notificaciones
 *     parameters:
 *       - in: path
 *         name: usuarioId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del usuario destinatario
 *       - in: query
 *         name: leida
 *         required: false
 *         schema:
 *           type: boolean
 *         description: Filtra notificaciones leídas o no leídas
 *     responses:
 *       200:
 *         description: Lista de notificaciones obtenida correctamente
 *       400:
 *         description: Filtros inválidos
 */
router
  .route("/:usuarioId/notificaciones")
  .get((req, res, next) => notificacionController.getNotificaciones(req, res, next))

/**
 * @swagger
 * /usuarios/{usuarioId}/notificaciones:
 *   post:
 *     summary: Crear una notificación para un usuario
 *     description: Crea una nueva notificación para el usuario indicado.
 *     tags:
 *       - Notificaciones
 *     parameters:
 *       - in: path
 *         name: usuarioId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del usuario destinatario
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - remitente
 *               - mensaje
 *             properties:
 *               remitente:
 *                 type: string
 *                 example: "665f1c2e8b7a9c0012345678"
 *               mensaje:
 *                 type: string
 *                 example: "Turno confirmado"
 *     responses:
 *       201:
 *         description: Notificación creada correctamente
 *       400:
 *         description: Datos inválidos
 */
router
  .route("/:usuarioId/notificaciones")
  .post((req, res, next) => notificacionController.createNotificacion(req, res, next))

/**
 * @swagger
 * /usuarios/{usuarioId}/notificaciones/{idNotificacion}:
 *   patch:
 *     summary: Marcar una notificación como leída
 *     description: Marca como leída una notificación específica de un usuario.
 *     tags:
 *       - Notificaciones
 *     parameters:
 *       - in: path
 *         name: usuarioId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del usuario destinatario
 *       - in: path
 *         name: idNotificacion
 *         required: true
 *         schema:
 *           type: string
 *         description: ID de la notificación
 *     responses:
 *       200:
 *         description: Notificación marcada como leída correctamente
 *       404:
 *         description: Notificación no encontrada
 */
router
  .route("/:usuarioId/notificaciones/:idNotificacion")
  .patch((req, res, next) => notificacionController.updateNotificacion(req, res, next))

export default router;