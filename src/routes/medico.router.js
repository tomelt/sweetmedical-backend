import express from "express";
import MedicoController from "../controllers/medico.controller.js";
import MedicoService from "../services/medico.service.js";
import MedicoRepository from "../repositories/medico.repository.js";
import DisponibilidadController from "../controllers/disponibilidad.controller.js";
import DisponibilidadService from "../services/disponibilidad.service.js";
import DisponibilidadRepository from "../repositories/disponibilidad.repository.js";

const medicoRepository = new MedicoRepository();
const medicoService = new MedicoService(medicoRepository);
const medicoController = new MedicoController(medicoService);

const disponibilidadRepository = new DisponibilidadRepository();
const disponibilidadService = new DisponibilidadService(medicoRepository, disponibilidadRepository);
const disponibilidadController = new DisponibilidadController(disponibilidadService);

const router = express.Router();

router
  .route("/")
  .post((req, res) => medicoController.create(req, res))

router
  .route("/:id")
  .delete((req, res) => medicoController.delete(req, res));

router
  .route("/:id/disponibilidades")
  .post((req, res) => disponibilidadController.create(req, res))
  .get((req, res) => disponibilidadController.findAll(req, res));

router
  .route("/:id/disponibilidades/:disponibilidadId")
  .delete((req, res) => disponibilidadController.delete(req, res))
  .patch((req, res) => disponibilidadController.update(req, res))



export default router;
