import express from "express";
import MedicoController from "../controllers/medico.controller.js";

const medicoController = new MedicoController();
const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Medicos
 *   description: Endpoints de médicos
 */

/**
 * @swagger
 * /medicos:
 *   get:
 *     summary: Obtener todos los médicos
 *     tags: [Medicos]
 *     parameters:
 *       - in: query
 *         name: usuarioId
 *         required: false
 *         schema:
 *           type: string
 *         description: ID del usuario para buscar su médico
 *     responses:
 *       200:
 *         description: Lista de médicos obtenida correctamente
 *   post:
 *     summary: Crear médico
 *     tags: [Medicos]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Medico'
 *     responses:
 *       201:
 *         description: Médico creado exitosamente
 *       400:
 *         description: Datos inválidos
 */
router
  .route("/")
  .get((req, res, next) => medicoController.getMedicos(req, res, next))
  .post((req, res, next) => medicoController.createMedico(req, res, next));

/**
 * @swagger
 * /medicos/{id}:
 *   delete:
 *     summary: Eliminar médico
 *     tags: [Medicos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ObjectId del médico
 *         example: "664f1c2e8b1e4a0012345678"
 *     responses:
 *       204:
 *         description: Médico eliminado exitosamente (soft delete)
 *       404:
 *         description: Médico no encontrado
 */
router
  .route("/:id")
  .delete((req, res, next) => medicoController.deleteMedico(req, res, next));

router
  .route("/:id/disponibilidades")
  .get((req, res, next) => medicoController.findAll(req, res, next))
  .post((req, res, next) => medicoController.createDisponibilidad(req, res, next));

router
  .route("/:id/disponibilidades/:idDisponibilidad")
  .patch((req, res) => medicoController.updateDisponibilidad(req, res))
  .delete((req, res, next) => medicoController.deleteDisponibilidad(req, res, next));

router
  .route("/:id/especialidades")
  .get((req, res, next) => medicoController.getEspecialidades(req, res, next))
  .post((req, res, next) => medicoController.createEspecialidad(req, res, next));

router
  .route("/:id/especialidades/:idEspecialidad")
  .delete((req, res, next) => medicoController.deleteEspecialidad(req, res, next))
  .get((req, res, next) => medicoController.getEspecialidad(req, res, next));

router
  .route("/:id/practicas")
  .get((req, res, next) => medicoController.getPracticas(req, res, next))
  .post((req, res, next) => medicoController.createPractica(req, res, next));

router
  .route("/:id/practicas/:idPractica")
  .patch((req, res, next) => medicoController.updatePractica(req, res, next))
  .delete((req, res, next) => medicoController.deletePractica(req, res, next))
  .get((req, res, next) => medicoController.getPractica(req, res, next));

router
  .route("/:id/turnos")
  .get((req, res) => medicoController.getTurnosMedico(req, res));

export default router;
