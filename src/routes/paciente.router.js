import express from "express";
import PacienteController from "../controllers/paciente.controller.js";

const pacienteController = new PacienteController();
const router = express.Router();

/**
 * @swagger
 * /pacientes:
 *   get:
 *     summary: Obtener todos los pacientes
 *     description: Devuelve la lista de todos los pacientes registrados.
 *     tags:
 *       - Pacientes
 *     responses:
 *       200:
 *         description: Lista de pacientes obtenida correctamente
 */

/**
 * @swagger
 * /pacientes:
 *   post:
 *     summary: Crear un paciente
 *     description: Crea un nuevo paciente en el sistema.
 *     tags:
 *       - Pacientes
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - usuario
 *               - dni
 *               - nombre
 *               - apellido
 *               - obraSocial
 *               - plan
 *             properties:
 *               usuario:
 *                 type: string
 *                 example: "665f1c2e8b7a9c0012345678"
 *               dni:
 *                 type: string
 *                 example: "12345678"
 *               nombre:
 *                 type: string
 *                 example: "Juan"
 *               apellido:
 *                 type: string
 *                 example: "Pérez"
 *               obraSocial:
 *                 type: string
 *                 example: "OSDE"
 *               plan:
 *                 type: string
 *                 example: "210"
 *     responses:
 *       201:
 *         description: Paciente creado correctamente
 *       400:
 *         description: Datos inválidos
 */
router
    .route("/")
    .get((req, res, next) => pacienteController.getPacientes(req, res, next))
    .post((req, res, next) => pacienteController.createPaciente(req, res, next));

/**
 * @swagger
 * /pacientes/{id}:
 *   get:
 *     summary: Obtener un paciente por ID
 *     description: Devuelve los datos de un paciente específico.
 *     tags:
 *       - Pacientes
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del paciente
 *     responses:
 *       200:
 *         description: Paciente obtenido correctamente
 *       404:
 *         description: Paciente no encontrado
 */

/**
 * @swagger
 * /pacientes/{id}:
 *   patch:
 *     summary: Actualizar un paciente
 *     description: Actualiza los datos de un paciente específico.
 *     tags:
 *       - Pacientes
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del paciente
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nombre:
 *                 type: string
 *               apellido:
 *                 type: string
 *               obraSocial:
 *                 type: string
 *               plan:
 *                 type: string
 *     responses:
 *       200:
 *         description: Paciente actualizado correctamente
 *       404:
 *         description: Paciente no encontrado
 */

/**
 * @swagger
 * /pacientes/{id}:
 *   delete:
 *     summary: Eliminar un paciente
 *     description: Elimina un paciente del sistema.
 *     tags:
 *       - Pacientes
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del paciente
 *     responses:
 *       200:
 *         description: Paciente eliminado correctamente
 *       404:
 *         description: Paciente no encontrado
 */
router
    .route("/:id")
    .get((req, res, next) => pacienteController.getPacienteById(req, res, next))
    .patch((req, res, next) => pacienteController.updatePaciente(req, res, next))
    .delete((req, res, next) => pacienteController.deletePaciente(req, res, next));

/**
 * @swagger
 * /pacientes/{id}/turnos:
 *   get:
 *     summary: Obtener turnos de un paciente
 *     description: Devuelve todos los turnos asociados a un paciente específico.
 *     tags:
 *       - Pacientes
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del paciente
 *     responses:
 *       200:
 *         description: Turnos obtenidos correctamente
 *       404:
 *         description: Paciente no encontrado
 */
router
    .route("/:id/turnos")
    .get((req, res, next) => pacienteController.getTurnosPaciente(req, res, next));

export default router;