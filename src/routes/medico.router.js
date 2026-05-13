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
 * components:
 *   schemas:
 *     Medico:
 *       type: object
 *       required:
 *         - nombre
 *         - matricula
 *       properties:
 *         nombre:
 *           type: string
 *           example: Juan Pérez
 *         matricula:
 *           type: string
 *           example: MP-12345
 *
 *     DisponibilidadHoraria:
 *       type: object
 *       required:
 *         - diaSemana
 *         - horaDesde
 *         - horaHasta
 *         - sede
 *       properties:
 *         diaSemana:
 *           type: string
 *           example: Lunes
 *         horaDesde:
 *           type: string
 *           example: "08:00"
 *         horaHasta:
 *           type: string
 *           example: "12:00"
 *         sede:
 *           type: string
 *           description: ObjectId de la sede
 *           example: "664f1c2e8b1e4a0012345678"
 *
 *     EspecialidadRef:
 *       type: object
 *       description: Referencia a una especialidad existente por su ID
 *       required:
 *         - id
 *       properties:
 *         id:
 *           type: string
 *           description: ObjectId de la especialidad
 *           example: "664f1c2e8b1e4a0012345678"
 *
 *     PracticaCreate:
 *       type: object
 *       description: Datos para agregar una práctica a un médico
 *       required:
 *         - id
 *         - duracionTurnoEnMins
 *         - costo
 *         - codigo
 *       properties:
 *         id:
 *           type: string
 *           description: ObjectId de la práctica existente en el catálogo
 *           example: "664f1c2e8b1e4a0012345678"
 *         duracionTurnoEnMins:
 *           type: integer
 *           example: 30
 *         costo:
 *           type: number
 *           example: 5000
 *         codigo:
 *           type: string
 *           example: "ECG-01"
 *
 *     PracticaUpdate:
 *       type: object
 *       description: Campos actualizables de una práctica del médico (todos opcionales)
 *       properties:
 *         duracionTurnoEnMins:
 *           type: integer
 *           example: 45
 *         costo:
 *           type: number
 *           example: 6000
 *         codigo:
 *           type: string
 *           example: "ECG-02"
 */

/**
 * @swagger
 * /medicos:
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

/**
 * @swagger
 * /medicos/{id}/disponibilidades:
 *   get:
 *     summary: Obtener disponibilidades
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
 *       200:
 *         description: Lista de disponibilidades horarias
 *       404:
 *         description: Médico no encontrado
 *   post:
 *     summary: Crear disponibilidad
 *     tags: [Medicos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ObjectId del médico
 *         example: "664f1c2e8b1e4a0012345678"
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/DisponibilidadHoraria'
 *     responses:
 *       201:
 *         description: Disponibilidad creada exitosamente
 *       400:
 *         description: Datos inválidos
 *       404:
 *         description: Médico no encontrado
 */
router
  .route("/:id/disponibilidades")
  .get((req, res, next) => medicoController.findAll(req, res, next))
  .post((req, res, next) => medicoController.createDisponibilidad(req, res, next));

/**
 * @swagger
 * /medicos/{id}/disponibilidades/{idDisponibilidad}:
 *   put:
 *     summary: Actualizar disponibilidad horaria
 *     tags: [Medicos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ObjectId del médico
 *         example: "664f1c2e8b1e4a0012345678"
 *       - in: path
 *         name: idDisponibilidad
 *         required: true
 *         schema:
 *           type: string
 *         description: ObjectId de la disponibilidad horaria
 *         example: "664f1c2e8b1e4a0087654321"
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/DisponibilidadHoraria'
 *     responses:
 *       200:
 *         description: Disponibilidad actualizada exitosamente
 *       400:
 *         description: Datos inválidos
 *       404:
 *         description: Médico o disponibilidad no encontrada
 *   delete:
 *     summary: Eliminar disponibilidad horaria
 *     tags: [Medicos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ObjectId del médico
 *         example: "664f1c2e8b1e4a0012345678"
 *       - in: path
 *         name: idDisponibilidad
 *         required: true
 *         schema:
 *           type: string
 *         description: ObjectId de la disponibilidad horaria
 *         example: "664f1c2e8b1e4a0087654321"
 *     responses:
 *       204:
 *         description: Disponibilidad eliminada exitosamente
 *       404:
 *         description: Médico o disponibilidad no encontrada
 */
router
  .route("/:id/disponibilidades/:idDisponibilidad")
  .patch((req, res) => medicoController.updateDisponibilidad(req, res))
  .delete((req, res, next) => medicoController.deleteDisponibilidad(req, res, next))

/**
 * @swagger
 * /medicos/{id}/especialidades:
 *   get:
 *     summary: Obtener especialidades de un médico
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
 *       200:
 *         description: Lista de especialidades del médico (excluye eliminadas)
 *       404:
 *         description: Médico no encontrado
 *   post:
 *     summary: Agregar especialidad a un médico
 *     description: Recibe el ObjectId de una especialidad existente en el catálogo y la asocia al médico
 *     tags: [Medicos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ObjectId del médico
 *         example: "664f1c2e8b1e4a0012345678"
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/EspecialidadRef'
 *     responses:
 *       201:
 *         description: Especialidad agregada exitosamente
 *       404:
 *         description: Médico o especialidad no encontrada
 */
router
  .route("/:id/especialidades")
  .get((req, res, next) => medicoController.getEspecialidades(req, res, next))
  .post((req, res, next) => medicoController.createEspecialidad(req, res, next));

/**
 * @swagger
 * /medicos/{id}/especialidades/{idEspecialidad}:
 *   get:
 *     summary: Obtener una especialidad de un médico
 *     tags: [Medicos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ObjectId del médico
 *         example: "664f1c2e8b1e4a0012345678"
 *       - in: path
 *         name: idEspecialidad
 *         required: true
 *         schema:
 *           type: string
 *         description: ObjectId de la especialidad
 *         example: "664f1c2e8b1e4a0087654321"
 *     responses:
 *       200:
 *         description: Especialidad encontrada
 *       404:
 *         description: Médico o especialidad no encontrada
 *   delete:
 *     summary: Eliminar especialidad de un médico
 *     description: Soft delete — marca la especialidad como eliminada
 *     tags: [Medicos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ObjectId del médico
 *         example: "664f1c2e8b1e4a0012345678"
 *       - in: path
 *         name: idEspecialidad
 *         required: true
 *         schema:
 *           type: string
 *         description: ObjectId de la especialidad
 *         example: "664f1c2e8b1e4a0087654321"
 *     responses:
 *       204:
 *         description: Especialidad eliminada exitosamente
 *       404:
 *         description: Médico o especialidad no encontrada
 */
router
  .route("/:id/especialidades/:idEspecialidad")
  .delete((req, res, next) => medicoController.deleteEspecialidad(req, res, next))
  .get((req, res, next) => medicoController.getEspecialidad(req, res, next));

/**
 * @swagger
 * /medicos/{id}/practicas:
 *   get:
 *     summary: Obtener prácticas de un médico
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
 *       200:
 *         description: Lista de prácticas del médico (excluye eliminadas)
 *       404:
 *         description: Médico no encontrado
 *   post:
 *     summary: Agregar práctica a un médico
 *     description: Referencia una práctica existente del catálogo y le asigna duración, costo y código específicos para el médico
 *     tags: [Medicos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ObjectId del médico
 *         example: "664f1c2e8b1e4a0012345678"
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/PracticaCreate'
 *     responses:
 *       201:
 *         description: Práctica agregada exitosamente
 *       400:
 *         description: Datos inválidos
 *       404:
 *         description: Médico o práctica del catálogo no encontrada
 *       409:
 *         description: La práctica ya existe en el médico
 */
router
  .route("/:id/practicas")
  .get((req, res, next) => medicoController.getPracticas(req, res, next))
  .post((req, res, next) => medicoController.createPractica(req, res, next));

/**
 * @swagger
 * /medicos/{id}/practicas/{idPractica}:
 *   get:
 *     summary: Obtener una práctica de un médico
 *     tags: [Medicos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ObjectId del médico
 *         example: "664f1c2e8b1e4a0012345678"
 *       - in: path
 *         name: idPractica
 *         required: true
 *         schema:
 *           type: string
 *         description: ObjectId de la práctica
 *         example: "664f1c2e8b1e4a0087654321"
 *     responses:
 *       200:
 *         description: Práctica encontrada
 *       404:
 *         description: Médico o práctica no encontrada
 *   patch:
 *     summary: Actualizar práctica de un médico
 *     description: Actualiza parcialmente duracionTurnoEnMins, costo y/o codigo. Solo se modifican los campos enviados
 *     tags: [Medicos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ObjectId del médico
 *         example: "664f1c2e8b1e4a0012345678"
 *       - in: path
 *         name: idPractica
 *         required: true
 *         schema:
 *           type: string
 *         description: ObjectId de la práctica
 *         example: "664f1c2e8b1e4a0087654321"
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/PracticaUpdate'
 *     responses:
 *       200:
 *         description: Práctica actualizada exitosamente
 *       400:
 *         description: Datos inválidos
 *       404:
 *         description: Médico o práctica no encontrada
 *   delete:
 *     summary: Eliminar práctica de un médico
 *     description: Soft delete — marca la práctica como eliminada
 *     tags: [Medicos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ObjectId del médico
 *         example: "664f1c2e8b1e4a0012345678"
 *       - in: path
 *         name: idPractica
 *         required: true
 *         schema:
 *           type: string
 *         description: ObjectId de la práctica
 *         example: "664f1c2e8b1e4a0087654321"
 *     responses:
 *       204:
 *         description: Práctica eliminada exitosamente
 *       404:
 *         description: Médico o práctica no encontrada
 */
router
  .route("/:id/practicas/:idPractica")
  .patch((req, res, next) => medicoController.updatePractica(req, res, next))
  .delete((req, res, next) => medicoController.deletePractica(req, res, next))
  .get((req, res, next) => medicoController.getPractica(req, res, next));


router
  .route("/:id/turnos")  //Si quiero ver los detalles de algun turno que tiene, hace el get a /turnos/:idTurno
  .get((req, res) => medicoController.getTurnosMedico(req, res));

export default router;
