import express from "express";
import SedeController from "../controllers/sede.controller.js";
const sedeController = new SedeController();
const router = express.Router();

/**
 * @swagger
 * /sedes:
 *   post:
 *     summary: Crear una sede
 *     tags: [Sedes]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - nombre
 *               - direccion
 *             properties:
 *               nombre:
 *                 type: string
 *                 example: "Sede Central"
 *               direccion:
 *                 type: string
 *                 example: "Av. Corrientes 1234"
 *     responses:
 *       201:
 *         description: Sede creada exitosamente
 *       400:
 *         description: Datos inválidos
 */
router
  .route("/")
  .post((req, res, next) => sedeController.create(req, res, next))
  .get((req, res, next) => sedeController.get(req, res, next));

/**
 * @swagger
 * /sedes/{id}:
 *   delete:
 *     summary: Eliminar una sede
 *     tags: [Sedes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID de la sede
 *     responses:
 *       204:
 *         description: Sede eliminada exitosamente
 *       404:
 *         description: Sede no encontrada
 */
router
  .route("/:id")
  .delete((req, res, next) => sedeController.delete(req, res, next));

export default router;